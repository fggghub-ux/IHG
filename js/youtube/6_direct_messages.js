(() => {
  const resolveChannel = id => mockSubscriptions.find(channel => String(channel.id) === String(id));
  const getYtCurrentUser = () => window.getYtEffectiveUserState?.() || {};
  const dmView = document.getElementById("yt-bubble-chat-view"),
    dmBackBtn = document.getElementById("yt-bubble-chat-back-btn"),
    dmTitle = document.getElementById("yt-bubble-chat-title"),
    dmContainer = document.getElementById("yt-bubble-chat-container"),
    dmInput = document.getElementById("yt-bubble-chat-input"),
    dmApiBtn = document.getElementById("yt-bubble-chat-api-btn"),
    dmRerollBtn = document.getElementById("yt-bubble-chat-reroll-btn"),
    dmSendBtn = document.getElementById("yt-bubble-chat-send-btn"),
    dmSettingsBtn = document.getElementById("yt-bubble-chat-settings-btn"),
    dmMessageActions = document.getElementById("yt-dm-message-actions"),
    dmReplyPreview = document.getElementById("yt-dm-reply-preview");
  let ytActiveDm = null,
    ytDmReply = null,
    ytDmMenuTarget = null,
    ytDmPress = null,
    ytDmSuppressClick = null;
  const ytDmRequests = new Map(),
    ytDmBubbleMessages = new WeakMap();
  function getCurrentYtDmChannel() {
    return ytActiveDm ? resolveChannel(ytActiveDm.channelId) : null;
  }
  function resolveYtChatThread(newValue57) {
    const newValue58 = resolveChannel(newValue57);
    if (!newValue58) return null;
    if (!Array.isArray(newValue58.dmHistory)) newValue58.dmHistory = [];
    return {
      channel: newValue58,
      channelId: String(newValue58.id),
      mode: "dm",
      history: newValue58.dmHistory
    };
  }
  function getCurrentYtChatThreadRef() {
    return ytActiveDm ? {
      channelId: ytActiveDm.channelId,
      mode: "dm"
    } : null;
  }
  function isCurrentYtChatThread(newValue59) {
    return !!newValue59 && ytActiveDm?.channelId === String(newValue59.channelId) && dmView?.classList.contains("active");
  }
  function refreshYtChatThreadIfVisible(newValue60) {
    if (isCurrentYtChatThread(newValue60)) renderYtDmHistory();
    renderMessagesList();
  }
  function updateYtDmLoading() {
    const newValue61 = ytActiveDm && ytDmRequests.get(ytActiveDm.channelId);
    dmApiBtn && (dmApiBtn.disabled = !!newValue61, dmApiBtn.setAttribute("aria-busy", String(!!newValue61 && !newValue61.reroll))), dmRerollBtn && (dmRerollBtn.disabled = !!newValue61 || !getYtDmRerollBatch(getCurrentYtDmChannel()?.dmHistory), dmRerollBtn.setAttribute("aria-busy", String(!!newValue61?.reroll)));
  }
  function openYtDirectMessage(newValue62, {
    origin = "messages"
  } = {}) {
    if (!newValue62?.id || !dmView) return null;
    let newValue63 = resolveChannel(newValue62.id);
    !newValue63 && (newValue63 = mergeYtChannelIntoSubscriptions({
      ...newValue62,
      isSubscribed: false
    }, {
      save: false
    }));
    if (!newValue63) return null;
    if (!Array.isArray(newValue63.dmHistory)) newValue63.dmHistory = [];
    if (origin === "channel") newValue63.isFriend = true;
    newValue63.unreadDmCount = 0;
    if (origin === "messages") subChannelView?.classList.remove("active");
    ytActiveDm = {
      channelId: String(newValue63.id),
      origin: origin
    }, setYtDmReply(null), window.releaseYtChatKeyboardLock?.(dmView);
    if (dmTitle) dmTitle.textContent = newValue63.name;
    if (dmInput) dmInput.value = "";
    return renderYtDmHistory(), dmView.classList.add("active"), updateYtDmLoading(), saveYoutubeData(), renderMessagesList(), newValue63;
  }
  function closeYtDirectMessage() {
    dismissYtDmMessageActions(), setYtDmReply(null);
    if (document.activeElement === dmInput) dmInput.blur();
    window.releaseYtChatKeyboardLock?.(), dmView?.classList.remove("active"), dmSettingsSheet?.classList.remove("active"), document.getElementById("yt-offer-detail-sheet")?.classList.remove("active"), ytActiveDm = null, renderMessagesList();
  }
  function renderYtDmHistory({
    scrollToEnd = true
  } = {}) {
    const newValue64 = getCurrentYtDmChannel();
    if (!dmContainer || !newValue64) return;
    dismissYtDmMessageActions();
    const newValue65 = dmContainer.scrollTop;
    if (cleanupStaleYtGeneratingMessages(newValue64.dmHistory)) saveYoutubeData();
    const newValue66 = document.createDocumentFragment();
    let newValue67 = "";
    newValue64.dmHistory.forEach(newValue68 => {
      addYtDmMessageToUI(newValue68, newValue66, newValue67), newValue67 = getYtBubbleSpeakerKey(newValue68);
    }), dmContainer.replaceChildren(newValue66), dmContainer.scrollTop = scrollToEnd ? dmContainer.scrollHeight : newValue65, updateYtDmLoading();
  }
  function sendYtDirectMessage(newValue69) {
    const newValue70 = getCurrentYtDmChannel();
    if (!newValue69 || !newValue70) return false;
    const newValue71 = getYtCurrentUser(),
      newValue72 = {
        type: "user",
        name: newValue71.name || "我",
        text: newValue69,
        id: createYtChatRuntimeId("yt_user"),
        createdAt: Date.now()
      };
    if (ytDmReply) newValue72.replyTo = ytDmReply;
    const newValue73 = ytDmRequests.get(String(newValue70.id))?.reroll;
    if (newValue73) newValue73.invalidated = true;
    newValue70.dmHistory.push(newValue72), newValue70.isFriend = true, saveYoutubeData(), addYtDmMessageToUI(newValue72);
    if (dmInput) dmInput.value = "";
    return setYtDmReply(null), updateYtDmLoading(), renderMessagesList(), true;
  }
  function setYtDmReply(newValue74) {
    ytDmReply = newValue74;
    if (!dmReplyPreview) return;
    dmReplyPreview.hidden = !newValue74, dmReplyPreview.querySelector("strong").textContent = newValue74?.name || "", dmReplyPreview.querySelector("span").textContent = newValue74?.text || "";
  }
  function stopYtDmPress() {
    if (ytDmPress) clearTimeout(ytDmPress.timer);
    ytDmPress = null;
  }
  function dismissYtDmMessageActions({
    restoreFocus = false
  } = {}) {
    const newValue75 = ytDmMenuTarget?.bubble;
    ytDmMenuTarget = null;
    if (dmMessageActions) dmMessageActions.hidden = true;
    stopYtDmPress();
    if (restoreFocus) newValue75?.focus({
      preventScroll: true
    });
  }
  function showYtDmMessageActions(newValue76, newValue77 = false) {
    const newValue78 = ytDmBubbleMessages.get(newValue76),
      newValue79 = getCurrentYtChatThreadRef();
    if (!newValue78 || !isCurrentYtChatThread(newValue79) || !dmMessageActions || !dmContainer.contains(newValue76)) return false;
    dismissYtDmMessageActions(), ytDmMenuTarget = {
      bubble: newValue76,
      message: newValue78,
      threadRef: newValue79
    }, dmMessageActions.hidden = false;
    const newValue80 = dmView.getBoundingClientRect(),
      newValue81 = dmContainer.getBoundingClientRect(),
      newValue82 = newValue76.getBoundingClientRect(),
      newValue83 = dmMessageActions.getBoundingClientRect(),
      newValue84 = newValue81.top - newValue80.top + 4,
      newValue85 = Math.max(newValue84, newValue81.bottom - newValue80.top - newValue83.height - 4),
      newValue86 = newValue82.top - newValue80.top - newValue83.height - 6,
      newValue87 = newValue86 >= newValue84 ? newValue86 : newValue82.bottom - newValue80.top + 6,
      newValue88 = (newValue82.left + newValue82.right - newValue83.width) / 2 - newValue80.left;
    dmMessageActions.style.top = Math.max(newValue84, Math.min(newValue87, newValue85)) + "px", dmMessageActions.style.left = Math.max(8, Math.min(newValue88, newValue80.width - newValue83.width - 8)) + "px";
    if (newValue77) dmMessageActions.querySelector("button")?.focus({
      preventScroll: true
    });
    return true;
  }
  function applyYtDmMessageAction(newValue89, {
    message: newValue90,
    threadRef: newValue91
  }) {
    const newValue92 = () => {
      if (!isCurrentYtChatThread(newValue91)) return null;
      const newValue93 = resolveYtChatThread(newValue91.channelId)?.history,
        newValue94 = newValue93?.indexOf(newValue90) ?? -1;
      return newValue94 < 0 ? null : {
        history: newValue93,
        index: newValue94
      };
    };
    if (!newValue92()) return;
    if (newValue89 === "reply") {
      const newValue95 = newValue90.name || (newValue90.type === "user" ? getYtCurrentUser().name || "我" : getCurrentYtDmChannel()?.name || "");
      setYtDmReply({
        name: newValue95,
        text: newValue90.text
      }), dmInput?.focus();
      return;
    }
    const newValue96 = newValue89 === "edit";
    window.showCustomModal?.({
      title: newValue96 ? "编辑消息" : "删除消息",
      message: newValue96 ? "" : "确定删除这条私信消息吗？",
      type: newValue96 ? "prompt" : undefined,
      multiline: newValue96,
      defaultValue: newValue96 ? newValue90.text : undefined,
      confirmText: newValue96 ? "保存" : "删除",
      isDestructive: !newValue96,
      onConfirm: newValue97 => {
        const newValue98 = newValue92();
        if (!newValue98) return;
        const {
          history: newValue99,
          index: newValue100
        } = newValue98;
        if (newValue96) {
          const newValue101 = String(newValue97 ?? "").trim();
          if (!newValue101) return window.showToast?.("消息不能为空");
          if (newValue101 === newValue90.text) return;
          newValue99[newValue100] = {
            ...newValue90,
            text: newValue101,
            translationZh: ""
          };
        } else newValue99.splice(newValue100, 1);
        saveYoutubeData(), renderYtDmHistory({
          scrollToEnd: false
        }), renderMessagesList();
      }
    });
  }
  dmContainer?.addEventListener("pointerdown", newValue102 => {
    dismissYtDmMessageActions(), ytDmSuppressClick = null;
    const newValue103 = newValue102.target.closest(".yt-dm-actionable");
    if (!newValue103 || newValue102.button !== 0 || newValue102.isPrimary === false) return;
    const {
        pointerId: newValue104,
        clientX: newValue105,
        clientY: newValue106
      } = newValue102,
      newValue107 = setTimeout(() => {
        if (showYtDmMessageActions(newValue103)) ytDmSuppressClick = newValue103;
      }, 500);
    ytDmPress = {
      pointerId: newValue104,
      clientX: newValue105,
      clientY: newValue106,
      timer: newValue107
    };
  }), dmContainer?.addEventListener("pointermove", newValue108 => {
    if (newValue108.pointerId === ytDmPress?.pointerId && Math.hypot(newValue108.clientX - ytDmPress.clientX, newValue108.clientY - ytDmPress.clientY) > 10) stopYtDmPress();
  }, {
    passive: true
  }), ["pointerup", "pointercancel", "pointerleave"].forEach(newValue109 => {
    dmContainer?.addEventListener(newValue109, stopYtDmPress);
  }), dmContainer?.addEventListener("scroll", () => dismissYtDmMessageActions(), {
    passive: true
  }), dmContainer?.addEventListener("contextmenu", newValue110 => {
    const newValue111 = newValue110.target.closest(".yt-dm-actionable");
    if (!newValue111) return;
    newValue110.preventDefault();
    if (newValue110.pointerType === "touch" || newValue110.pointerType === "pen" || ytDmPress && newValue110.button !== 2) return;
    showYtDmMessageActions(newValue111, true);
  }), dmContainer?.addEventListener("keydown", newValue112 => {
    if (newValue112.key !== "ContextMenu" && !(newValue112.shiftKey && newValue112.key === "F10")) return;
    const newValue113 = newValue112.target.closest(".yt-dm-actionable");
    if (!newValue113) return;
    newValue112.preventDefault(), showYtDmMessageActions(newValue113, true);
  }), dmContainer?.addEventListener("click", newValue114 => {
    ytDmSuppressClick?.contains(newValue114.target) && (newValue114.preventDefault(), newValue114.stopPropagation()), ytDmSuppressClick = null;
  }, true), document.addEventListener("pointerdown", newValue115 => {
    if (ytDmMenuTarget && !dmMessageActions.contains(newValue115.target)) dismissYtDmMessageActions();
  }, true), dmView?.addEventListener("keydown", newValue116 => {
    if (newValue116.key !== "Escape" || !ytDmMenuTarget) return;
    newValue116.preventDefault(), newValue116.stopPropagation(), dismissYtDmMessageActions({
      restoreFocus: true
    });
  }), dmMessageActions?.addEventListener("click", newValue117 => {
    const newValue118 = newValue117.target.closest("[data-yt-dm-action]")?.dataset.ytDmAction,
      newValue119 = ytDmMenuTarget;
    if (!newValue118 || !newValue119) return;
    dismissYtDmMessageActions(), applyYtDmMessageAction(newValue118, newValue119);
  }), window.openYtDirectMessage = openYtDirectMessage, dmBackBtn?.addEventListener("click", closeYtDirectMessage), dmSettingsBtn?.addEventListener("click", () => {
    if (getCurrentYtDmChannel()) dmSettingsSheet?.classList.add("active");
  }), dmSendBtn?.addEventListener("click", () => sendYtDirectMessage(dmInput?.value.trim())), dmApiBtn?.addEventListener("click", () => triggerYtDmAPI(dmInput?.value.trim() || "")), dmRerollBtn?.addEventListener("click", () => triggerYtDmAPI("", {
    reroll: true
  })), document.getElementById("yt-dm-reply-cancel")?.addEventListener("click", () => setYtDmReply(null)), window.mobileInputCompat?.register({
    input: dmInput,
    root: dmView,
    scrollContainer: dmContainer,
    onSend: () => dmSendBtn?.click(),
    allowEmpty: false,
    openClasses: ["keyboard-open", "yt-chat-keyboard-lock"]
  });
  function normalizeYtChatReply(newValue121) {
    if (typeof normalizeYtGeneratedMessage === "function") return normalizeYtGeneratedMessage(newValue121);
    if (typeof newValue121 === "string") return {
      text: newValue121.trim(),
      translationZh: ""
    };
    return {
      text: String(newValue121?.text ?? newValue121?.content ?? "").trim(),
      translationZh: String(newValue121?.translationZh ?? newValue121?.translation ?? "").trim()
    };
  }
  function getYtBubbleSpeakerKey(newValue122) {
    if (newValue122?.type === "system") return "system:" + (newValue122?.status || "");
    if (newValue122?.type === "user") return "user";
    if (newValue122?.isOffer || newValue122?.type === "char") return "char:" + (newValue122?.name || getCurrentYtDmChannel()?.name || "");
    return "fan:" + (newValue122?.name || "");
  }
  function getYtBubbleGroupState(newValue123, newValue124 = null) {
    const newValue125 = getYtBubbleSpeakerKey(newValue123);
    if (newValue124 === null) newValue124 = dmContainer?.lastElementChild?.dataset?.ytSpeakerKey || "";
    return {
      speakerKey: newValue125,
      isConsecutive: newValue124 === newValue125
    };
  }
  function getYtBubbleTextMarkup(newValue126) {
    const newValue127 = ytEscapeHtml(newValue126?.text || ""),
      newValue128 = String(newValue126?.translationZh || "").trim();
    return {
      className: newValue128 ? "yt-bubble-msg yt-bubble-translatable" : "yt-bubble-msg",
      attributes: newValue128 ? "role=\"button\" tabindex=\"0\" aria-expanded=\"false\" aria-label=\"展开中文翻译\"" : "",
      html: "" + newValue127 + (newValue128 ? "<div class=\"yt-bubble-translation\">" + ytEscapeHtml(newValue128) + "</div>" : "")
    };
  }
  function bindYtBubbleTranslation(newValue129) {
    const newValue130 = newValue129?.querySelector(".yt-bubble-translatable");
    if (!newValue130) return;
    const newValue131 = () => {
      const newValue132 = newValue130.classList.toggle("yt-translation-expanded");
      newValue130.setAttribute("aria-expanded", String(newValue132)), newValue130.setAttribute("aria-label", newValue132 ? "收起中文翻译" : "展开中文翻译");
    };
    newValue130.addEventListener("click", newValue133 => {
      newValue133.stopPropagation(), newValue131();
    }), newValue130.addEventListener("keydown", newValue134 => {
      if (newValue134.key !== "Enter" && newValue134.key !== " ") return;
      newValue134.preventDefault(), newValue131();
    });
  }
  const YT_CHAT_GENERATION_STALE_MS = 2 * 60 * 1000,
    YT_CHAT_GENERATION_SOURCE = "yt-chat-api";
  function createYtChatRuntimeId(newValue135 = "yt_msg") {
    return newValue135 + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9);
  }
  function getLatestYtNonSystemMessage(newValue136) {
    for (let newValue137 = newValue136.length - 1; newValue137 >= 0; newValue137--) {
      if (newValue136[newValue137]?.type !== "system") return newValue136[newValue137];
    }
    return null;
  }
  function getYtDmRerollBatch(newValue138) {
    if (!newValue138?.length) return null;
    const newValue139 = getLatestYtNonSystemMessage(newValue138);
    if (newValue139?.type !== "char" || newValue139.isOffer || newValue139.source !== YT_CHAT_GENERATION_SOURCE || !newValue139.text) return null;
    const newValue140 = newValue138.lastIndexOf(newValue139);
    let newValue141 = newValue140;
    if (newValue139.generationId) while (newValue141 > 0) {
      const newValue142 = newValue138[newValue141 - 1];
      if (newValue142?.type !== "char" || newValue142.generationId !== newValue139.generationId) break;
      newValue141--;
    }
    return {
      start: newValue141,
      messages: newValue138.slice(newValue141, newValue140 + 1)
    };
  }
  function resolveYtDmRerollTarget(newValue143, newValue144) {
    if (newValue144.invalidated) return null;
    const newValue145 = resolveYtChatThread(newValue143.channelId),
      newValue146 = getYtDmRerollBatch(newValue145?.history);
    if (!newValue146 || newValue146.messages.length !== newValue144.messages.length || newValue146.messages.some((newValue147, newValue148) => newValue147 !== newValue144.messages[newValue148])) return null;
    return {
      history: newValue145.history,
      start: newValue146.start
    };
  }
  function replaceYtDmRerollBatch(newValue149, newValue150, newValue151) {
    const newValue152 = resolveYtDmRerollTarget(newValue149, newValue150);
    if (!newValue152) return;
    newValue152.history.splice(newValue152.start, newValue150.messages.length, ...newValue151), saveYoutubeData(), refreshYtChatThreadIfVisible(newValue149);
  }
  function createYtGenerationPlaceholder(newValue153) {
    return {
      type: "system",
      id: newValue153,
      generationId: newValue153,
      source: YT_CHAT_GENERATION_SOURCE,
      status: "generating",
      text: "生成中...",
      createdAt: Date.now()
    };
  }
  function markYtGenerationMessageFailed(newValue154, newValue155 = Date.now()) {
    if (!newValue154 || newValue154.type !== "system" || newValue154.status !== "generating") return false;
    return newValue154.status = "failed", newValue154.text = "生成中断，请重新生成", newValue154.updatedAt = newValue155, true;
  }
  function cleanupStaleYtGeneratingMessages(newValue156, newValue157 = Date.now()) {
    if (!Array.isArray(newValue156)) return false;
    let newValue158 = false;
    return newValue156.forEach(newValue159 => {
      if (newValue159?.type !== "system" || newValue159.status !== "generating") return;
      const newValue160 = Number(newValue159.createdAt) || 0;
      if (newValue160 > 0 && newValue157 - newValue160 <= YT_CHAT_GENERATION_STALE_MS) return;
      newValue158 = markYtGenerationMessageFailed(newValue159, newValue157) || newValue158;
    }), newValue158;
  }
  function cleanupAllStaleYtChatGenerations() {
    const newValue161 = [];
    if (Array.isArray(mockSubscriptions)) newValue161.push(...mockSubscriptions.filter(Boolean));
    let newValue162 = false;
    const newValue163 = Date.now();
    newValue161.forEach(newValue164 => {
      if (Array.isArray(newValue164.dmHistory)) newValue162 = cleanupStaleYtGeneratingMessages(newValue164.dmHistory, newValue163) || newValue162;
    });
    if (newValue162) {
      saveYoutubeData();
      const newValue165 = getCurrentYtChatThreadRef();
      if (newValue165) refreshYtChatThreadIfVisible(newValue165);
    }
    return newValue162;
  }
  function markYtChatGenerationFailed(newValue166, newValue167) {
    const newValue168 = resolveYtChatThread(newValue166?.channelId);
    if (!newValue168) return;
    const newValue169 = newValue168.history.find(newValue170 => newValue170?.type === "system" && newValue170.generationId === newValue167);
    newValue169 && (markYtGenerationMessageFailed(newValue169), saveYoutubeData(), refreshYtChatThreadIfVisible(newValue166));
  }
  function replaceYtChatGenerationWithReplies(newValue171, newValue172, newValue173) {
    const newValue174 = resolveYtChatThread(newValue171?.channelId);
    if (!newValue174) return false;
    const newValue175 = Array.isArray(newValue173) ? newValue173.filter(newValue176 => newValue176?.text) : [];
    if (!newValue175.length) {
      const newValue177 = newValue174.history.find(newValue178 => newValue178?.type === "system" && newValue178.generationId === newValue172);
      if (newValue177) markYtGenerationMessageFailed(newValue177);
      return saveYoutubeData(), refreshYtChatThreadIfVisible(newValue171), false;
    }
    const newValue179 = newValue174.history.findIndex(newValue180 => newValue180?.type === "system" && newValue180.generationId === newValue172);
    if (newValue179 < 0) return false;
    newValue174.history.splice(newValue179, 1, ...newValue175);
    if (!isCurrentYtChatThread(newValue171)) markYtMessagesUnread(newValue174.channel, newValue175.length);
    return saveYoutubeData(), refreshYtChatThreadIfVisible(newValue171), true;
  }
  function buildYtGeneratedChatMessage(newValue181, newValue182, newValue183) {
    const newValue184 = normalizeYtChatReply(newValue181?.reply);
    if (!newValue184.text) return null;
    return {
      type: newValue181.type,
      name: newValue181.name,
      speakerId: newValue181.speakerId,
      avatarUrl: newValue181.avatarUrl,
      text: newValue184.text,
      translationZh: newValue184.translationZh,
      id: createYtChatRuntimeId("yt_reply"),
      generationId: newValue183,
      source: YT_CHAT_GENERATION_SOURCE,
      createdAt: Date.now() + newValue182
    };
  }
  window.addEventListener("pageshow", cleanupAllStaleYtChatGenerations), document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") cleanupAllStaleYtChatGenerations();
  });
  if (dmContainer) {
    let isDraggingDm = false;
    dmContainer.addEventListener("touchstart", () => {
      isDraggingDm = false;
    }, {
      passive: true
    }), dmContainer.addEventListener("touchmove", () => {
      isDraggingDm = true;
    }, {
      passive: true
    }), dmContainer.addEventListener("touchend", () => {
      if (isDraggingDm) {
        if (dmInput && document.activeElement === dmInput) dmInput.blur();
      }
    }), dmContainer.addEventListener("click", () => {
      if (dmInput && document.activeElement === dmInput) dmInput.blur();
    });
  }
  dmInput && (dmInput.addEventListener("focus", () => {
    if (typeof window.setYtChatKeyboardLock === "function") window.setYtChatKeyboardLock(dmView, true);else {
      if (dmView) dmView.classList.add("keyboard-open");
    }
  }), dmInput.addEventListener("blur", () => {
    if (typeof window.setYtChatKeyboardLock === "function") window.setYtChatKeyboardLock(dmView, false);else {
      if (dmView) dmView.classList.remove("keyboard-open");
    }
    window.resetYtViewportOffset?.();
  }));
  const dmSettingsSheet = document.getElementById("yt-dm-settings-sheet"),
    dmGoHomeBtn = document.getElementById("yt-dm-go-home-btn"),
    dmClearHistoryBtn = document.getElementById("yt-dm-clear-history-btn"),
    dmDeleteFriendBtn = document.getElementById("yt-dm-delete-friend-btn");
  dmSettingsSheet && dmSettingsSheet.addEventListener("mousedown", newValue185 => {
    if (newValue185.target === dmSettingsSheet) dmSettingsSheet.classList.remove("active");
  });
  dmGoHomeBtn && dmGoHomeBtn.addEventListener("click", () => {
    if (dmSettingsSheet) dmSettingsSheet.classList.remove("active");
    const newValue186 = getCurrentYtDmChannel();
    closeYtDirectMessage();
    if (newValue186) {
      const newValue187 = document.querySelector(".yt-nav-item[data-target=\"yt-home-tab\"]");
      if (newValue187) newValue187.click();
      openSubChannelView(newValue186);
    }
  });
  dmClearHistoryBtn && dmClearHistoryBtn.addEventListener("click", () => {
    window.showCustomModal({
      title: "清空聊天记录",
      message: "确定要清空与该联系人的私信记录吗？",
      confirmText: "清空",
      cancelText: "取消",
      isDestructive: true,
      onConfirm: () => {
        if (getCurrentYtDmChannel()) {
          getCurrentYtDmChannel().dmHistory = [], getCurrentYtDmChannel().unreadDmCount = 0, setYtDmReply(null), renderYtDmHistory(), renderMessagesList(), saveYoutubeData();
          if (window.showToast) window.showToast("私信记录已清空");
        }
        if (dmSettingsSheet) dmSettingsSheet.classList.remove("active");
      }
    });
  });
  dmDeleteFriendBtn && dmDeleteFriendBtn.addEventListener("click", () => {
    window.showCustomModal({
      title: "删除私信",
      message: "确定要删除该私信吗？聊天记录将被清空。",
      confirmText: "删除",
      cancelText: "取消",
      isDestructive: true,
      onConfirm: () => {
        if (getCurrentYtDmChannel()) {
          getCurrentYtDmChannel().dmHistory = [], getCurrentYtDmChannel().unreadDmCount = 0, getCurrentYtDmChannel().isFriend = false, saveYoutubeData();
          if (dmSettingsSheet) dmSettingsSheet.classList.remove("active");
          closeYtDirectMessage(), renderMessagesList();
          if (window.showToast) window.showToast("已删除私信");
        }
      }
    });
  });
  function addYtDmMessageToUI(newValue188, newValue189 = dmContainer, newValue190 = null) {
    if (!dmContainer) return;
    const newValue191 = document.createElement("div"),
      newValue192 = getYtBubbleGroupState(newValue188, newValue190),
      newValue193 = newValue192.isConsecutive ? "yt-bubble-compact" : "yt-bubble-group-start",
      newValue194 = "<div class=\"yt-bubble-avatar yt-bubble-avatar-placeholder\" aria-hidden=\"true\"></div>";
    newValue191.dataset.ytSpeakerKey = newValue192.speakerKey;
    if (newValue188.isOffer) {
      newValue191.className = "yt-bubble-row left " + newValue193;
      const newValue195 = newValue188.offerStatus === "accepted",
        newValue196 = newValue188.offerStatus === "rejected",
        newValue197 = newValue188.offerStatus === "completed",
        newValue198 = newValue188.offerStatus === "failed";
      let newValue199 = "待处理",
        newValue200 = "#f57c00";
      if (newValue195) newValue199 = "已接取", newValue200 = "#388e3c";else {
        if (newValue196) newValue199 = "已婉拒", newValue200 = "#ff3b30";else {
          if (newValue197) newValue199 = "已完成", newValue200 = "#007aff";else newValue198 && (newValue199 = "已违约", newValue200 = "#8e8e93");
        }
      }
      newValue191.innerHTML = "\n                " + (newValue192.isConsecutive ? newValue194 : "<div class=\"yt-bubble-avatar\"><img src=\"" + (typeof resolveYtChannelAvatar === "function" ? resolveYtChannelAvatar(getCurrentYtDmChannel()) : getCurrentYtDmChannel().avatar) + "\"></div>") + "\n                <div class=\"yt-bubble-content\" style=\"max-width: 80%;\">\n                    " + (newValue192.isConsecutive ? "" : "<div class=\"yt-bubble-name\">" + ytEscapeHtml(newValue188.name || getCurrentYtDmChannel()?.name || "") + "</div>") + "\n                    <div class=\"yt-offer-bubble\" style=\"background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; padding: 12px; cursor: pointer; display: flex; align-items: center; gap: 10px;\">\n                        <div style=\"background: #007aff; color: #fff; width: 32px; height: 32px; border-radius: 8px; display: flex; justify-content: center; align-items: center;\">\n                            <i class=\"fas fa-file-signature\"></i>\n                        </div>\n                        <div style=\"flex: 1;\">\n                            <div style=\"font-size: 14px; font-weight: 600; color: #1c1c1e;\">商务合作邀请</div>\n                            <div style=\"font-size: 12px; color: " + newValue200 + "; font-weight: 500; margin-top: 2px;\">状态: " + newValue199 + "</div>\n                        </div>\n                    </div>\n                </div>\n            ", setTimeout(() => {
        const newValue201 = newValue191.querySelector(".yt-offer-bubble");
        newValue201 && newValue201.addEventListener("click", () => {
          openOfferDetailSheet(newValue188);
        });
      }, 0);
    } else {
      if (newValue188.type === "system") {
        newValue191.className = "yt-bubble-row left " + newValue193;
        const newValue202 = newValue188.status === "generating",
          newValue203 = newValue202 ? "fas fa-circle-notch fa-spin" : "fas fa-triangle-exclamation",
          newValue204 = newValue188.text || (newValue202 ? "生成中..." : "生成中断，请重新生成");
        newValue191.innerHTML = "\n                <div class=\"yt-bubble-avatar\"><i class=\"" + newValue203 + "\" style=\"color:#8e8e93; font-size:16px; line-height:36px; text-align:center; width:100%;\"></i></div>\n                <div class=\"yt-bubble-content\">\n                    <div class=\"yt-bubble-msg\" style=\"background:#f2f2f7; color:#8e8e93; font-size:12px;\">" + ytEscapeHtml(newValue204) + "</div>\n                </div>\n            ";
      } else {
        if (newValue188.type === "user") {
          newValue191.className = "yt-bubble-row right " + newValue193;
          const newValue205 = getYtCurrentUser(),
            newValue206 = getYtBubbleTextMarkup(newValue188);
          newValue191.innerHTML = "\n                " + (newValue192.isConsecutive ? newValue194 : "<div class=\"yt-bubble-avatar\"><img src=\"" + (newValue205.avatarUrl || "https://picsum.photos/100") + "\"></div>") + "\n                <div class=\"yt-bubble-content\">\n                    " + (newValue192.isConsecutive ? "" : "<div class=\"yt-bubble-name\">" + ytEscapeHtml(newValue188.name || newValue205.name || "我") + "</div>") + "\n                    <div class=\"" + newValue206.className + "\" " + newValue206.attributes + ">" + newValue206.html + "</div>\n                </div>\n            ";
        } else {
          if (newValue188.type === "char") {
            newValue191.className = "yt-bubble-row left " + newValue193;
            const newValue207 = ytEscapeHtml(newValue188.name || getCurrentYtDmChannel()?.name || "");
            let newValue208 = typeof resolveYtChannelAvatar === "function" ? resolveYtChannelAvatar(getCurrentYtDmChannel()) : getCurrentYtDmChannel().avatar;
            const newValue209 = getYtBubbleTextMarkup(newValue188);
            newValue191.innerHTML = "\n                " + (newValue192.isConsecutive ? newValue194 : "<div class=\"yt-bubble-avatar\"><img src=\"" + newValue208 + "\"></div>") + "\n                <div class=\"yt-bubble-content\">\n                    " + (newValue192.isConsecutive ? "" : "<div class=\"yt-bubble-name\" style=\"color: #1c1c1e; font-weight: 500; display: flex; align-items: center;\">" + newValue207 + "</div>") + "\n                    <div class=\"" + newValue209.className + "\" " + newValue209.attributes + ">" + newValue209.html + "</div>\n                </div>\n            ";
          }
        }
      }
    }
    newValue189.appendChild(newValue191);
    if (!newValue188.isOffer && (newValue188.type === "user" || newValue188.type === "char") && String(newValue188.text || "").trim()) {
      const newValue210 = newValue191.querySelector(".yt-bubble-msg");
      newValue210.classList.add("yt-dm-actionable"), newValue210.tabIndex = 0, ytDmBubbleMessages.set(newValue210, newValue188);
      if (newValue188.replyTo?.text) {
        const newValue211 = document.createElement("blockquote");
        newValue211.className = "yt-dm-bubble-quote";
        const newValue212 = document.createElement("strong");
        newValue212.textContent = newValue188.replyTo.name || "";
        const newValue213 = document.createElement("span");
        newValue213.textContent = newValue188.replyTo.text, newValue211.append(newValue212, newValue213), newValue210.prepend(newValue211);
      }
    }
    bindYtBubbleTranslation(newValue191);
  }
  async function triggerYtDmAPI(newValue214 = "", newValue215 = {}) {
    if (!window.apiConfig?.endpoint || !window.apiConfig?.apiKey) {
      window.showToast?.("请先配置 API");
      return;
    }
    const newValue216 = newValue215.channelId ? {
      channelId: String(newValue215.channelId),
      mode: "dm"
    } : getCurrentYtChatThreadRef();
    if (!newValue216 || ytDmRequests.has(newValue216.channelId)) return;
    const newValue217 = newValue216 ? resolveYtChatThread(newValue216.channelId) : null;
    if (!newValue217) return;
    const newValue218 = newValue217.history,
      newValue219 = newValue215.reroll ? getYtDmRerollBatch(newValue218) : null;
    if (newValue215.reroll && !newValue219) return window.showToast?.("暂无可重回的回复");
    const newValue220 = newValue219 ? newValue218.slice(0, newValue219.start) : newValue218;
    let newValue221 = null;
    if (!newValue219 && newValue214.length > 0) {
      const newValue222 = getYtCurrentUser();
      newValue221 = {
        type: "user",
        name: newValue222.name || "我",
        text: newValue214,
        id: createYtChatRuntimeId("yt_user"),
        source: "yt-chat-user",
        createdAt: Date.now()
      };
      if (isCurrentYtChatThread(newValue216)) {
        if (!newValue215.channelId && ytDmReply) newValue221.replyTo = ytDmReply;
        if (dmInput) dmInput.value = "";
        if (!newValue215.channelId) setYtDmReply(null);
      }
      newValue218.push(newValue221);
    }
    const newValue223 = getLatestYtNonSystemMessage(newValue220)?.type === "user";
    ytDmRequests.set(newValue216.channelId, {
      reroll: newValue219
    }), updateYtDmLoading();
    const newValue224 = createYtChatRuntimeId("yt_gen");
    if (!newValue219) {
      cleanupStaleYtGeneratingMessages(newValue218);
      const newValue225 = createYtGenerationPlaceholder(newValue224);
      newValue218.push(newValue225), saveYoutubeData();
      if (isCurrentYtChatThread(newValue216)) {
        if (newValue221) addYtDmMessageToUI(newValue221);
        addYtDmMessageToUI(newValue225);
      }
    }
    try {
      const newValue226 = newValue217.channel,
        newValue227 = getYtCurrentUser(),
        newValue228 = newValue227.persona || "普通粉丝",
        newValue229 = newValue220.filter(newValue230 => newValue230?.type !== "system"),
        newValue231 = newValue229.map(newValue232 => (newValue232?.name || "") + ": " + (newValue232?.text || "")).join("\n"),
        newValue233 = window.getYtWorldBookContext ? window.getYtWorldBookContext((newValue226?.name || "") + "\n" + newValue231) : "",
        newValue234 = newValue229.map(newValue235 => {
          const newValue236 = newValue235.replyTo?.text ? " [引用 " + (newValue235.replyTo.name || "") + "：" + newValue235.replyTo.text + "]" : "";
          return newValue235.type + " " + newValue235.name + ": " + newValue235.text + newValue236;
        }).join("\n"),
        newValue237 = newValue226.isBusiness ? "这是商务私信，你扮演品牌方或赞助商“" + newValue226.name + "”，自然对接合作细节。" : "",
        newValue238 = newValue226.preferredLanguage ? "保持联系人此前的惯用语言：" + newValue226.preferredLanguage + "。" : "",
        newValue239 = "这是一对一私信。" + (newValue223 ? "用户刚刚发送了消息，请自然承接最后一条内容。" : "用户没有发送新消息，请根据已有上下文自然继续话题。") + "作为“" + newValue226.name + "”直接回复“" + (newValue227.name || "我") + "”。" + newValue238 + newValue237;
      function newValue240(newValue241) {
        if (newValue241 && typeof newValue241 === "object") return String(newValue241.text || newValue241.content || "").trim();
        return String(newValue241 || "").trim();
      }
      function newValue242(newValue243, newValue244) {
        const newValue245 = Array.isArray(newValue243) ? newValue243.slice(0, 6) : [];
        if (newValue245.length === 0) return newValue244 + "：暂无往期视频。";
        return newValue244 + "：\n" + newValue245.map((newValue246, newValue247) => {
          const newValue248 = (Array.isArray(newValue246?.liveTranscript) ? newValue246.liveTranscript : []).slice(-12).map(newValue249 => "" + (newValue249?.name ? newValue249.name + "：" : "") + newValue240(newValue249)).filter(Boolean).join("｜"),
            newValue250 = (Array.isArray(newValue246?.initialBubbles) ? newValue246.initialBubbles : []).slice(-8).map(newValue240).filter(Boolean).join("｜"),
            newValue251 = (Array.isArray(newValue246?.comments) ? newValue246.comments : []).slice(-8).map(newValue252 => (newValue252?.name || "观众") + "：" + newValue240(newValue252)).filter(Boolean).join("｜");
          return newValue247 + 1 + ". 标题：" + (newValue246?.title || "无标题") + "\n简介：" + (newValue246?.desc || "无") + "\n公开内容：" + (newValue248 || newValue250 || "无可用发言记录") + "\n代表评论：" + (newValue251 || "无");
        }).join("\n\n");
      }
      const newValue253 = "【双方往期视频公开内容】\n" + newValue242(newValue226?.generatedContent?.pastVideos, (newValue226.name || "Char") + "自己的往期") + "\n\n" + newValue242(channelState?.pastVideos, (newValue227.name || "User") + "的往期") + "\n你可以在话题相关时自然回忆、评价或追问这些视频内容，但不能声称看过这里没有记录的内容。",
        newValue254 = window.imApp?.buildImessageContextForYoutube ? await window.imApp.buildImessageContextForYoutube(newValue226) : "",
        newValue255 = newValue254.includes("<mounted_youtube_public_context>") ? "" : newValue253;
      let newValue256 = channelState.groupChatPrompt || defaultDmPrompt;
      const newValue257 = typeof window.getYtChannelPersonaWithRelationships === "function" ? window.getYtChannelPersonaWithRelationships(newValue226) : newValue226.desc || "未知";
      let newValue258 = newValue256.replace(/{char}/g, newValue226.name || "").replace(/{char_persona}/g, newValue257).replace(/{user}/g, newValue227.name || "我").replace(/{user_persona}/g, newValue228).replace(/{admins}/g, "").replace(/{wb_context}/g, newValue233).replace(/{chat_history}/g, newValue234).replace(/{trigger_instruction}/g, newValue239);
      newValue258 += "\n\n" + newValue255 + "\n\n" + newValue254 + "\n\n【一对一私信输出协议｜不可省略】\n- 只生成当前联系人的回复，不得生成群聊、旁人或用户发言。\n- 返回 {\"charReplies\":[{\"text\":\"原文\",\"translationZh\":\"中文翻译或空字符串\"}]}。\n- 外语必须提供自然中文翻译；中文的 translationZh 为空字符串。\n- 只返回合法 JSON，不要 Markdown。";
      const newValue259 = window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint),
        newValue260 = await fetch(newValue259, {
          u2ApiTrace: {
            service: "text",
            source: "YouTube › 私信",
            purpose: newValue219 ? "重回私信回复" : "生成私信回复"
          },
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + window.apiConfig.apiKey
          },
          body: JSON.stringify({
            model: window.apiConfig.model || "gpt-3.5-turbo",
            messages: [{
              role: "user",
              content: newValue258
            }],
            temperature: 0.8,
            response_format: {
              type: "json_object"
            }
          })
        });
      if (!newValue260.ok) throw window.u2Api?.createHttpError?.(newValue260, await window.u2Api?.readApiError?.(newValue260)) || Object.assign(new Error("HTTP " + newValue260.status), {
        status: newValue260.status
      });
      const newValue261 = await newValue260.json();
      let newValue262 = newValue261.choices[0].message.content;
      newValue262 = newValue262.replace(/```json/g, "").replace(/```/g, "").trim();
      const newValue263 = sanitizeObj(JSON.parse(newValue262)),
        newValue264 = Array.isArray(newValue263.charReplies) ? newValue263.charReplies : newValue263.charReply ? [newValue263.charReply] : [],
        newValue265 = newValue264.map(newValue266 => ({
          type: "char",
          name: newValue226.name,
          reply: newValue266
        })),
        newValue267 = newValue265.map((newValue268, newValue269) => buildYtGeneratedChatMessage(newValue268, newValue269, newValue224)).filter(Boolean);
      if (newValue219) {
        if (!newValue267.length) throw new Error("Empty YouTube DM reroll");
        replaceYtDmRerollBatch(newValue216, newValue219, newValue267);
      } else replaceYtChatGenerationWithReplies(newValue216, newValue224, newValue267);
    } catch (newValue270) {
      console.error("YouTube DM API Error:", newValue270);
      if (newValue219 && !resolveYtDmRerollTarget(newValue216, newValue219)) return;
      if (!newValue219) markYtChatGenerationFailed(newValue216, newValue224);
      const newValue271 = newValue219 ? "私信重回" : "私信回复生成";
      (!window.u2Api?.isRequestError?.(newValue270) || !window.u2Api.reportError(newValue270, {
        operation: newValue271
      })) && window.showToast?.(newValue219 ? "重回失败，原回复已保留" : "网络错误，无法获取回复");
    } finally {
      ytDmRequests["delete"](newValue216.channelId), updateYtDmLoading();
    }
  }
})();
