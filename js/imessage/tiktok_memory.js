(() => {
  const newValue0 = window.imApp,
    newValue1 = newValue2 => Array.isArray(newValue2) ? newValue2 : [],
    newValue3 = newValue4 => String(newValue4?.imCharId ?? "") || String(newValue4?.id ?? ""),
    newValue5 = newValue6 => newValue6?.type === "char" && !newValue6.isOfficial && newValue6.id != null,
    newValue7 = (newValue8, newValue9 = 2000) => String(newValue8 ?? "").replace(/[<>]/g, newValue10 => newValue10 === "<" ? "‹" : "›").trim().slice(0, newValue9);
  newValue0.getTikTokMemoryMountCandidates = newValue11 => newValue5(newValue11) ? newValue1(window.tkState?.chars).filter(newValue12 => newValue12?.id != null && newValue3(newValue12) === String(newValue11.id)) : [], newValue0.getMountedTikTokChar = newValue13 => {
    const {
        charId: newValue14
      } = newValue0.normalizeTikTokMemoryMount(newValue13?.memory?.tiktokMount),
      newValue15 = newValue0.getTikTokMemoryMountCandidates(newValue13);
    if (newValue14) return newValue15.find(newValue16 => String(newValue16.id) === newValue14) || null;
    return newValue15.length === 1 ? newValue15[0] : null;
  }, newValue0.rememberRemovedTikTokAccounts = async newValue17 => {
    try {
      await newValue0.ensureDataReady?.();
      for (const newValue18 of newValue17) {
        const newValue19 = newValue0.getFriendById(newValue3(newValue18));
        if (!newValue5(newValue19) || newValue0.normalizeTikTokMemoryMount(newValue19.memory?.tiktokMount).charId || newValue0.getTikTokMemoryMountCandidates(newValue19).length > 0) continue;
        await newValue0.commitScopedFriendChange(newValue19, newValue20 => {
          const newValue21 = newValue0.normalizeTikTokMemoryMount(newValue20.memory?.tiktokMount);
          if (newValue21.charId || newValue0.getTikTokMemoryMountCandidates(newValue20).length > 0) return;
          newValue20.memory = newValue20.memory || newValue0.createDefaultMemory(), newValue20.memory.tiktokMount = {
            ...newValue21,
            charId: String(newValue18.id)
          };
        }, {
          silent: true,
          syncSettings: true,
          metaOnly: true
        });
      }
    } catch (newValue22) {
      console.warn("[TikTok memory] Could not save removed account association", newValue22);
    }
  }, newValue0.buildTikTokMemoryContext = async (newValue23, {
    includeTime = true
  } = {}) => {
    if (!newValue5(newValue23) || !newValue0.normalizeTikTokMemoryMount(newValue23.memory?.tiktokMount).enabled) return "";
    try {
      await window.globalDataReadyPromise;
      const newValue24 = newValue0.getFriendById(newValue23.id);
      if (!newValue5(newValue24)) return "";
      const newValue25 = newValue0.normalizeTikTokMemoryMount(newValue24.memory?.tiktokMount),
        newValue26 = newValue25.enabled && newValue0.getMountedTikTokChar(newValue24);
      if (!newValue26) return "";
      const newValue27 = newValue1(window.tkState?.dms).find(newValue28 => newValue28 && String(newValue28.charId) === String(newValue26.id)),
        newValue29 = newValue1(newValue27?.messages).filter(newValue30 => ["user", "char"].includes(newValue30?.sender) && (newValue7(newValue30.text) || newValue30.sharedVideoId != null)).slice(-newValue25.limit).map(newValue31 => {
          let newValue32 = newValue7(newValue31.text);
          if (newValue31.sharedVideoId != null) {
            const newValue33 = window.findVideoGlobal?.(newValue31.sharedVideoId)?.video,
              newValue34 = [newValue7(newValue33?.desc, 400), newValue7(newValue33?.sceneText, 400)].filter(Boolean).join(" / ");
            newValue32 = [newValue32 || "[分享了视频]", newValue34].filter(Boolean).join(" ");
          }
          const newValue35 = includeTime ? newValue7(newValue31.timestamp, 80) : "";
          return "" + (newValue35 ? "[" + newValue35 + "] " : "") + (newValue31.sender === "user" ? "User" : "你（当前 Char）") + "：" + newValue32;
        });
      return newValue29.length ? "<tiktok_private_direct_messages>\nPast private TikTok messages between User and this Char. Use them for continuity only. Keep their TikTok origin and do not imply anyone else saw them.\n" + newValue29.join("\n") + "\n</tiktok_private_direct_messages>" : "";
    } catch (newValue36) {
      return console.warn("[TikTok memory] Could not read TikTok messages", newValue36), "";
    }
  }, newValue0.buildImessageContextForTikTok = async newValue37 => {
    if (newValue37?.id == null) return "";
    const newValue38 = newValue3(newValue37),
      newValue39 = () => {
        const newValue40 = newValue0.getFriendById(newValue38),
          newValue41 = newValue0.normalizeTikTokMemoryMount(newValue40?.memory?.tiktokMount);
        return newValue5(newValue40) && newValue41.enabled && newValue0.getMountedTikTokChar(newValue40) === newValue37 ? newValue40 : null;
      };
    try {
      await newValue0.ensureDataReady?.();
      const newValue42 = newValue39();
      if (!newValue42) return "";
      await newValue0.ensureFriendRecentMessagesLoaded(newValue42, {
        limit: 90
      });
      const newValue43 = newValue39();
      if (!newValue43) return "";
      const {
          imessageLimit: newValue44
        } = newValue0.normalizeTikTokMemoryMount(newValue43.memory?.tiktokMount),
        newValue45 = newValue0.normalizeFriendData(newValue43),
        newValue46 = [],
        newValue47 = newValue1(newValue43.messages);
      for (let newValue48 = newValue47.length - 1; newValue48 >= 0 && newValue46.length < newValue44; newValue48--) {
        const newValue49 = newValue47[newValue48];
        if (!newValue49) continue;
        const newValue50 = newValue49.type === "system_notice" && newValue49.noticeKind === "message_recalled",
          newValue51 = ["user", "assistant"].includes(newValue49.role) && !["system_notice", "date"].includes(newValue49.type);
        if (!newValue50 && !newValue51) continue;
        const newValue52 = newValue0.formatMessageForApiContext(newValue49, newValue45, {
            friendIsNormalized: true,
            includeTime: newValue43.timeAware !== false
          }),
          newValue53 = typeof newValue52?.content === "string" ? newValue7(newValue52.content) : "";
        if (!newValue53) continue;
        const newValue54 = newValue52.role === "system" ? "系统事件" : newValue49.role === "user" ? "User" : "你（当前 Char）";
        newValue46.push(newValue54 + "：" + newValue53);
      }
      return newValue46.length ? "<mounted_imessage_single_chat_context>\nPast private iMessage single chat between User and this Char. Use it for continuity only. Keep its iMessage origin and do not imply anyone else saw it.\n" + newValue46.reverse().join("\n") + "\n</mounted_imessage_single_chat_context>" : "";
    } catch (newValue55) {
      return console.warn("[TikTok memory] Could not read iMessage messages", newValue55), "";
    }
  };
})();
