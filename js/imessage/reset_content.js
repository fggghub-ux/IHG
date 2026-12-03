(function () {
  const localValue1 = window.imApp,
    localValue2 = new Set(),
    localValue3 = localValue4 => String(localValue4 && typeof localValue4 === "object" ? localValue4.id : localValue4);
  localValue1.isFriendContentResetting = localValue5 => localValue2.has(localValue3(localValue5)), localValue1.buildClearedFriendContent = function (localValue6) {
    const localValue7 = localValue1.cloneDataSnapshot(localValue6),
      localValue8 = {
        ...(localValue7.memory || {}),
        ...localValue1.normalizeFriendData(localValue7).memory
      },
      localValue9 = localValue1.createDefaultMemory();
    for (const localValue10 of ["overview", "anniversaries", "longTerm", "cherished", "shortTermEntries", "longTermEntries", "cherishedEntries", "relationships", "lastSummaryMessageCount", "summaryCursor", "recallPresentation"]) {
      localValue8[localValue10] = localValue1.cloneDataSnapshot(localValue9[localValue10]);
    }
    localValue8.context.notes = "", localValue8.schedule.events = [];
    for (const localValue11 of Object.values(localValue8.autonomous || {})) {
      localValue11 && typeof localValue11 === "object" && (localValue11.lastRunAt = 0, localValue11.nextRunAt = 0);
    }
    Object.assign(localValue7, {
      memory: localValue8,
      messages: [],
      messagesLoaded: true,
      offlineMessages: [],
      offlineMeetingSessions: [],
      offlineMeetingActive: false,
      offlineMeetingStartedAt: 0,
      offlineCurrentSessionId: "",
      offlineInvitationContext: null,
      favoriteUserMessages: [],
      anonymousQa: {
        entries: []
      },
      linkedAccountChats: [],
      userRemarksByAccount: {},
      profilePanel: localValue1.createDefaultProfilePanel({}),
      latestThought: "",
      status: "online",
      awayActivity: null,
      customTimeAnchors: [],
      unreadCount: 0,
      lastMessagePreview: "",
      lastMessageTimestamp: 0,
      messageCount: 0,
      lastChatApiUsage: null,
      dismissedChatNotices: [],
      blockState: localValue1.normalizeChatBlockState({}),
      profileStatusRevision: "reset-" + Date.now() + "-" + Math.random().toString(36).slice(2)
    });
    if (localValue7.linkedAccountBot) localValue7.linkedAccountBot.lastRunAt = Date.now();
    localValue7.userPhoneAccess?.autoTrigger && (localValue7.userPhoneAccess.autoTrigger.lastRunAt = 0, localValue7.userPhoneAccess.autoTrigger.nextRunAt = 0);
    for (const localValue12 of ["pendingRegenerateContext", "pendingLovesInvite", "pendingLovesUnbindRequest"]) delete localValue7[localValue12];
    return localValue7;
  };
  function localValue13(localValue14) {
    const localValue15 = window.imChat,
      localValue16 = localValue15?.getActiveSingleCallContext?.(localValue1.getFriendById(localValue14));
    if (localValue16?.active) throw new Error("请先结束当前角色的通话，再清除所有内容");
    if (localValue15?.isOfflineFriendBusy?.(localValue14) || localValue15?.isFriendAuxiliaryBusy?.(localValue14) || localValue1.isFriendSummaryBusy?.(localValue14) || localValue15?.isChatImageGenerationRunning?.(localValue14)) throw new Error("当前角色正在生成或总结内容，请结束后再清除");
  }
  localValue1.clearFriendAllContent = async function (localValue17, localValue18 = {}) {
    const localValue19 = localValue3(localValue17);
    if (localValue2.has(localValue19) || localValue1.getFriendById(localValue19)?.type !== "char") return false;
    let localValue20,
      localValue21 = false,
      localValue22 = false;
    try {
      localValue13(localValue19), localValue2.add(localValue19), window.imChat?.clearFriendContentCaches?.(localValue19);
      const localValue23 = localValue1.saveState,
        localValue24 = localValue23?.friendTimers?.get(localValue19);
      if (localValue24) clearTimeout(localValue24.timer || localValue24);
      localValue23?.friendTimers?.delete(localValue19), localValue21 = !!localValue23?.friendDirtyIds?.has(localValue19), localValue20 = localValue23?.pendingFriendPatches?.get(localValue19), localValue23?.friendDirtyIds?.delete(localValue19), localValue23?.pendingFriendPatches?.delete(localValue19);
      let localValue25;
      await localValue1.runFriendPersistenceTask(localValue19, async () => {
        const localValue26 = localValue1.getFriendById(localValue19);
        if (!localValue26 || localValue26.type !== "char") throw new Error("角色已不存在");
        localValue13(localValue19), localValue25 = localValue1.buildClearedFriendContent(localValue26);
        try {
          if (!window.imStorage?.clearFriendContent || !(await window.imStorage.clearFriendContent(localValue25))) throw new Error("Reset unavailable");
        } catch (localValue27) {
          throw new Error("内容清除失败，原有数据已保留，请重试", {
            cause: localValue27
          });
        }
      }), localValue22 = true;
      const localValue28 = window.imData.friends.findIndex(localValue29 => String(localValue29.id) === localValue19);
      if (localValue28 >= 0) {
        const localValue30 = localValue1.buildClearedFriendContent(window.imData.friends[localValue28]);
        localValue30.profileStatusRevision = localValue25.profileStatusRevision, window.imData.friends[localValue28] = localValue30, localValue1.syncActiveFriendReference(localValue30), localValue1.syncSettingsFriendReference(localValue30);
        if (String(window.imData.currentActiveFriend?.id) === localValue19) localValue1.clearFriendRuntimeMessageContext(localValue30);else {
          if (window.imData.profilePanelUiStateByFriendId) delete window.imData.profilePanelUiStateByFriendId[localValue19];
        }
      }
      localValue1.saveState.lastError = null;
      try {
        await window.imVectorMemory?.purgeFriendIndex?.(localValue19);
      } catch (localValue31) {
        console.warn("[iMessage] Cleared memory index cleanup failed", localValue31);
      }
      return window.imVoiceMessageAudio?.clearConversationCache?.(localValue19), localValue1.updateChatsUnreadBadges?.(), window.dispatchEvent(new CustomEvent("u2:friend-content-cleared", {
        detail: {
          friendId: localValue19
        }
      })), true;
    } catch (localValue32) {
      if (localValue22) return console.warn("[iMessage] Cleared content cache refresh failed", localValue32), true;
      if (localValue1.saveState) localValue1.saveState.lastError = localValue32;
      if (localValue20) localValue1.saveState.pendingFriendPatches.set(localValue19, {
        ...localValue20,
        ...localValue1.saveState.pendingFriendPatches.get(localValue19)
      });
      if (localValue21) localValue1.scheduleFriendSave?.(localValue19, {
        silent: true
      });
      if (!localValue18.silent) window.showToast?.(localValue32.message || "内容清除失败");
      return false;
    } finally {
      localValue2.delete(localValue19);
    }
  };
  async function localValue33(localValue34) {
    const localValue35 = document.getElementById("chat-interface-" + localValue34);
    localValue35?.chatMentions?.destroy(), window.imChat?.disposeOnlineChatBottomFollower?.(localValue35?.querySelector(".ins-chat-messages")), localValue35?.remove();
    if (String(window.imData.currentSettingsFriend?.id) === localValue34) window.closeView?.(document.getElementById("chat-settings-sheet"));
    if (String(window.imData.currentActiveFriend?.id) === localValue34) {
      window.u2Tts?.stopPlayback?.();
      const localValue36 = document.getElementById("offline-chat-content");
      localValue36 && (localValue36.replaceChildren(), delete localValue36._offlineHistoryState);
      const localValue37 = document.getElementById("offline-chat-input");
      if (localValue37) localValue37.value = "";
      window.imChat?.closeGeneratedResultPreview?.(), window.closeView?.(document.getElementById("offline-chat-view")), await window.imChat?.openChatTab?.(localValue1.getFriendById(localValue34));
    }
    localValue1.requestChatsListRefresh?.();
  }
  (window.u2OnStorageReady || (localValue38 => document.addEventListener("DOMContentLoaded", localValue38)))(() => {
    const localValue39 = document.getElementById("clear-all-chat-content-btn");
    if (!localValue39) return;
    let localValue40 = null;
    localValue39.addEventListener("click", () => {
      const localValue41 = localValue1.getFriendById(window.imData.currentSettingsFriend);
      if (localValue41?.type !== "char" || localValue39.disabled) return;
      const localValue42 = String(localValue41.id),
        localValue43 = localValue41.nickname || localValue41.realName || "当前角色",
        localValue44 = {};
      localValue40 = localValue44, window.showCustomModal({
        title: "清除所有内容",
        isDestructive: true,
        confirmText: "继续",
        message: "将清除「" + localValue43 + "」的线上聊天、全部线下会话与剧情记录、总结、所有记忆、状态栏和收藏。人设、API、主题、世界书等配置会保留，其他角色和应用不受影响。",
        onCancel: () => {
          localValue40 = null;
        },
        onConfirm: () => setTimeout(() => {
          if (localValue40 !== localValue44 || String(window.imData.currentSettingsFriend?.id) !== localValue42) return;
          window.showCustomModal({
            title: "再次确认清除",
            isDestructive: true,
            confirmText: "清除所有内容",
            message: "确定清除「" + localValue43 + "」的全部线上、线下内容吗？此操作不可恢复。",
            onCancel: () => {
              localValue40 = null;
            },
            onConfirm: async () => {
              if (localValue40 !== localValue44) return;
              localValue40 = null, localValue39.disabled = true;
              const localValue45 = localValue39.textContent;
              localValue39.textContent = "正在清除…";
              try {
                if (!(await localValue1.clearFriendAllContent(localValue42, {
                  silent: true
                }))) {
                  window.showToast?.(localValue1.saveState?.lastError?.message || "内容清除失败，原有数据已保留");
                  return;
                }
                try {
                  await localValue33(localValue42);
                } catch (localValue46) {
                  console.warn("[iMessage] Cleared chat refresh failed", localValue46);
                }
                window.showToast?.("已清除「" + localValue43 + "」的全部内容，人设与配置已保留");
              } finally {
                localValue39.disabled = false, localValue39.textContent = localValue45;
              }
            }
          });
        }, 0)
      });
    });
  });
})();
