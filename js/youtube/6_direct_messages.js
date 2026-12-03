(() => {
  const openLegacyDirectMessage = window.openDMChat;
  const resolveChannel = id => mockSubscriptions.find(channel => String(channel.id) === String(id));
  const getYtCurrentUser = () => window.getYtEffectiveUserState?.() || {};
  const dmView = document.getElementById("yt-direct-message-view"),
    dmBackBtn = document.getElementById("yt-direct-message-back-btn"),
    dmTitle = document.getElementById("yt-direct-message-title"),
    dmContainer = document.getElementById("yt-direct-message-container"),
    dmInput = document.getElementById("yt-direct-message-input"),
    dmApiBtn = document.getElementById("yt-direct-message-api-btn"),
    dmSendBtn = document.getElementById("yt-direct-message-send-btn"),
    dmSettingsBtn = document.getElementById("yt-direct-message-settings-btn");
  let ytActiveDm = null;
  const ytDmRequests = new Set();
  function getCurrentYtDmChannel() {
    return ytActiveDm ? resolveChannel(ytActiveDm.channelId) : null;
  }
  function resolveYtChatThread(localValue1) {
    const localValue2 = resolveChannel(localValue1);
    if (!localValue2) return null;
    if (!Array.isArray(localValue2.dmHistory)) localValue2.dmHistory = [];
    return {
      channel: localValue2,
      channelId: String(localValue2.id),
      mode: "dm",
      history: localValue2.dmHistory
    };
  }
  function getCurrentYtChatThreadRef() {
    return ytActiveDm ? {
      channelId: ytActiveDm.channelId,
      mode: "dm"
    } : null;
  }
  function isCurrentYtChatThread(localValue3) {
    return !!localValue3 && ytActiveDm?.channelId === String(localValue3.channelId) && dmView?.classList.contains("active");
  }
  function refreshYtChatThreadIfVisible(localValue4) {
    if (isCurrentYtChatThread(localValue4)) renderYtDmHistory();
    renderMessagesList();
  }
  function updateYtDmLoading() {
    const localValue5 = !!ytActiveDm && ytDmRequests.has(ytActiveDm.channelId);
    dmApiBtn?.setAttribute("aria-busy", String(localValue5)), dmApiBtn?.classList.toggle("is-loading", localValue5);
  }
  function openYtDirectMessage(localValue6, {
    origin = "messages"
  } = {}) {
    if (!localValue6?.id || !dmView) return null;
    let localValue7 = resolveChannel(localValue6.id);
    !localValue7 && (localValue7 = mergeYtChannelIntoSubscriptions({
      ...localValue6,
      isSubscribed: false
    }, {
      save: false
    }));
    if (!localValue7) return null;
    if (!Array.isArray(localValue7.dmHistory)) localValue7.dmHistory = [];
    if (origin === "channel") localValue7.isFriend = true;
    localValue7.unreadDmCount = 0;
    if (origin === "messages") subChannelView?.classList.remove("active");
    ytActiveDm = {
      channelId: String(localValue7.id),
      origin: origin
    }, window.releaseYtChatKeyboardLock?.(dmView);
    if (dmTitle) dmTitle.textContent = localValue7.name;
    if (dmInput) dmInput.value = "";
    return renderYtDmHistory(), dmView.classList.add("active"), updateYtDmLoading(), saveYoutubeData(), renderMessagesList(), localValue7;
  }
  function closeYtDirectMessage() {
    if (document.activeElement === dmInput) dmInput.blur();
    window.releaseYtChatKeyboardLock?.(), dmView?.classList.remove("active"), dmSettingsSheet?.classList.remove("active"), document.getElementById("yt-offer-detail-sheet")?.classList.remove("active"), ytActiveDm = null, renderMessagesList();
  }
  function renderYtDmHistory() {
    const localValue8 = getCurrentYtDmChannel();
    if (!dmContainer || !localValue8) return;
    if (cleanupStaleYtGeneratingMessages(localValue8.dmHistory)) saveYoutubeData();
    const localValue9 = document.createDocumentFragment();
    let localValue10 = "";
    localValue8.dmHistory.forEach(localValue11 => {
      addYtDmMessageToUI(localValue11, localValue9, localValue10), localValue10 = getYtBubbleSpeakerKey(localValue11);
    }), dmContainer.replaceChildren(localValue9), dmContainer.scrollTop = dmContainer.scrollHeight;
  }
  function sendYtDirectMessage(localValue12) {
    const localValue13 = getCurrentYtDmChannel();
    if (!localValue12 || !localValue13) return false;
    const localValue14 = getYtCurrentUser(),
      localValue15 = {
        type: "user",
        name: localValue14.name || "我",
        text: localValue12,
        id: createYtChatRuntimeId("yt_user"),
        createdAt: Date.now()
      };
    localValue13.dmHistory.push(localValue15), localValue13.isFriend = true, saveYoutubeData(), addYtDmMessageToUI(localValue15);
    if (dmInput) dmInput.value = "";
    return renderMessagesList(), true;
  }
  window.openYtDirectMessage = openYtDirectMessage;
  window.openDMChat = channel => channel?.isBusiness ? openLegacyDirectMessage(channel) : openYtDirectMessage(channel);
  dmBackBtn?.addEventListener("click", closeYtDirectMessage), dmSettingsBtn?.addEventListener("click", () => {
    if (getCurrentYtDmChannel()) dmSettingsSheet?.classList.add("active");
  }), dmSendBtn?.addEventListener("click", () => sendYtDirectMessage(dmInput?.value.trim())), dmApiBtn?.addEventListener("click", () => triggerYtDmAPI(dmInput?.value.trim() || "")), window.mobileInputCompat?.register({
    input: dmInput,
    root: dmView,
    scrollContainer: dmContainer,
    onSend: () => dmSendBtn?.click(),
    allowEmpty: false,
    openClasses: ["keyboard-open", "yt-chat-keyboard-lock"]
  });
  function normalizeYtChatReply(localValue16) {
    if (typeof normalizeYtGeneratedMessage === "function") return normalizeYtGeneratedMessage(localValue16);
    if (typeof localValue16 === "string") return {
      text: localValue16.trim(),
      translationZh: ""
    };
    return {
      text: String(localValue16?.text ?? localValue16?.content ?? "").trim(),
      translationZh: String(localValue16?.translationZh ?? localValue16?.translation ?? "").trim()
    };
  }
  function getYtBubbleSpeakerKey(localValue17) {
    if (localValue17?.type === "system") return "system:" + (localValue17?.status || "");
    if (localValue17?.type === "user") return "user";
    if (localValue17?.isOffer || localValue17?.type === "char") return "char:" + (localValue17?.name || getCurrentYtDmChannel()?.name || "");
    return "fan:" + (localValue17?.name || "");
  }
  function getYtBubbleGroupState(localValue18, localValue19 = null) {
    const localValue20 = getYtBubbleSpeakerKey(localValue18);
    if (localValue19 === null) localValue19 = dmContainer?.lastElementChild?.dataset?.ytSpeakerKey || "";
    return {
      speakerKey: localValue20,
      isConsecutive: localValue19 === localValue20
    };
  }
  function getYtBubbleTextMarkup(localValue21) {
    const localValue22 = ytEscapeHtml(localValue21?.text || ""),
      localValue23 = String(localValue21?.translationZh || "").trim();
    return {
      className: localValue23 ? "yt-bubble-msg yt-bubble-translatable" : "yt-bubble-msg",
      attributes: localValue23 ? "role=\"button\" tabindex=\"0\" aria-expanded=\"false\" aria-label=\"展开中文翻译\"" : "",
      html: "" + localValue22 + (localValue23 ? "<div class=\"yt-bubble-translation\">" + ytEscapeHtml(localValue23) + "</div>" : "")
    };
  }
  function bindYtBubbleTranslation(localValue24) {
    const localValue25 = localValue24?.querySelector(".yt-bubble-translatable");
    if (!localValue25) return;
    const localValue26 = () => {
      const localValue27 = localValue25.classList.toggle("yt-translation-expanded");
      localValue25.setAttribute("aria-expanded", String(localValue27)), localValue25.setAttribute("aria-label", localValue27 ? "收起中文翻译" : "展开中文翻译");
    };
    localValue25.addEventListener("click", localValue28 => {
      localValue28.stopPropagation(), localValue26();
    }), localValue25.addEventListener("keydown", localValue29 => {
      if (localValue29.key !== "Enter" && localValue29.key !== " ") return;
      localValue29.preventDefault(), localValue26();
    });
  }
  const YT_CHAT_GENERATION_STALE_MS = 2 * 60 * 1000,
    YT_CHAT_GENERATION_SOURCE = "yt-chat-api";
  function createYtChatRuntimeId(localValue30 = "yt_msg") {
    return localValue30 + "_" + Date.now() + "_" + Math.random().toString(36).slice(2, 9);
  }
  function getLatestYtNonSystemMessage(localValue31) {
    for (let localValue32 = localValue31.length - 1; localValue32 >= 0; localValue32--) {
      if (localValue31[localValue32]?.type !== "system") return localValue31[localValue32];
    }
    return null;
  }
  function createYtGenerationPlaceholder(localValue33) {
    return {
      type: "system",
      id: localValue33,
      generationId: localValue33,
      source: YT_CHAT_GENERATION_SOURCE,
      status: "generating",
      text: "生成中...",
      createdAt: Date.now()
    };
  }
  function markYtGenerationMessageFailed(localValue34, localValue35 = Date.now()) {
    if (!localValue34 || localValue34.type !== "system" || localValue34.status !== "generating") return false;
    return localValue34.status = "failed", localValue34.text = "生成中断，请重新生成", localValue34.updatedAt = localValue35, true;
  }
  function cleanupStaleYtGeneratingMessages(localValue36, localValue37 = Date.now()) {
    if (!Array.isArray(localValue36)) return false;
    let localValue38 = false;
    return localValue36.forEach(localValue39 => {
      if (localValue39?.type !== "system" || localValue39.status !== "generating") return;
      const localValue40 = Number(localValue39.createdAt) || 0;
      if (localValue40 > 0 && localValue37 - localValue40 <= YT_CHAT_GENERATION_STALE_MS) return;
      localValue38 = markYtGenerationMessageFailed(localValue39, localValue37) || localValue38;
    }), localValue38;
  }
  function cleanupAllStaleYtChatGenerations() {
    const localValue41 = [];
    if (Array.isArray(mockSubscriptions)) localValue41.push(...mockSubscriptions.filter(Boolean));
    let localValue42 = false;
    const localValue43 = Date.now();
    localValue41.forEach(localValue44 => {
      if (Array.isArray(localValue44.dmHistory)) localValue42 = cleanupStaleYtGeneratingMessages(localValue44.dmHistory, localValue43) || localValue42;
    });
    if (localValue42) {
      saveYoutubeData();
      const localValue45 = getCurrentYtChatThreadRef();
      if (localValue45) refreshYtChatThreadIfVisible(localValue45);
    }
    return localValue42;
  }
  function markYtChatGenerationFailed(localValue46, localValue47) {
    const localValue48 = resolveYtChatThread(localValue46?.channelId);
    if (!localValue48) return;
    const localValue49 = localValue48.history.find(localValue50 => localValue50?.generationId === localValue47);
    localValue49 && (markYtGenerationMessageFailed(localValue49), saveYoutubeData(), refreshYtChatThreadIfVisible(localValue46));
  }
  function replaceYtChatGenerationWithReplies(localValue51, localValue52, localValue53) {
    const localValue54 = resolveYtChatThread(localValue51?.channelId);
    if (!localValue54) return false;
    const localValue55 = Array.isArray(localValue53) ? localValue53.filter(localValue56 => localValue56?.text) : [];
    if (!localValue55.length) {
      const localValue57 = localValue54.history.find(localValue58 => localValue58?.generationId === localValue52);
      if (localValue57) markYtGenerationMessageFailed(localValue57);
      return saveYoutubeData(), refreshYtChatThreadIfVisible(localValue51), false;
    }
    const localValue59 = localValue54.history.findIndex(localValue60 => localValue60?.generationId === localValue52);
    if (localValue59 < 0) return false;
    localValue54.history.splice(localValue59, 1, ...localValue55);
    if (!isCurrentYtChatThread(localValue51)) markYtMessagesUnread(localValue54.channel, localValue55.length);
    return saveYoutubeData(), refreshYtChatThreadIfVisible(localValue51), true;
  }
  function buildYtGeneratedChatMessage(localValue61, localValue62 = 0) {
    const localValue63 = normalizeYtChatReply(localValue61?.reply);
    if (!localValue63.text) return null;
    return {
      type: localValue61.type,
      name: localValue61.name,
      speakerId: localValue61.speakerId,
      avatarUrl: localValue61.avatarUrl,
      text: localValue63.text,
      translationZh: localValue63.translationZh,
      id: createYtChatRuntimeId("yt_reply"),
      source: YT_CHAT_GENERATION_SOURCE,
      createdAt: Date.now() + localValue62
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
  const dmSettingsSheet = document.getElementById("yt-private-settings-sheet"),
    dmGoHomeBtn = document.getElementById("yt-private-go-home-btn"),
    dmClearHistoryBtn = document.getElementById("yt-private-clear-history-btn"),
    dmDeleteFriendBtn = document.getElementById("yt-private-delete-friend-btn");
  dmSettingsSheet && dmSettingsSheet.addEventListener("mousedown", localValue64 => {
    if (localValue64.target === dmSettingsSheet) dmSettingsSheet.classList.remove("active");
  });
  dmGoHomeBtn && dmGoHomeBtn.addEventListener("click", () => {
    if (dmSettingsSheet) dmSettingsSheet.classList.remove("active");
    const localValue65 = getCurrentYtDmChannel();
    closeYtDirectMessage();
    if (localValue65) {
      const localValue66 = document.querySelector(".yt-nav-item[data-target=\"yt-home-tab\"]");
      if (localValue66) localValue66.click();
      openSubChannelView(localValue65);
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
          getCurrentYtDmChannel().dmHistory = [], getCurrentYtDmChannel().unreadDmCount = 0, renderYtDmHistory(), renderMessagesList(), saveYoutubeData();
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
  function addYtDmMessageToUI(localValue67, localValue68 = dmContainer, localValue69 = null) {
    if (!dmContainer) return;
    const localValue70 = document.createElement("div"),
      localValue71 = getYtBubbleGroupState(localValue67, localValue69),
      localValue72 = localValue71.isConsecutive ? "yt-bubble-compact" : "yt-bubble-group-start",
      localValue73 = "<div class=\"yt-bubble-avatar yt-bubble-avatar-placeholder\" aria-hidden=\"true\"></div>";
    localValue70.dataset.ytSpeakerKey = localValue71.speakerKey;
    if (localValue67.isOffer) {
      localValue70.className = "yt-bubble-row left " + localValue72;
      const localValue74 = localValue67.offerStatus === "accepted",
        localValue75 = localValue67.offerStatus === "rejected",
        localValue76 = localValue67.offerStatus === "completed",
        localValue77 = localValue67.offerStatus === "failed";
      let localValue78 = "待处理",
        localValue79 = "#f57c00";
      if (localValue74) localValue78 = "已接取", localValue79 = "#388e3c";else {
        if (localValue75) localValue78 = "已婉拒", localValue79 = "#ff3b30";else {
          if (localValue76) localValue78 = "已完成", localValue79 = "#007aff";else localValue77 && (localValue78 = "已违约", localValue79 = "#8e8e93");
        }
      }
      localValue70.innerHTML = "\n                " + (localValue71.isConsecutive ? localValue73 : "<div class=\"yt-bubble-avatar\"><img src=\"" + (typeof resolveYtChannelAvatar === "function" ? resolveYtChannelAvatar(getCurrentYtDmChannel()) : getCurrentYtDmChannel().avatar) + "\"></div>") + "\n                <div class=\"yt-bubble-content\" style=\"max-width: 80%;\">\n                    " + (localValue71.isConsecutive ? "" : "<div class=\"yt-bubble-name\">" + ytEscapeHtml(localValue67.name || getCurrentYtDmChannel()?.name || "") + "</div>") + "\n                    <div class=\"yt-offer-bubble\" style=\"background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); border: 1px solid rgba(0,0,0,0.08); border-radius: 20px; padding: 12px; cursor: pointer; display: flex; align-items: center; gap: 10px;\">\n                        <div style=\"background: #007aff; color: #fff; width: 32px; height: 32px; border-radius: 8px; display: flex; justify-content: center; align-items: center;\">\n                            <i class=\"fas fa-file-signature\"></i>\n                        </div>\n                        <div style=\"flex: 1;\">\n                            <div style=\"font-size: 14px; font-weight: 600; color: #1c1c1e;\">商务合作邀请</div>\n                            <div style=\"font-size: 12px; color: " + localValue79 + "; font-weight: 500; margin-top: 2px;\">状态: " + localValue78 + "</div>\n                        </div>\n                    </div>\n                </div>\n            ", setTimeout(() => {
        const localValue80 = localValue70.querySelector(".yt-offer-bubble");
        localValue80 && localValue80.addEventListener("click", () => {
          openOfferDetailSheet(localValue67);
        });
      }, 0);
    } else {
      if (localValue67.type === "system") {
        localValue70.className = "yt-bubble-row left " + localValue72;
        const localValue81 = localValue67.status === "generating",
          localValue82 = localValue81 ? "fas fa-circle-notch fa-spin" : "fas fa-triangle-exclamation",
          localValue83 = localValue67.text || (localValue81 ? "生成中..." : "生成中断，请重新生成");
        localValue70.innerHTML = "\n                <div class=\"yt-bubble-avatar\"><i class=\"" + localValue82 + "\" style=\"color:#8e8e93; font-size:16px; line-height:36px; text-align:center; width:100%;\"></i></div>\n                <div class=\"yt-bubble-content\">\n                    <div class=\"yt-bubble-msg\" style=\"background:#f2f2f7; color:#8e8e93; font-size:12px;\">" + ytEscapeHtml(localValue83) + "</div>\n                </div>\n            ";
      } else {
        if (localValue67.type === "user") {
          localValue70.className = "yt-bubble-row right " + localValue72;
          const localValue84 = getYtCurrentUser(),
            localValue85 = getYtBubbleTextMarkup(localValue67);
          localValue70.innerHTML = "\n                " + (localValue71.isConsecutive ? localValue73 : "<div class=\"yt-bubble-avatar\"><img src=\"" + (localValue84.avatarUrl || "https://picsum.photos/100") + "\"></div>") + "\n                <div class=\"yt-bubble-content\">\n                    " + (localValue71.isConsecutive ? "" : "<div class=\"yt-bubble-name\">" + ytEscapeHtml(localValue67.name || localValue84.name || "我") + "</div>") + "\n                    <div class=\"" + localValue85.className + "\" " + localValue85.attributes + ">" + localValue85.html + "</div>\n                </div>\n            ";
        } else {
          if (localValue67.type === "char") {
            localValue70.className = "yt-bubble-row left " + localValue72;
            const localValue86 = ytEscapeHtml(localValue67.name || getCurrentYtDmChannel()?.name || "");
            let localValue87 = typeof resolveYtChannelAvatar === "function" ? resolveYtChannelAvatar(getCurrentYtDmChannel()) : getCurrentYtDmChannel().avatar;
            const localValue88 = getYtBubbleTextMarkup(localValue67);
            localValue70.innerHTML = "\n                " + (localValue71.isConsecutive ? localValue73 : "<div class=\"yt-bubble-avatar\"><img src=\"" + localValue87 + "\"></div>") + "\n                <div class=\"yt-bubble-content\">\n                    " + (localValue71.isConsecutive ? "" : "<div class=\"yt-bubble-name\" style=\"color: #1c1c1e; font-weight: 500; display: flex; align-items: center;\">" + localValue86 + "</div>") + "\n                    <div class=\"" + localValue88.className + "\" " + localValue88.attributes + ">" + localValue88.html + "</div>\n                </div>\n            ";
          }
        }
      }
    }
    localValue68.appendChild(localValue70), bindYtBubbleTranslation(localValue70);
  }
  async function triggerYtDmAPI(localValue89 = "", localValue90 = {}) {
    if (!window.apiConfig?.endpoint || !window.apiConfig?.apiKey) {
      window.showToast?.("请先配置 API");
      return;
    }
    const localValue91 = localValue90.channelId ? {
      channelId: String(localValue90.channelId),
      mode: "dm"
    } : getCurrentYtChatThreadRef();
    if (!localValue91 || ytDmRequests.has(localValue91.channelId)) return;
    const localValue92 = localValue91 ? resolveYtChatThread(localValue91.channelId) : null;
    if (!localValue92) return;
    const localValue93 = localValue92.history;
    cleanupStaleYtGeneratingMessages(localValue93);
    let localValue94 = false,
      localValue95 = null;
    if (localValue89.length > 0) {
      localValue94 = true;
      const localValue96 = getYtCurrentUser();
      localValue95 = {
        type: "user",
        name: localValue96.name || "我",
        text: localValue89,
        id: createYtChatRuntimeId("yt_user"),
        source: "yt-chat-user",
        createdAt: Date.now()
      }, localValue93.push(localValue95);
      if (isCurrentYtChatThread(localValue91) && dmInput) dmInput.value = "";
    } else localValue94 = getLatestYtNonSystemMessage(localValue93)?.type === "user";
    ytDmRequests.add(localValue91.channelId), updateYtDmLoading();
    const localValue97 = createYtChatRuntimeId("yt_gen"),
      localValue98 = createYtGenerationPlaceholder(localValue97);
    localValue93.push(localValue98), saveYoutubeData();
    if (isCurrentYtChatThread(localValue91)) {
      if (localValue95) addYtDmMessageToUI(localValue95);
      addYtDmMessageToUI(localValue98);
    }
    try {
      const localValue99 = localValue92.channel,
        localValue100 = getYtCurrentUser(),
        localValue101 = localValue100.persona || "普通粉丝",
        localValue102 = localValue93.filter(localValue103 => localValue103?.type !== "system"),
        localValue104 = localValue102.map(localValue105 => (localValue105?.name || "") + ": " + (localValue105?.text || "")).join("\n"),
        localValue106 = window.getYtWorldBookContext ? window.getYtWorldBookContext((localValue99?.name || "") + "\n" + localValue104) : "",
        localValue107 = localValue102.map(localValue108 => localValue108.type + " " + localValue108.name + ": " + localValue108.text).join("\n"),
        localValue109 = localValue99.isBusiness ? "这是商务私信，你扮演品牌方或赞助商“" + localValue99.name + "”，自然对接合作细节。" : "",
        localValue110 = localValue99.preferredLanguage ? "保持联系人此前的惯用语言：" + localValue99.preferredLanguage + "。" : "",
        localValue111 = "这是一对一私信。" + (localValue94 ? "用户刚刚发送了消息，请自然承接最后一条内容。" : "用户没有发送新消息，请根据已有上下文自然继续话题。") + "作为“" + localValue99.name + "”直接回复“" + (localValue100.name || "我") + "”。" + localValue110 + localValue109;
      function localValue112(localValue113) {
        if (localValue113 && typeof localValue113 === "object") return String(localValue113.text || localValue113.content || "").trim();
        return String(localValue113 || "").trim();
      }
      function localValue114(localValue115, localValue116) {
        const localValue117 = Array.isArray(localValue115) ? localValue115.slice(0, 6) : [];
        if (localValue117.length === 0) return localValue116 + "：暂无往期视频。";
        return localValue116 + "：\n" + localValue117.map((localValue118, localValue119) => {
          const localValue120 = (Array.isArray(localValue118?.liveTranscript) ? localValue118.liveTranscript : []).slice(-12).map(localValue121 => "" + (localValue121?.name ? localValue121.name + "：" : "") + localValue112(localValue121)).filter(Boolean).join("｜"),
            localValue122 = (Array.isArray(localValue118?.initialBubbles) ? localValue118.initialBubbles : []).slice(-8).map(localValue112).filter(Boolean).join("｜"),
            localValue123 = (Array.isArray(localValue118?.comments) ? localValue118.comments : []).slice(-8).map(localValue124 => (localValue124?.name || "观众") + "：" + localValue112(localValue124)).filter(Boolean).join("｜");
          return localValue119 + 1 + ". 标题：" + (localValue118?.title || "无标题") + "\n简介：" + (localValue118?.desc || "无") + "\n公开内容：" + (localValue120 || localValue122 || "无可用发言记录") + "\n代表评论：" + (localValue123 || "无");
        }).join("\n\n");
      }
      const localValue125 = "【双方往期视频公开内容】\n" + localValue114(localValue99?.generatedContent?.pastVideos, (localValue99.name || "Char") + "自己的往期") + "\n\n" + localValue114(channelState?.pastVideos, (localValue100.name || "User") + "的往期") + "\n你可以在话题相关时自然回忆、评价或追问这些视频内容，但不能声称看过这里没有记录的内容。",
        localValue126 = window.imApp?.buildImessageContextForYoutube ? await window.imApp.buildImessageContextForYoutube(localValue99) : "",
        localValue127 = localValue126.includes("<mounted_youtube_public_context>") ? "" : localValue125;
      let localValue128 = channelState.groupChatPrompt || defaultDmPrompt;
      const localValue129 = typeof window.getYtChannelPersonaWithRelationships === "function" ? window.getYtChannelPersonaWithRelationships(localValue99) : localValue99.desc || "未知";
      let localValue130 = localValue128.replace(/{char}/g, localValue99.name || "").replace(/{char_persona}/g, localValue129).replace(/{user}/g, localValue100.name || "我").replace(/{user_persona}/g, localValue101).replace(/{admins}/g, "").replace(/{wb_context}/g, localValue106).replace(/{chat_history}/g, localValue107).replace(/{trigger_instruction}/g, localValue111);
      localValue130 += "\n\n" + localValue127 + "\n\n" + localValue126 + "\n\n【一对一私信输出协议｜不可省略】\n- 只生成当前联系人的回复，不得生成群聊、旁人或用户发言。\n- 返回 {\"charReplies\":[{\"text\":\"原文\",\"translationZh\":\"中文翻译或空字符串\"}]}。\n- 外语必须提供自然中文翻译；中文的 translationZh 为空字符串。\n- 只返回合法 JSON，不要 Markdown。";
      const localValue131 = window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint),
        localValue132 = await fetch(localValue131, {
          u2ApiTrace: {
            service: "text",
            source: "YouTube › 私信",
            purpose: "生成私信回复"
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
              content: localValue130
            }],
            temperature: 0.8,
            response_format: {
              type: "json_object"
            }
          })
        });
      if (!localValue132.ok) throw window.u2Api?.createHttpError?.(localValue132, await window.u2Api?.readApiError?.(localValue132)) || Object.assign(new Error("HTTP " + localValue132.status), {
        status: localValue132.status
      });
      const localValue133 = await localValue132.json();
      let localValue134 = localValue133.choices[0].message.content;
      localValue134 = localValue134.replace(/```json/g, "").replace(/```/g, "").trim();
      const localValue135 = sanitizeObj(JSON.parse(localValue134)),
        localValue136 = Array.isArray(localValue135.charReplies) ? localValue135.charReplies : localValue135.charReply ? [localValue135.charReply] : [],
        localValue137 = localValue136.map(localValue138 => ({
          type: "char",
          name: localValue99.name,
          reply: localValue138
        })),
        localValue139 = localValue137.map((localValue140, localValue141) => buildYtGeneratedChatMessage(localValue140, localValue141)).filter(Boolean);
      replaceYtChatGenerationWithReplies(localValue91, localValue97, localValue139);
    } catch (localValue142) {
      console.error("YouTube DM API Error:", localValue142), markYtChatGenerationFailed(localValue91, localValue97);
      if (!window.u2Api?.isRequestError?.(localValue142) || !window.u2Api.reportError(localValue142, {
        operation: "私信回复生成"
      })) {
        if (window.showToast) window.showToast("网络错误，无法获取回复");
      }
    } finally {
      ytDmRequests.delete(localValue91.channelId), updateYtDmLoading();
    }
  }
})();
