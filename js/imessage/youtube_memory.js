(() => {
  const localValue1 = window.imApp = window.imApp || {},
    localValue2 = (localValue3, localValue4 = 2000) => String(localValue3 ?? "").replace(/[<>]/g, localValue5 => localValue5 === "<" ? "‹" : "›").trim().slice(0, localValue4),
    localValue6 = localValue7 => localValue2(localValue7 && typeof localValue7 === "object" ? localValue7.text || localValue7.content || localValue7.message || localValue7.description || "" : localValue7),
    localValue8 = localValue9 => Array.isArray(localValue9) ? localValue9.filter(Boolean) : [],
    localValue10 = localValue11 => localValue1.getFriendById?.(localValue11) || (window.imData?.friends || []).find(localValue12 => String(localValue12.id) === String(localValue11));
  localValue1.getYoutubeMemorySnapshot = () => window.getYtSocialMemorySnapshot?.() || window.getAppState?.("youtube") || window.appState?.youtube || {}, localValue1.getYoutubeMemoryMountCandidates = localValue13 => {
    if (localValue13?.type !== "char") return [];
    return localValue8(localValue1.getYoutubeMemorySnapshot().subscriptions).filter(localValue14 => !localValue14.isBusiness && !localValue14.isUserOwnedCommunity && localValue14.imCharId != null && String(localValue14.imCharId) === String(localValue13.id));
  }, localValue1.getMountedYoutubeChannel = localValue15 => {
    const localValue16 = localValue1.normalizeYoutubeMemoryMount(localValue15?.memory?.youtubeMount),
      localValue17 = localValue1.getYoutubeMemoryMountCandidates(localValue15);
    return localValue17.find(localValue18 => String(localValue18.id) === localValue16.channelId) || (!localValue16.channelId ? localValue17[0] : null) || null;
  };
  function localValue19(localValue20, localValue21) {
    if (typeof localValue20 === "string") return localValue21 + "（频道内容）：" + localValue2(localValue20, 200);
    const localValue22 = [localValue20?.senderType, localValue20?.type, localValue20?.role].filter(Boolean).join(" ").toLowerCase(),
      localValue23 = localValue2(localValue20?.name || localValue20?.speaker || localValue20?.speakerName || "", 80),
      localValue24 = localValue22.includes("narrative") || localValue22.includes("narration") ? "场景记录" : localValue22.includes("guest") || localValue22.includes("connection") ? (localValue23 || (localValue20?.senderType === "user" ? "User" : "嘉宾")) + "（嘉宾）" : localValue22.includes("fan") || localValue22.includes("audience") || localValue22.includes("comment") ? (localValue23 || "观众") + "（观众）" : localValue20?.senderType === "user" || localValue20?.type === "user" || localValue20?.role === "user" ? "User" : localValue23 ? localValue23 + "（直播发言者）" : localValue21 + "（频道内容）";
    return localValue6(localValue20) ? localValue24 + "：" + localValue2(localValue6(localValue20), 200) : "";
  }
  function localValue25(localValue26, localValue27, localValue28) {
    const localValue29 = localValue26.isLiveReplay || localValue26.sourceLiveId || String(localValue26.time || "").trim() === "刚刚直播结束",
      localValue30 = localValue28 ? "正在直播" : localValue29 ? "直播回放" : "普通往期视频",
      localValue31 = localValue8(localValue26.liveTranscript).length ? localValue26.liveTranscript : localValue8(localValue26.history).length ? localValue26.history : localValue26.initialBubbles,
      localValue32 = localValue8(localValue31).slice(-8).map(localValue33 => localValue19(localValue33, localValue27)).filter(Boolean),
      localValue34 = localValue8(localValue26.comments).slice(-3).map(localValue35 => localValue2(localValue35.name || "观众", 80) + "（观众评论）：" + localValue2(localValue6(localValue35), 160)).filter(Boolean);
    return "类型：" + localValue30 + "；频道所有者：" + localValue27 + "\n标题：" + (localValue2(localValue26.title, 200) || "未命名") + "\n简介：" + localValue2(localValue26.desc || localValue26.description, 400) + "\n公开内容：\n" + (localValue32.join("\n") || "暂无发言记录") + "\n代表评论：\n" + (localValue34.join("\n") || "暂无");
  }
  localValue1.buildYoutubePublicMemoryContext = localValue36 => {
    if (localValue36?.type !== "char") return "";
    const localValue37 = localValue1.normalizeYoutubeMemoryMount(localValue36.memory?.youtubeMount);
    if (!localValue37.enabled) return "";
    const localValue38 = localValue1.getMountedYoutubeChannel(localValue36);
    if (!localValue38) return "";
    const localValue39 = localValue1.getYoutubeMemorySnapshot(),
      localValue40 = localValue39.channelState || {},
      localValue41 = localValue38.generatedContent || {},
      localValue42 = [],
      localValue43 = (localValue44, localValue45, localValue46, localValue47 = false) => {
        const localValue48 = localValue8(localValue45).slice(0, localValue47 ? 1 : localValue37.limit);
        if (localValue48.length) localValue42.push("<" + localValue44 + ">\n" + localValue48.map(localValue49 => localValue25(localValue49, localValue46, localValue47)).join("\n\n") + "\n</" + localValue44 + ">");
      };
    localValue43("youtube_user_current_live", localValue40.activeUserLive ? [localValue40.activeUserLive] : [], "User", true), localValue43("youtube_user_past_videos", localValue40.pastVideos, "User"), localValue43("youtube_current_char_own_live", localValue38.isLive && localValue41.currentLive ? [localValue41.currentLive] : [], "你（当前 Char）", true), localValue43("youtube_current_char_own_past_videos", localValue41.pastVideos, "你（当前 Char）");
    if (!localValue42.length) return "";
    return "<mounted_youtube_public_context>\nThese are recorded public YouTube activities, not new messages in this conversation. User owns the User channel; you, the current Char, own the Char channel. Preserve each speaker's attribution; guest and audience speech is not the host's speech. Distinguish active live streams, live replays, and ordinary videos. Only recall recorded content; do not claim to have watched an unrecorded live stream.\n" + localValue42.join("\n") + "\n</mounted_youtube_public_context>";
  }, localValue1.buildYoutubeMemoryContext = (localValue50, localValue51 = {}) => {
    if (localValue50?.type !== "char") return "";
    const localValue52 = localValue1.normalizeYoutubeMemoryMount(localValue50.memory?.youtubeMount);
    if (!localValue52.enabled) return "";
    const localValue53 = localValue1.getMountedYoutubeChannel(localValue50);
    if (!localValue53) return "";
    const localValue54 = localValue8(localValue53.dmHistory).filter(localValue55 => ["user", "char"].includes(localValue55.type) && !localValue55.isGenerating && localValue6(localValue55)).slice(-localValue52.limit).map(localValue56 => {
        const localValue57 = localValue51.includeTime !== false && localValue56.timestamp ? "[" + localValue2(localValue56.timestamp, 80) + "] " : "";
        return "" + localValue57 + (localValue56.type === "user" ? "User" : "你（当前 Char）") + "：" + localValue6(localValue56);
      }),
      localValue58 = localValue54.length ? "<youtube_private_direct_messages>\nPrior private YouTube messages between User and the same Char. Do not treat these as new iMessage messages or imply anyone else saw them.\n" + localValue54.join("\n") + "\n</youtube_private_direct_messages>" : "";
    return [localValue58, localValue1.buildYoutubePublicMemoryContext(localValue50)].filter(Boolean).join("\n");
  }, localValue1.buildImessageContextForYoutube = async localValue59 => {
    if (localValue59?.isBusiness || !localValue59?.imCharId) return "";
    let localValue60 = localValue10(localValue59.imCharId);
    if (localValue60?.type !== "char") return "";
    let localValue61 = localValue1.normalizeYoutubeMemoryMount(localValue60.memory?.youtubeMount);
    if (!localValue61.enabled || String(localValue1.getMountedYoutubeChannel(localValue60)?.id) !== String(localValue59.id)) return "";
    if (localValue1.ensureFriendMessagesLoaded) await localValue1.ensureFriendMessagesLoaded(localValue60);
    localValue60 = localValue10(localValue59.imCharId);
    if (localValue60?.type !== "char") return "";
    localValue61 = localValue1.normalizeYoutubeMemoryMount(localValue60.memory?.youtubeMount);
    if (!localValue61.enabled || String(localValue1.getMountedYoutubeChannel(localValue60)?.id) !== String(localValue59.id)) return "";
    const localValue62 = localValue8(localValue60.messages).filter(localValue63 => ["user", "assistant"].includes(localValue63.role) || localValue63.type === "system_notice" && localValue63.noticeKind === "message_recalled").slice(-localValue61.imessageLimit).map(localValue64 => {
        const localValue65 = localValue1.formatMessageForApiContext(localValue64, localValue60);
        if (!localValue65 || typeof localValue65.content !== "string" || !localValue65.content.trim()) return "";
        return (localValue64.type === "system_notice" ? "系统事件" : localValue64.role === "user" ? "User" : "你（当前 Char）") + "：" + localValue2(localValue65.content);
      }).filter(Boolean),
      localValue66 = localValue62.length ? "<mounted_imessage_single_chat_context>\nPrior private iMessage single chat with the same Char and User. This is continuity only, not a new YouTube message. Do not attribute it to YouTube or imply other people saw it.\n" + localValue62.join("\n") + "\n</mounted_imessage_single_chat_context>" : "";
    return [localValue66, localValue1.buildYoutubePublicMemoryContext(localValue60)].filter(Boolean).join("\n");
  };
})();
