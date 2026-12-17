(window.u2OnStorageReady || (callback => document.addEventListener("DOMContentLoaded", callback)))(() => {
  const followingBar = document.getElementById("tk-following-bar"),
    addCharBtn = document.getElementById("tk-chat-add-btn"),
    editCharSheet = document.getElementById("tk-edit-char-sheet"),
    chatValue276 = document.getElementById("tk-chat-dms-container"),
    chatView = document.getElementById("tk-dm-chat-view"),
    chatValue277 = document.getElementById("tk-dm-back-btn"),
    chatValue278 = document.getElementById("tk-dm-chat-title"),
    chatValue279 = document.getElementById("tk-dm-messages-container"),
    chatInput = document.getElementById("tk-dm-chat-input"),
    chatSendBtn = document.getElementById("tk-dm-chat-send"),
    chatValue280 = document.getElementById("tk-dm-mic-btn"),
    chatValue281 = document.getElementById("tk-dm-reroll-btn"),
    chatValue282 = document.getElementById("tk-dm-plus-btn"),
    chatValue283 = document.getElementById("tk-dm-message-actions"),
    messagesContainer = document.getElementById("tk-dm-reply-draft"),
    chatValue284 = document.getElementById("tk-dm-reply-preview"),
    chatGenerateDmsBtn = document.getElementById("tk-chat-generate-dms-btn"),
    charAvatarImg = document.getElementById("tk-char-avatar-img"),
    tkSubProfileMsgBtn = document.getElementById("tk-sub-profile-msg-btn"),
    charAvatarIcon = document.querySelector("#tk-char-avatar-preview i"),
    charNameInput = document.getElementById("tk-char-name"),
    chatValue285 = document.getElementById("tk-char-handle"),
    charStatusInput = document.getElementById("tk-char-status"),
    charPersonaInput = document.getElementById("tk-char-persona"),
    charBioInput = document.getElementById("tk-char-bio"),
    charFollowingInput = document.getElementById("tk-char-following"),
    charFollowersInput = document.getElementById("tk-char-followers"),
    charLikesInput = document.getElementById("tk-char-likes"),
    saveCharBtn = document.getElementById("tk-save-char-btn"),
    deleteCharBtn = document.getElementById("tk-delete-char-btn");
  let editingCharId = null,
    currentChatCharId = null,
    chatValue286 = null,
    chatValue287 = null,
    chatValue288 = null,
    chatValue289 = null,
    chatValue290 = null,
    isChatGenerating = null,
    chatValue291 = 0;
  const chatValue292 = new WeakMap();
  let enabled = false;
  function _value(_value2, _value3) {
    const _value4 = window.tkCaptureDataGuard("dms");
    return setTimeout(() => {
      if (_value4()) _value2();
    }, _value3);
  }
  function tkDmEscapeHtml(value_2) {
    return String(value_2 ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[char]);
  }
  function tkDmResolveAvatar(char_2) {
    if (!char_2) return "";
    return window.tkResolveAvatar ? window.tkResolveAvatar(char_2.id, char_2.name || char_2.handle, char_2.avatar) : char_2.avatar || "";
  }
  function tkDmRelationshipLabel(char_3) {
    if (!char_3) return "";
    if (char_3.isFollowed && char_3.isFollower) return "mutual follow";
    if (char_3.isFollower && !char_3.isFollowed) return "Strange";
    return "";
  }
  function tkDmRenderActivitySummary() {
    const items = document.querySelectorAll("#tk-activity-list > .tk-activity-item");
    if (!items || items.length < 3) return;
    const activity_2 = {
      newFollowers: "No new followers yet",
      likesSaves: "Interactions",
      commentsMentions: "Interactions",
      ...(tkState.activity && typeof tkState.activity === "object" ? tkState.activity : {})
    };
    [activity_2.newFollowers, activity_2.likesSaves, activity_2.commentsMentions].forEach((text_2, index) => {
      const desc_2 = items[index]?.querySelector(".tk-activity-desc");
      if (desc_2) desc_2.textContent = text_2 || "Interactions";
    });
  }
  function tkDmProfileIntroHtml(char_4) {
    const tkDmResolveAvatar_15 = tkDmResolveAvatar(char_4),
      chatValue293 = tkDmResolveAvatar_15 ? "<img referrerpolicy=\"no-referrer\" src=\"" + tkDmEscapeHtml(tkDmResolveAvatar_15) + "\" alt=\"\">" : "<i class=\"fas fa-user\"></i>";
    return "\n            <div class=\"tk-dm-profile-intro\">\n                <div class=\"tk-dm-profile-avatar\">" + chatValue293 + "</div>\n                <div class=\"tk-dm-profile-name\">" + tkDmEscapeHtml(char_4?.name || char_4?.handle || "User") + "</div>\n                <div class=\"tk-dm-profile-meta\">@" + tkDmEscapeHtml(char_4?.handle || char_4?.id || "user") + " · " + tkDmEscapeHtml([tkDmRelationshipLabel(char_4), char_4?.status || "TikTok"].filter(Boolean).join(" · ")) + "</div>\n                <button type=\"button\" class=\"tk-dm-profile-home-btn\" id=\"tk-dm-profile-home-btn\">Follow</button>\n            </div>\n        ";
  }
  function tkDmResolveApiEndpoint() {
    return window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint);
  }
  function tkDmSlug(value_3, fallback = "tiktok_user") {
    const slug = String(value_3 || fallback).trim().toLowerCase().replace(/^@/, "").replace(/[^a-z0-9_\u4e00-\u9fa5]+/gi, "_").replace(/^_+|_+$/g, "");
    return slug || fallback;
  }
  function tkDmNormalizeGeneratedMessages(rawMessages) {
    if (!Array.isArray(rawMessages)) return [];
    return rawMessages.map(item => {
      if (typeof item === "string") return {
        text: item,
        translationZh: ""
      };
      if (item && typeof item === "object") return {
        text: item.content || item.text || item.message || "",
        translationZh: item.translationZh || item.translation || item.zhTranslation || ""
      };
      return {
        text: "",
        translationZh: ""
      };
    }).map(message_2 => ({
      text: String(message_2.text || "").trim(),
      translationZh: String(message_2.translationZh || "").trim()
    })).filter(value_21 => value_21.text).slice(0, 10);
  }
  function tkDmSetGenerateButtonLoading(isLoading) {
    return isLoading?.unread === true && isLoading.messages?.length > 0;
  }
  const chatValue294 = document.getElementById("tk-dm-nav-unread");
  window.tkSyncDmUnreadIndicator = function () {
    chatValue294 && (chatValue294.hidden = !tkState.dms.some(chatValue295 => tkDmSetGenerateButtonLoading(chatValue295) && window.tkGetChar(chatValue295.charId)));
  }, window.tkSyncDmUnreadIndicator();
  function chatValue296(chatValue297) {
    return currentChatCharId != null && String(currentChatCharId) === String(chatValue297) && document.visibilityState !== "hidden" && chatView?.classList.contains("active") && document.getElementById("tiktok-view")?.classList.contains("active") && !document.getElementById("tk-video-detail-sheet")?.classList.contains("active");
  }
  function chatValue298() {
    const chatValue299 = chatValue300();
    if (!tkDmSetGenerateButtonLoading(chatValue299) || !chatValue296(chatValue299.charId)) return;
    chatValue299.unread = false, window.tkPersistState?.({
      dirtyTabs: ["tk-chat-tab"]
    }), window.tkRenderChat?.();
  }
  document.addEventListener("visibilitychange", chatValue298), document.getElementById("tk-video-detail-sheet")?.addEventListener("u2:view-closing", () => {
    Promise.resolve().then(chatValue298);
  });
  let chatValue301 = 0;
  window.tkAppendCommentDms = function (chatValue302) {
    const chatValue303 = [],
      chatValue304 = new Set(),
      chatValue305 = new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit"
      });
    for (const chatValue306 of chatValue302) {
      const chatValue307 = tkDmNormalizeGeneratedMessages(chatValue306.messages).slice(0, 5),
        chatValue308 = String(chatValue306.authorName || "").trim(),
        chatValue309 = String(chatValue306.authorId || "").trim(),
        chatValue310 = chatValue308.toLowerCase();
      if (chatValue307.length < 2 || !chatValue308 || chatValue304.has(chatValue310) || chatValue304.has("id:" + chatValue309)) continue;
      const chatValue311 = chatValue309 && window.tkGetChar(chatValue309),
        chatValue312 = chatValue311?.id || (/^[\w-]+$/.test(chatValue309) ? chatValue309 : "tk_dm_comment_" + Date.now() + "_" + ++chatValue301);
      !chatValue311 && tkState.chars.push({
        id: chatValue312,
        name: chatValue308,
        handle: tkDmSlug(chatValue306.handle || chatValue308, String(chatValue312)),
        avatar: chatValue306.authorAvatar || window.tkResolveAvatar?.(chatValue312, chatValue308, "") || "",
        persona: chatValue306.persona || "",
        isFollower: false,
        isFollowed: false
      });
      const chatValue313 = chatValue300(chatValue312) || {
        charId: chatValue312,
        messages: []
      };
      if (!Array.isArray(chatValue313.messages)) chatValue313.messages = [];
      chatValue313.messages.push(...chatValue307.map(chatValue314 => ({
        ...chatValue314,
        sender: "char",
        source: "incoming",
        timestamp: chatValue305
      }))), chatValue313.unread = !chatValue296(chatValue312), chatValue303.push(chatValue313), chatValue304.add(chatValue310);
      if (chatValue309) chatValue304.add("id:" + chatValue309);
      if (chatValue303.length === 3) break;
    }
    if (chatValue303.length) {
      tkState.dms = [...chatValue303, ...tkState.dms.filter(chatValue315 => !chatValue303.includes(chatValue315))];
      if (chatValue303.some(chatValue316 => String(chatValue316.charId) === String(currentChatCharId))) chatValue317();else window.tkRenderChat?.();
    }
    return chatValue303.length;
  };
  function chatValue318(chatValue319) {
    if (!chatGenerateDmsBtn) return;
    chatGenerateDmsBtn.style.opacity = chatValue319 ? "0.45" : "1", chatGenerateDmsBtn.style.pointerEvents = chatValue319 ? "none" : "auto", chatGenerateDmsBtn.title = chatValue319 ? "Generating messages" : "Generate incoming DMs";
  }
  window.tkGenerateIncomingDms = async function () {
    if (enabled) return;
    if (!window.apiConfig || !window.apiConfig.endpoint || !window.apiConfig.apiKey) {
      if (window.showToast) window.showToast("请先在系统设置中配置 API");
      return;
    }
    enabled = true, chatValue318(true);
    if (window.showToast) window.showToast("Generating TikTok DMs...");
    const chatValue320 = [tkState.profile?.persona ? "TikTok profile persona: " + tkState.profile.persona : "", tkState.profile?.bio ? "TikTok profile bio: " + tkState.profile.bio : "", window.userState?.persona ? "User base persona: " + window.userState.persona : "", tkState.profile?.name ? "TikTok display name: " + tkState.profile.name : "", tkState.profile?.handle ? "TikTok handle: @" + tkState.profile.handle : ""].filter(Boolean),
      chatValue321 = chatValue320.join("\n") || "No explicit TikTok persona. Infer a normal but specific TikTok creator/user.",
      chatValue322 = ["TikTok incoming direct messages", tkState.profile?.name || "", tkState.profile?.handle || "", tkState.profile?.persona || "", tkState.profile?.bio || "", window.userState?.persona || ""].filter(Boolean).join("\n"),
      chatValue323 = window.tkBuildWorldBookContext ? window.tkBuildWorldBookContext(chatValue322) : "",
      content_2 = "\nGenerate incoming TikTok direct messages for the current user's TikTok account. This must perfectly simulate the highly realistic, chaotic, and unfiltered environment of real TikTok DMs.\n\nUser TikTok persona:\n" + chatValue321 + "\n\nMounted and built-in world book context:\n" + (chatValue323 || "No extra world book context.") + "\n\nHard requirements:\n1. Return one strict JSON object only. No markdown, no prose, no comments, no trailing commas.\n2. The JSON shape must be {\"users\":[...]}.\n3. Generate 2-5 different senders. To reflect real TikTok DMs, mix normal users (strangers, peers, followers) with UNWANTED users (crypto/forex scammers, fake sugar daddies/mommies, fake agency collabs, bots, weird creeps, or harassment messages).\n4. Every sender must include \"name\", \"handle\", \"avatarDesc\", \"persona\", \"status\", and \"messages\". \"persona\" must explicitly describe their motive (e.g. \"Crypto scammer trying to sell a course\" or \"Creepy stranger asking for feet pics\").\n5. \"messages\" must contain 5-10 message objects from that sender to the user. Each object is one short chat bubble.\n6. The messages must feel EXTREMELY REAL to TikTok. Scammers should use their typical aggressive/scripted tactics, creeps should be inappropriately forward, bots should sound like spam, and normal users should be casual.\n7. Do not use emoji. Do not write as the user. Do not include offer cards or non-text message types. 禁止扮演user的身份发抖音和评论，你只能是除了user以外的人。\n8. The app is international. The message text can be any language that fits the sender persona. If \"text\" is not Chinese, \"translationZh\" must contain a natural Chinese translation. If \"text\" is Chinese, \"translationZh\" must be an empty string.\n\nJSON example:\n{\n  \"users\": [\n    {\n      \"name\": \"sender name\",\n      \"handle\": \"sender_handle\",\n      \"avatarDesc\": \"short avatar seed\",\n      \"persona\": \"why this sender would DM the user\",\n      \"status\": \"short TikTok status\",\n      \"messages\": [\n        { \"text\": \"message 1\", \"translationZh\": \"\" },\n        { \"text\": \"foreign-language message\", \"translationZh\": \"这条外语消息的中文翻译\" },\n        { \"text\": \"message 3\", \"translationZh\": \"\" },\n        { \"text\": \"message 4\", \"translationZh\": \"\" },\n        { \"text\": \"message 5\", \"translationZh\": \"\" }\n      ]\n    }\n  ]\n}\n";
    try {
      const value_27 = await window.tkFetch("dms", tkDmResolveApiEndpoint(), {
        u2ApiTrace: {
          service: "text",
          source: "TikTok › 私信",
          purpose: "生成收到的私信"
        },
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + window.apiConfig.apiKey
        },
        body: JSON.stringify({
          model: window.apiConfig.model || "gpt-3.5-turbo",
          messages: [{
            role: "system",
            content: "Return strict valid JSON only. Use double-quoted keys and strings. Do not use markdown, comments, prose, or trailing commas."
          }, {
            role: "user",
            content: content_2
          }],
          temperature: parseFloat(window.apiConfig.temperature) || 0.9
        })
      });
      if (!value_27.ok) throw window.u2Api?.createHttpError?.(value_27, await window.u2Api?.readApiError?.(value_27)) || Object.assign(new Error("HTTP " + value_27.status), {
        status: value_27.status
      });
      const chatValue324 = await value_27.json(),
        chatValue325 = window.tkParseAiJson ? window.tkParseAiJson(chatValue324.choices?.[0]?.message?.content || "") : JSON.parse(chatValue324.choices?.[0]?.message?.content || "{}"),
        generatedUsers = Array.isArray(chatValue325.users) ? chatValue325.users.slice(0, 5) : [],
        created = [];
      generatedUsers.forEach((user, value_32) => {
        const messages_2 = tkDmNormalizeGeneratedMessages(user.messages);
        if (messages_2.length < 5) return;
        const name_2 = String(user.name || "TikTok DM " + (value_32 + 1)).trim(),
          handle_2 = tkDmSlug(user.handle || name_2, "dm_" + (value_32 + 1)),
          charId_2 = "tk_dm_" + Date.now() + "_" + value_32 + "_" + Math.floor(Math.random() * 10000),
          avatar_3 = user.authorAvatar || user.avatar || (window.tkResolveAvatar ? window.tkResolveAvatar(charId_2, name_2, "") : "https://picsum.photos/seed/" + encodeURIComponent(user.avatarDesc || handle_2 || name_2) + "/150/150");
        window.tkSaveChar && window.tkSaveChar({
          id: charId_2,
          name: name_2,
          handle: handle_2,
          avatar: avatar_3,
          status: user.status || "Just Sent You a DM",
          persona: user.persona || "TikTok 私信联系人：" + name_2,
          isFollower: true,
          isFollowed: false
        });
        const timestamp_2 = new Date().toLocaleTimeString("zh-CN", {
          hour: "2-digit",
          minute: "2-digit"
        });
        tkState.dms.unshift({
          charId: charId_2,
          unread: true,
          messages: messages_2.map(message_3 => ({
            sender: "char",
            source: "incoming",
            text: message_3.text,
            translationZh: message_3.translationZh,
            timestamp: timestamp_2
          }))
        }), created.push(charId_2);
      });
      if (!created.length) throw new Error("No valid DM threads in API response");
      if (window.tkPersistState) window.tkPersistState();
      if (window.tkRenderChat) window.tkRenderChat();
      if (window.showToast) window.showToast("Received " + created.length + " DMs");
    } catch (error_2) {
      if (error_2?.name === "AbortError") return;
      console.error("TikTok incoming DM generation failed:", error_2);
      if (!window.u2Api?.isRequestError?.(error_2) || !window.u2Api.reportError(error_2, {
        operation: "TikTok 私信生成"
      })) {
        if (window.showToast) window.showToast("无法生成 TikTok 私信，请检查 API 或返回格式");
      }
    } finally {
      enabled = false, chatValue318(false);
    }
  }, window.tkRenderChat = function () {
    window.tkSyncDmUnreadIndicator();
    if (!followingBar) return;
    if (currentChatCharId != null) chatValue326();
    tkDmRenderActivitySummary(), followingBar.innerHTML = "";
    const selfAvatarUrl = window.tkResolveAvatar ? window.tkResolveAvatar("profile", tkState.profile.name || tkState.profile.handle || "User", tkState.profile.avatar) : tkState.profile.avatar,
      chatValue327 = selfAvatarUrl ? "<img referrerpolicy=\"no-referrer\" src=\"" + tkDmEscapeHtml(selfAvatarUrl) + "\">" : "<i class=\"fas fa-user\"></i>",
      element = document.createElement("div");
    element.className = "tk-follow-item", element.innerHTML = "\n            <div class=\"tk-follow-avatar\">\n                " + chatValue327 + "\n                <div class=\"tk-follow-plus\"><i class=\"fas fa-plus\"></i></div>\n            </div>\n            " + (tkState.profile.status ? "<div class=\"tk-follow-bubble\">" + tkState.profile.status + "</div>" : "") + "\n            <div class=\"tk-follow-name\">My Status</div>\n        ", element.addEventListener("click", () => {
      window.tkRenderProfile && document.querySelector(".tk-bottom-nav .tk-nav-item[data-target=\"tk-profile-tab\"]").click();
    }), followingBar.appendChild(element);
    const followedChars = tkState.chars.filter(c_2 => c_2.isFollowed);
    followedChars.forEach(char_5 => {
      const tkDmResolveAvatar_46 = tkDmResolveAvatar(char_5),
        chatValue328 = tkDmResolveAvatar_46 ? "<img referrerpolicy=\"no-referrer\" src=\"" + tkDmResolveAvatar_46 + "\">" : "<i class=\"fas fa-user\"></i>",
        element_48 = document.createElement("div");
      element_48.className = "tk-follow-item", element_48.innerHTML = "\n                <div class=\"tk-follow-avatar\">\n                    " + chatValue328 + "\n                </div>\n                " + (char_5.status ? "<div class=\"tk-follow-bubble\">" + char_5.status + "</div>" : "") + "\n                <div class=\"tk-follow-name\">" + (char_5.name || char_5.handle) + "</div>\n            ", element_48.addEventListener("click", () => {
        window.tkOpenSubProfile && window.tkOpenSubProfile(char_5.id);
      }), followingBar.appendChild(element_48);
    }), chatValue276 && (chatValue276.innerHTML = "", tkState.dms.forEach(dm_2 => {
      const char_6 = window.tkGetChar(dm_2.charId);
      if (!char_6) return;
      const relationLabel = tkDmRelationshipLabel(char_6),
        chatValue329 = dm_2.messages.length > 0 ? dm_2.messages[dm_2.messages.length - 1].text : relationLabel || "start chatting",
        tkDmResolveAvatar_53 = tkDmResolveAvatar(char_6),
        chatValue330 = tkDmResolveAvatar_53 ? "<img referrerpolicy=\"no-referrer\" src=\"" + tkDmResolveAvatar_53 + "\">" : "<i class=\"fas fa-user\"></i>",
        dmItem = document.createElement("div");
      dmItem.className = "tk-activity-item", dmItem.innerHTML = "\n                    <div class=\"tk-activity-icon\" style=\"background: #f0f0f0; color: #999;\">\n                        " + chatValue330 + "\n                    </div>\n                    <div class=\"tk-activity-text\">\n                        <div class=\"tk-activity-title\">" + (char_6.name || char_6.handle) + "</div>\n                        <div class=\"tk-activity-desc\" style=\"display:flex; align-items:center; gap:6px;\">\n                            " + chatValue329 + "\n                        </div>\n                    </div>\n                    " + (tkDmSetGenerateButtonLoading(dm_2) ? "<span class=\"tk-dm-unread-dot tk-dm-thread-unread\" role=\"img\" aria-label=\"未读私信\"></span>" : "") + "\n                    <i class=\"fas fa-camera arrow\" style=\"font-size: 20px;\"></i>\n                ", dmItem.addEventListener("click", () => {
        window.tkOpenChatView(char_6.id);
      }), chatValue276.appendChild(dmItem);
    }), tkState.dms.length === 0 && (chatValue276.innerHTML = "<div style=\"padding: 20px; text-align: center; color: #999; font-size: 13px;\">No message history yet</div>")), document.getElementById("tk-chat-tab").dataset.tkRendered = "true";
  };
  const importSheet = document.getElementById("tk-import-char-sheet"),
    importList = document.getElementById("tk-import-list"),
    closeImportBtn = document.getElementById("tk-close-import-btn");
  addCharBtn && addCharBtn.addEventListener("click", () => {
    window.tkOpenImportSheet();
  });
  chatGenerateDmsBtn && chatGenerateDmsBtn.addEventListener("click", event => {
    event.stopPropagation();
    if (window.tkGenerateIncomingDms) window.tkGenerateIncomingDms();
  });
  closeImportBtn && closeImportBtn.addEventListener("click", () => {
    window.closeView(importSheet);
  });
  window.tkOpenImportSheet = function () {
    if (!importList) return;
    importList.innerHTML = "";
    const createNewBtn = document.createElement("div");
    createNewBtn.className = "tk-import-item", createNewBtn.innerHTML = "\n            <div class=\"tk-avatar-small\" style=\"background: #333; color: white;\"><i class=\"fas fa-plus\"></i></div>\n            <div style=\"flex: 1; font-weight: 600; color: #111;\">Create character</div>\n        ", createNewBtn.addEventListener("click", () => {
      window.closeView(importSheet), openEditChar();
    }), importList.appendChild(createNewBtn);
    let imFriends = window.getImFriends ? window.getImFriends() : [];
    imFriends = imFriends.filter(f => !f.isOfficial && f.type !== "official");
    if (imFriends.length > 0) {
      const separator = document.createElement("div");
      separator.style.fontSize = "13px", separator.style.color = "#888", separator.style.marginTop = "10px", separator.style.marginBottom = "5px", separator.textContent = "Import from messages:", importList.appendChild(separator), imFriends.forEach(friend => {
        const alreadyExists = tkState.chars.some(c_3 => String(c_3.id) === String(friend.id) || String(c_3.imCharId || "") === String(friend.id)),
          item_2 = document.createElement("div");
        item_2.className = "tk-import-item", item_2.style.opacity = alreadyExists ? "0.5" : "1";
        const chatValue331 = friend.avatarUrl ? "<img referrerpolicy=\"no-referrer\" src=\"" + friend.avatarUrl + "\" style=\"width:100%; height:100%; border-radius:50%; object-fit:cover;\">" : "<i class=\"fas fa-user\"></i>";
        item_2.innerHTML = "\n                    <div class=\"tk-avatar-small\">" + chatValue331 + "</div>\n                    <div style=\"flex: 1;\">\n                        <div style=\"font-weight: 600; color: #111; font-size: 15px;\">" + (friend.nickname || friend.realName) + "</div>\n                        <div style=\"color: #888; font-size: 12px; margin-top: 2px;\">" + (friend.signature || "") + "</div>\n                    </div>\n                    " + (alreadyExists ? "<div style=\"font-size:12px; color:#999;\">Added</div>" : "<i class=\"fas fa-download\" style=\"color:#111;\"></i>") + "\n                ", item_2.addEventListener("click", () => {
          if (alreadyExists) {
            const existingChar = tkState.chars.find(c => String(c.id) === String(friend.id) || String(c.imCharId || "") === String(friend.id));
            if (existingChar) {
              existingChar.imCharId = existingChar.imCharId || friend.id, existingChar.isFollowed = true, existingChar.isFollower = true;
              if (window.tkPersistState) window.tkPersistState();
              window.showToast("TikTok 账号已同步");
            }
            window.closeView(importSheet);
            return;
          }
          const charData = {
            id: friend.id,
            name: friend.nickname || friend.realName,
            handle: (friend.realName || friend.nickname || "user").toLowerCase().replace(/\s+/g, "") + "_" + Math.floor(Math.random() * 100),
            avatar: friend.avatarUrl,
            status: friend.signature || "Just arrived TikTok",
            persona: friend.persona || "",
            isFollowed: true,
            isFollower: true,
            imCharId: friend.id
          };
          window.tkSaveChar(charData), window.tkRenderChat(), window.closeView(importSheet), window.showToast("Import successful");
        }), importList.appendChild(item_2);
      });
    }
    window.openView(importSheet);
  }, window.tkOpenEditChar = function (charId_3 = null) {
    editingCharId = charId_3;
    const title_2 = document.getElementById("tk-char-sheet-title");
    if (charId_3) {
      if (title_2) title_2.textContent = "EDIT CHARACTER";
      const char_7 = window.tkGetChar(charId_3);
      if (char_7) {
        if (charNameInput) charNameInput.value = char_7.name || "";
        if (chatValue285) chatValue285.value = char_7.handle || char_7.id || "";
        if (charStatusInput) charStatusInput.value = char_7.status || "";
        if (charPersonaInput) charPersonaInput.value = char_7.persona || "";
        if (charBioInput) charBioInput.value = char_7.bio || "";
        if (charFollowingInput) charFollowingInput.value = char_7.following || 0;
        if (charFollowersInput) charFollowersInput.value = char_7.followers || 0;
        if (charLikesInput) charLikesInput.value = char_7.likes || 0;
        setCharAvatarPreview(char_7.avatar);
        if (deleteCharBtn) deleteCharBtn.style.display = "block";
      }
    } else {
      if (title_2) title_2.textContent = "ADD NEW CHARACTER";
      if (charNameInput) charNameInput.value = "";
      if (chatValue285) chatValue285.value = "";
      if (charStatusInput) charStatusInput.value = "";
      if (charPersonaInput) charPersonaInput.value = "";
      if (charBioInput) charBioInput.value = "";
      if (charFollowingInput) charFollowingInput.value = 0;
      if (charFollowersInput) charFollowersInput.value = 0;
      if (charLikesInput) charLikesInput.value = 0;
      setCharAvatarPreview(null);
      if (deleteCharBtn) deleteCharBtn.style.display = "none";
    }
    window.openView(editCharSheet);
  };
  function openEditChar(charId_4) {
    window.tkOpenEditChar(charId_4);
  }
  const avatarWrapper = document.getElementById("tk-char-avatar-wrapper"),
    avatarUpload = document.getElementById("tk-char-avatar-upload");
  avatarWrapper && avatarUpload && (avatarWrapper.addEventListener("click", e => {
    if (e.target.tagName !== "INPUT") avatarUpload.click();
  }), avatarUpload.addEventListener("change", e_2 => {
    const file = e_2.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = chatValue332 => setCharAvatarPreview(chatValue332.target.result), reader.readAsDataURL(file);
    }
    e_2.target.value = "";
  }));
  function setCharAvatarPreview(src_2) {
    src_2 ? (charAvatarImg.src = src_2, charAvatarImg.style.display = "block", charAvatarIcon.style.display = "none") : (charAvatarImg.src = "", charAvatarImg.style.display = "none", charAvatarIcon.style.display = "block");
  }
  saveCharBtn && saveCharBtn.addEventListener("click", () => {
    const name_3 = charNameInput.value.trim() || "User_" + Date.now(),
      chatValue333 = (chatValue285?.value || "").trim().replace(/^[@＠]+/, "").trim(),
      status_2 = charStatusInput.value.trim(),
      persona_2 = charPersonaInput.value.trim(),
      avatar_2 = charAvatarImg.style.display === "block" ? charAvatarImg.src : null,
      bio_2 = charBioInput ? charBioInput.value.trim() : "",
      following_2 = charFollowingInput ? charFollowingInput.value : 0,
      followers_2 = charFollowersInput ? charFollowersInput.value : 0,
      likes_2 = charLikesInput ? charLikesInput.value : 0;
    if (editingCharId) {
      const tkGetChar_77 = window.tkGetChar(editingCharId);
      tkGetChar_77 && (tkGetChar_77.name = name_3, tkGetChar_77.handle = chatValue333 || tkGetChar_77.handle || String(tkGetChar_77.id), tkGetChar_77.status = status_2, tkGetChar_77.persona = persona_2, tkGetChar_77.avatar = avatar_2, tkGetChar_77.bio = bio_2, tkGetChar_77.following = following_2, tkGetChar_77.followers = followers_2, tkGetChar_77.likes = likes_2);
    } else {
      const value_78 = "char_" + Date.now();
      window.tkSaveChar({
        id: value_78,
        name: name_3,
        handle: chatValue333 || value_78,
        status: status_2,
        persona: persona_2,
        avatar: avatar_2,
        bio: bio_2,
        following: following_2,
        followers: followers_2,
        likes: likes_2,
        isFollowed: true
      });
    }
    if (window.tkPersistState) window.tkPersistState();
    window.tkRenderChat(), window.closeView(editCharSheet), editingCharId != null && String(window.currentTkSubProfileCharId) === String(editingCharId) && document.getElementById("tk-sub-profile-view")?.classList.contains("active") && window.tkOpenSubProfile?.(editingCharId), window.showToast("Saved");
  });
  deleteCharBtn && deleteCharBtn.addEventListener("click", () => {
    if (editingCharId) {
      if (confirm("Delete this character?")) {
        removeLinkedChar(editingCharId);
        if (window.tkPersistState) window.tkPersistState();
        window.tkRenderChat(), window.closeView(editCharSheet), window.showToast("Delete");
      }
    }
  });
  chatValue277?.addEventListener("click", () => window.closeView(chatView)), chatView?.addEventListener("u2:view-closing", () => {
    chatValue334(), chatValue335(null);
    if (chatValue290 !== null) cancelAnimationFrame(chatValue290);
    chatValue290 = null, currentChatCharId = null, chatValue326();
  });
  const chatSettingsBtn = document.getElementById("tk-dm-settings-btn"),
    chatSettingsSheet = document.getElementById("tk-dm-chat-settings-sheet"),
    btnClearHistory = document.getElementById("tk-dm-clear-chat-btn"),
    btnBlock = document.getElementById("tk-dm-block-friend-btn"),
    btnDelete = document.getElementById("tk-dm-delete-friend-btn"),
    btnCancel = chatSettingsSheet ? chatSettingsSheet.querySelector(".sheet-action[onclick*=\"tk-dm-chat-settings-sheet\"]") : null;
  chatSettingsBtn && chatSettingsSheet && (chatSettingsBtn.addEventListener("click", () => {
    window.openView(chatSettingsSheet);
  }), btnCancel && btnCancel.addEventListener("click", () => {
    window.closeView(chatSettingsSheet);
  }), chatSettingsSheet.addEventListener("click", event_80 => {
    event_80.target === chatSettingsSheet && window.closeView(chatSettingsSheet);
  }), btnClearHistory && btnClearHistory.addEventListener("click", () => {
    if (currentChatCharId && confirm("Are you sure you want to clear?")) {
      const dm = tkState.dms.find(d => d.charId === currentChatCharId);
      if (dm) {
        dm.messages = [], dm.unread = false;
        if (isChatGenerating?.thread === dm) chatValue336(isChatGenerating);
        chatValue335(null);
        if (window.tkPersistState) window.tkPersistState();
        renderMessages();
        if (window.tkRenderChat) window.tkRenderChat();
      }
      window.closeView(chatSettingsSheet);
      if (window.showToast) window.showToast("Chat cleared");
    }
  }), btnBlock && btnBlock.addEventListener("click", () => {
    if (currentChatCharId && confirm("Block this user?")) {
      removeLinkedChar(currentChatCharId), tkState.dms = tkState.dms.filter(chatValue337 => chatValue337.charId !== currentChatCharId);
      if (window.tkPersistState) window.tkPersistState();
      window.closeView(chatSettingsSheet), window.closeView(chatView);
      if (window.tkRenderChat) window.tkRenderChat();
      if (window.showToast) window.showToast("User blocked");
    }
  }), btnDelete && btnDelete.addEventListener("click", () => {
    if (currentChatCharId && confirm("Remove this friend?")) {
      removeLinkedChar(currentChatCharId), tkState.dms = tkState.dms.filter(chatValue338 => chatValue338.charId !== currentChatCharId);
      if (window.tkPersistState) window.tkPersistState();
      window.closeView(chatSettingsSheet), window.closeView(chatView);
      if (window.tkRenderChat) window.tkRenderChat();
      if (window.showToast) window.showToast("Friend removed");
    }
  }));
  function removeLinkedChar(chatValue339) {
    const chatValue340 = window.tkGetChar(chatValue339);
    tkState.chars = tkState.chars.filter(chatValue341 => String(chatValue341.id) !== String(chatValue339));
    if (chatValue340) void window.imApp?.rememberRemovedTikTokAccounts?.([chatValue340]);
  }
  const wtBubble = document.getElementById("tk-watch-together-bubble");
  window.currentWtCharId = null;
  function tkEnsureWatchTogetherSheet() {
    let sheet = document.getElementById("tk-watch-together-sheet");
    if (sheet) return sheet;
    sheet = document.createElement("div"), sheet.id = "tk-watch-together-sheet", sheet.className = "bottom-sheet-overlay", sheet.innerHTML = "\n            <div class=\"bottom-sheet tk-wt-confirm-sheet\">\n                <div class=\"sheet-handle\"></div>\n                <div class=\"sheet-title\">WATCH TOGETHER</div>\n                <div class=\"detail-sheet-content tk-wt-confirm-content\">\n                    <div class=\"tk-wt-confirm-copy\">Invite <span id=\"tk-wt-confirm-name\">TA</span> to watch the video?</div>\n                    <div class=\"tk-wt-confirm-actions\">\n                        <div class=\"sheet-action\" id=\"tk-wt-confirm-cancel\">cancel</div>\n                        <div class=\"sheet-action confirm-action\" id=\"tk-wt-confirm-submit\">invite</div>\n                    </div>\n                </div>\n            </div>\n        ";
    const host = document.getElementById("tiktok-view") || document.body;
    return host.appendChild(sheet), sheet.addEventListener("click", event_3 => {
      if (event_3.target === sheet) window.closeView(sheet);
    }), sheet.querySelector("#tk-wt-confirm-cancel")?.addEventListener("click", () => window.closeView(sheet)), sheet.querySelector("#tk-wt-confirm-submit")?.addEventListener("click", () => {
      const charId_5 = sheet.dataset.charId;
      window.closeView(sheet), window.tkStartWatchTogether(charId_5);
    }), sheet;
  }
  window.tkStartWatchTogether = function (charId_6) {
    const char_8 = window.tkGetChar(charId_6);
    if (!char_8 || !wtBubble) {
      if (window.showToast) window.showToast("找不到角色数据");
      return;
    }
    wtChatHistory = [];
    wtChatContainer && (wtChatContainer.innerHTML = "<div style=\"text-align: center; color: rgba(0,0,0,0.5); font-size: 10px; margin-top: 5px;\">Tap the avatar to interact</div>");
    if (wtUserAvatar) wtUserAvatar.src = tkState.profile.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=User";
    if (wtCharAvatar) wtCharAvatar.src = tkDmResolveAvatar(char_8) || "https://api.dicebear.com/7.x/avataaars/svg?seed=Char";
    wtBubble.dataset.charId = charId_6, window.currentWtCharId = charId_6, wtBubble.dataset.isHidden = "false", wtBubble.style.display = "flex";
    if (wtExitMenu) wtExitMenu.style.display = "none";
    if (wtMainContent) wtMainContent.style.display = "flex";
    if (wtCloseBtn) wtCloseBtn.className = "fas fa-times";
    window.closeView(chatView), document.querySelector(".tk-bottom-nav .tk-nav-item[data-target=\"tk-home-tab\"]")?.click();
    if (window.showToast) window.showToast("Connected with " + (char_8.name || char_8.handle));
  }, window.tkOpenWatchTogetherConfirm = function () {
    const snapshotCharId = currentChatCharId || window.currentWtCharId;
    if (!snapshotCharId || snapshotCharId === "null" || snapshotCharId === "undefined") {
      if (window.showToast) window.showToast("无法获取当前聊天对象，请重新进入聊天室！");
      return;
    }
    const char_11 = window.tkGetChar(snapshotCharId);
    if (!char_11) {
      if (window.showToast) window.showToast("找不到角色数据");
      return;
    }
    const sheet_2 = tkEnsureWatchTogetherSheet();
    sheet_2.dataset.charId = snapshotCharId;
    const nameEl = sheet_2.querySelector("#tk-wt-confirm-name");
    if (nameEl) nameEl.textContent = char_11.name || char_11.handle || "TA";
    window.openView(sheet_2);
  };
  const wtUserAvatar = document.getElementById("wt-user-avatar"),
    wtCharAvatar = document.getElementById("wt-char-avatar"),
    wtCloseBtn = document.getElementById("wt-close-btn"),
    wtChatContainer = document.getElementById("wt-chat-container"),
    wtChatInput = document.getElementById("wt-chat-input"),
    wtSendBtn = document.getElementById("wt-send-btn"),
    wtLoadingOverlay = document.getElementById("wt-loading-overlay"),
    chatValue342 = document.getElementById("wt-loading-text");
  let wtChatHistory = [];
  function onSend_2() {
    const text_3 = wtChatInput.value.trim();
    if (!text_3) return;
    wtChatHistory.push({
      sender: "user",
      text: text_3
    }), appendWtMessage("user", text_3), wtChatInput.value = "";
  }
  wtSendBtn && wtChatInput && (wtSendBtn.addEventListener("click", onSend_2), window.mobileInputCompat?.register({
    input: wtChatInput,
    root: document.getElementById("tk-watch-together-bubble"),
    scrollContainer: wtChatContainer,
    onSend: onSend_2,
    allowEmpty: true
  }));
  function appendWtMessage(sender_2, textContent_2, translationZh_2 = "") {
    const row = document.createElement("div");
    row.style.display = "flex", row.style.width = "100%", row.style.justifyContent = sender_2 === "user" ? "flex-end" : "flex-start";
    const msgDiv = document.createElement("div");
    msgDiv.style.background = sender_2 === "user" ? "#333333" : "#e5e5ea", msgDiv.style.color = sender_2 === "user" ? "#ffffff" : "#111111", msgDiv.style.padding = "6px 10px", msgDiv.style.borderRadius = "16px", msgDiv.style.fontSize = "12px", msgDiv.style.maxWidth = "85%", msgDiv.style.wordBreak = "break-word", msgDiv.textContent = textContent_2;
    const cleanTranslation = String(translationZh_2 || "").trim();
    if (cleanTranslation) {
      msgDiv.style.cursor = "pointer";
      const translationDiv = document.createElement("div");
      translationDiv.className = "tk-dm-translation", translationDiv.style.display = "none", translationDiv.textContent = cleanTranslation, msgDiv.appendChild(translationDiv), msgDiv.addEventListener("click", chatValue343 => {
        chatValue343.stopPropagation(), translationDiv.style.display = translationDiv.style.display === "none" ? "block" : "none";
      });
    }
    row.appendChild(msgDiv), wtChatContainer.appendChild(row), wtChatContainer.scrollTop = wtChatContainer.scrollHeight;
  }
  const wtHistoryBtn = document.getElementById("wt-history-btn"),
    wtHistoryOverlay = document.getElementById("wt-history-overlay"),
    wtHistoryClose = document.getElementById("wt-history-close"),
    wtHistoryContent = document.getElementById("wt-history-content");
  wtHistoryBtn && wtHistoryOverlay && (wtHistoryBtn.addEventListener("click", () => {
    wtHistoryContent && (wtHistoryContent.innerHTML = "", wtHistoryContent.style.display = "flex", wtHistoryContent.style.flexDirection = "column", wtHistoryContent.style.gap = "10px", wtHistoryContent.style.padding = "10px 5px");
    const chatValue344 = wtBubble.dataset.charId,
      chatValue345 = window.tkGetChar(chatValue344);
    if (wtChatHistory.length === 0) {
      if (wtHistoryContent) wtHistoryContent.innerHTML = "<div style=\"text-align: center; color: #999; margin-top: 20px;\">No Chat History Yet</div>";
    } else wtChatHistory.forEach(chatValue346 => {
      const chatValue347 = chatValue346.sender === "user",
        chatValue348 = document.createElement("div");
      chatValue348.style.display = "flex", chatValue348.style.width = "100%", chatValue348.style.justifyContent = chatValue347 ? "flex-end" : "flex-start";
      const chatValue349 = document.createElement("div");
      chatValue349.style.maxWidth = "80%", chatValue349.style.padding = "8px 12px", chatValue349.style.fontSize = "14px", chatValue349.style.lineHeight = "1.4", chatValue349.style.wordBreak = "break-word";
      chatValue347 ? (chatValue349.style.background = "#111111", chatValue349.style.color = "#ffffff", chatValue349.style.borderRadius = "16px") : (chatValue349.style.background = "#e5e5ea", chatValue349.style.color = "#111111", chatValue349.style.borderRadius = "16px");
      chatValue349.textContent = chatValue346.text, chatValue348.appendChild(chatValue349);
      if (wtHistoryContent) wtHistoryContent.appendChild(chatValue348);
    }), _value(() => {
      if (wtHistoryContent) wtHistoryContent.scrollTop = wtHistoryContent.scrollHeight;
    }, 50);
    wtHistoryOverlay.style.display = "flex";
  }), wtHistoryClose && wtHistoryClose.addEventListener("click", () => {
    wtHistoryOverlay.style.display = "none";
  }), wtHistoryOverlay.addEventListener("click", event_103 => {
    event_103.target === wtHistoryOverlay && (wtHistoryOverlay.style.display = "none");
  }));
  let isWtGenerating = false;
  window.tkTriggerWtApi = async function (event_104) {
    event_104 && (event_104.stopPropagation(), event_104.type === "touchend" && event_104.cancelable && event_104.preventDefault());
    console.log("[一起看] 触发 API 调用逻辑");
    if (isWtGenerating) {
      console.log("[一起看] 拦截: 正在生成中");
      if (window.showToast) window.showToast("Replying...");
      return;
    }
    let charId_8 = window.currentWtCharId;
    const wtBubbleEl = document.getElementById("tk-watch-together-bubble");
    !charId_8 && wtBubbleEl && wtBubbleEl.dataset.charId && (charId_8 = wtBubbleEl.dataset.charId);
    !charId_8 && (charId_8 = currentChatCharId);
    (charId_8 === "null" || charId_8 === "undefined" || charId_8 === "") && (charId_8 = null);
    if (!charId_8) {
      console.warn("[一起看] 拦截: 找不到气泡或没有 charId (所有途径均为空)");
      if (window.showToast) window.showToast("无法获取互动对象ID，请退出重试！");
      return;
    }
    const char_12 = window.tkGetChar(charId_8);
    if (!char_12) {
      console.warn("[一起看] 拦截: 找不到对应的 char 对象, charId:", charId_8);
      if (window.showToast) window.showToast("找不到ID为 " + charId_8 + " 的角色数据！");
      return;
    }
    if (!window.apiConfig || !window.apiConfig.endpoint || !window.apiConfig.apiKey) {
      if (window.showToast) window.showToast("请在系统设置中配置 API");
      return;
    }
    console.log("[一起看] 准备调用 API, Char:", char_12.name), isWtGenerating = true;
    if (window.showToast) window.showToast("Preparing Interaction...");
    let currentVideo = null;
    try {
      const tkFullscreenVideoViewElement = document.getElementById("tk-fullscreen-video-view");
      if (tkFullscreenVideoViewElement && tkFullscreenVideoViewElement.classList.contains("active")) {
        const vid = tkFullscreenVideoViewElement.dataset.videoId;
        if (vid && window.findVideoGlobal) {
          const res = window.findVideoGlobal(vid);
          currentVideo = res ? res.video : null;
        }
      } else {
        const feedContainer = document.getElementById("tk-feed-container");
        if (feedContainer && feedContainer.children.length > 0) {
          const cards = Array.from(feedContainer.querySelectorAll(".tk-video-card"));
          let closestCard = null,
            value_125 = Infinity;
          const chatValue350 = feedContainer.getBoundingClientRect(),
            containerCenter = chatValue350.top + chatValue350.height / 2;
          cards.forEach(feedContainer_2 => {
            const boundingClientRect_128 = feedContainer_2.getBoundingClientRect(),
              cardCenter = boundingClientRect_128.top + boundingClientRect_128.height / 2,
              distance = Math.abs(containerCenter - cardCenter);
            distance < value_125 && (value_125 = distance, closestCard = feedContainer_2);
          });
          if (closestCard && closestCard.dataset.videoId) {
            const vid_2 = closestCard.dataset.videoId;
            if (window.findVideoGlobal) {
              const res_2 = window.findVideoGlobal(vid_2);
              currentVideo = res_2 ? res_2.video : null;
            }
          }
        }
        !currentVideo && tkState && tkState.videos && tkState.videos.length > 0 && (currentVideo = tkState.videos[0]);
      }
    } catch (err) {
      console.warn("获取当前视频上下文失败", err);
    }
    let text_108 = "";
    currentVideo && currentVideo.comments && currentVideo.comments.length > 0 && (text_108 = "该视频的评论区热评：\n", currentVideo.comments.slice(0, 5).forEach(value_134 => {
      text_108 += "- " + value_134.authorName + ": " + value_134.text + "\n";
    }));
    let videoContext = currentVideo ? "当前我们在看一个视频。视频作者是：" + (currentVideo.authorName || "未知") + "。视频文案是：" + (currentVideo.desc || "无") + "。视频画面描述是：" + (currentVideo.sceneText || "一段视频") + "。\n" + text_108 : "我们在浏览TikTok，但是当前没有特定的视频。",
      chatHistoryStr = "聊天记录:\n";
    wtChatHistory.slice(-10).forEach(value_135 => {
      chatHistoryStr += "[" + (value_135.sender === "user" ? "我(User)" : char_12.name) + "]: " + value_135.text + "\n";
    });
    let worldBookContextText = videoContext + "\n" + chatHistoryStr;
    const value_112 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("system_depth", char_12, worldBookContextText) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("system_depth") : "",
      value_113 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("before_role", char_12, worldBookContextText) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("before_role") : "",
      value_114 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("after_role", char_12, worldBookContextText) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("after_role") : "",
      value_115 = window.tkBuildWorldBookContext ? window.tkBuildWorldBookContext(worldBookContextText) : "";
    let text_116 = "";
    char_12 && char_12.memories && char_12.memories.length > 0 && (text_116 += "角色记忆:\n", char_12.memories.forEach(value_136 => {
      text_116 += "- " + value_136.text + "\n";
    }), text_116 += "\n");
    let text_117 = "";
    window.userState && window.userState.persona && (text_117 = "我(User)的人设: " + window.userState.persona + "\n");
    wtCharAvatar.style.opacity = "0.5";
    const id_2 = "wt-typing-" + Date.now(),
      chatValue351 = document.createElement("div");
    chatValue351.id = id_2, chatValue351.style.display = "flex", chatValue351.style.width = "100%", chatValue351.style.justifyContent = "flex-start";
    const msgDiv_2 = document.createElement("div");
    msgDiv_2.style.background = "#e5e5ea", msgDiv_2.style.color = "#666", msgDiv_2.style.padding = "6px 10px", msgDiv_2.style.borderRadius = "12px 12px 12px 2px", msgDiv_2.style.fontSize = "12px", msgDiv_2.style.maxWidth = "85%", msgDiv_2.textContent = "Replying...", chatValue351.appendChild(msgDiv_2), wtChatContainer.appendChild(chatValue351), wtChatContainer.scrollTop = wtChatContainer.scrollHeight;
    const content_4 = "\n" + (value_112 ? "System Depth Rules (Highest Priority):\n" + value_112 + "\n\n" : "") + (value_113 ? "Before Role Rules:\n" + value_113 + "\n\n" : "") + (value_115 ? "TikTok Mounted World Book:\n" + value_115 + "\n\n" : "") + "你现在的身份是：" + char_12.name + "\n你的人设是：" + char_12.persona + "\n现在我们正在\"一起看视频\"的连麦状态。\n\n" + text_116 + "\n" + text_117 + "\n\n" + videoContext + "\n\n" + chatHistoryStr + "\n" + (value_114 ? "\nAfter Role Rules:\n" + value_114 + "\n" : "") + "\n要求：\n1. 请读取已挂载的世界书，深度扮演 " + char_12.name + " 的身份人设与user开始沉浸式聊天。\n2. 读取视频内容、文案、评论区以及我刚才的话（如果有），作出合理回应。可以吐槽视频、回复我的话、玩梗，或者分享你的感受。\n3. 一句一发，将你想说的话拆分成 3 到 5 条简短的微信式气泡。\n4. 绝对不要发 emoji，也绝对不要使用句号结尾，要有十足的\"活人感\"和\"网感\"。语言自然连贯。禁止扮演user的身份发抖音和评论，你只能是除了user以外的人。\n5. 国际化翻译规则：回复可以使用符合角色国籍、人设和上下文的任意语言；如果 text 不是中文，必须填写 translationZh 作为自然中文翻译；如果 text 是中文，translationZh 必须是空字符串。\n6. 必须返回严格的 JSON 数组格式（不要带有 markdown 代码块标记），格式如下：\n[\n  { \"text\": \"气泡1\", \"translationZh\": \"\" },\n  { \"text\": \"foreign-language bubble\", \"translationZh\": \"这条外语气泡的中文翻译\" },\n  { \"text\": \"气泡3\", \"translationZh\": \"\" }\n]\n";
    try {
      const chatValue352 = window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint),
        value_137 = await window.tkFetch("dms", chatValue352, {
          u2ApiTrace: {
            service: "text",
            source: "TikTok › 私信",
            purpose: "生成聊天回复"
          },
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + window.apiConfig.apiKey
          },
          body: JSON.stringify({
            model: window.apiConfig.model || "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: "You are a roleplay character JSON generator."
            }, {
              role: "user",
              content: content_4
            }],
            temperature: parseFloat(window.apiConfig.temperature) || 0.8
          })
        });
      if (!value_137.ok) throw window.u2Api?.createHttpError?.(value_137, await window.u2Api?.readApiError?.(value_137)) || Object.assign(new Error("HTTP " + value_137.status), {
        status: value_137.status
      });
      const value_138 = await value_137.json();
      let content_139 = value_138.choices[0].message.content;
      content_139 = content_139.replace(/```json/g, "").replace(/```/g, "").trim();
      let parsedMsgs = [];
      try {
        const result_141 = JSON.parse(content_139);
        if (Array.isArray(result_141)) parsedMsgs = tkDmNormalizeGeneratedMessages(result_141);else {
          if (result_141.text) parsedMsgs = tkDmNormalizeGeneratedMessages([result_141]);else {
            if (result_141.reply && Array.isArray(result_141.reply)) parsedMsgs = tkDmNormalizeGeneratedMessages(result_141.reply);else {
              if (result_141.messages && Array.isArray(result_141.messages)) parsedMsgs = tkDmNormalizeGeneratedMessages(result_141.messages);else typeof result_141 === "object" && (parsedMsgs = tkDmNormalizeGeneratedMessages(Object.values(result_141).filter(value_142 => typeof value_142 === "string" || value_142 && typeof value_142 === "object")));
            }
          }
        }
      } catch (parseErr) {
        console.warn("JSON Parse failed, falling back to split", parseErr), parsedMsgs = tkDmNormalizeGeneratedMessages(content_139.split("\n").map(chatValue353 => chatValue353.replace(/^[-*•\d.\[\]"'\s]+/, "").trim()).filter(chatValue354 => chatValue354.length > 0));
      }
      parsedMsgs.length === 0 && (parsedMsgs = [{
        text: "(微笑)",
        translationZh: ""
      }]);
      const elementById = document.getElementById(id_2);
      if (elementById) elementById.remove();
      let delay = 0;
      parsedMsgs.forEach(message_4 => {
        _value(() => {
          wtChatHistory.push({
            sender: "char",
            text: message_4.text,
            translationZh: message_4.translationZh
          }), appendWtMessage("char", message_4.text, message_4.translationZh);
        }, delay), delay += 1500 + Math.random() * 1000;
      });
    } catch (error_3) {
      if (error_3?.name === "AbortError") return;
      console.error("WT Gen Error:", error_3);
      if (!window.u2Api?.isRequestError?.(error_3) || !window.u2Api.reportError(error_3, {
        operation: "互动回复生成"
      })) {
        if (window.showToast) window.showToast("互动生成失败");
      }
      const elementById_148 = document.getElementById(id_2);
      if (elementById_148) elementById_148.remove();
    } finally {
      const avatarEl = document.getElementById("wt-char-avatar");
      if (avatarEl) avatarEl.style.opacity = "1";
      isWtGenerating = false;
    }
  };
  wtCharAvatar && (wtCharAvatar.addEventListener("click", window.tkTriggerWtApi), wtCharAvatar.addEventListener("touchend", window.tkTriggerWtApi));
  const wtMagicBtn = document.getElementById("wt-magic-btn");
  wtMagicBtn && (wtMagicBtn.addEventListener("click", window.tkTriggerWtApi), wtMagicBtn.addEventListener("touchend", window.tkTriggerWtApi));
  const wtMainContent = document.getElementById("wt-main-content"),
    wtExitMenu = document.getElementById("wt-exit-menu"),
    wtExitSummaryBtn = document.getElementById("wt-exit-summary-btn"),
    wtExitDirectBtn = document.getElementById("wt-exit-direct-btn");
  wtCloseBtn && wtCloseBtn.addEventListener("click", () => {
    wtExitMenu.style.display === "none" ? (wtMainContent.style.display = "none", wtExitMenu.style.display = "flex", wtCloseBtn.className = "fas fa-chevron-left") : (wtExitMenu.style.display = "none", wtMainContent.style.display = "flex", wtCloseBtn.className = "fas fa-times");
  });
  function endWatchTogether(charId_12) {
    if (!charId_12) return;
    let dm_3 = tkState.dms.find(value_152 => value_152.charId === charId_12);
    !dm_3 && (dm_3 = {
      charId: charId_12,
      messages: []
    }, tkState.dms.push(dm_3));
    dm_3.messages.push({
      sender: "system",
      text: "Watch together has ended",
      timestamp: new Date().toLocaleTimeString("zh-CN", {
        hour: "2-digit",
        minute: "2-digit"
      })
    });
    if (window.tkPersistState) window.tkPersistState();
    currentChatCharId === charId_12 && chatView.classList.contains("active") && renderMessages();
  }
  wtExitDirectBtn && wtExitDirectBtn.addEventListener("click", () => {
    const charId_9 = wtBubble.dataset.charId || window.currentWtCharId;
    endWatchTogether(charId_9), wtBubble.style.display = "none", wtBubble.dataset.charId = "", window.currentWtCharId = null, wtBubble.dataset.isHidden = "true", wtChatHistory = [], wtExitMenu.style.display = "none", wtMainContent.style.display = "flex", wtCloseBtn.className = "fas fa-times";
  });
  wtExitSummaryBtn && wtExitSummaryBtn.addEventListener("click", async () => {
    const value_154 = wtBubble.dataset.charId || window.currentWtCharId,
      tkGetChar_155 = window.tkGetChar(value_154);
    if (!tkGetChar_155) return;
    wtLoadingOverlay.style.display = "flex";
    try {
      await handleAction_6(tkGetChar_155);
    } finally {
      endWatchTogether(value_154), wtLoadingOverlay.style.display = "none", wtBubble.style.display = "none", wtBubble.dataset.charId = "", window.currentWtCharId = null, wtBubble.dataset.isHidden = "true", wtChatHistory = [], wtExitMenu.style.display = "none", wtMainContent.style.display = "flex", wtCloseBtn.className = "fas fa-times";
    }
  });
  async function handleAction_6(value_156) {
    if (!window.apiConfig || !window.apiConfig.endpoint || !window.apiConfig.apiKey) {
      window.showToast("请在系统设置中配置 API，无法保存总结");
      return;
    }
    if (wtChatHistory.length === 0) {
      window.showToast("暂无互动内容，已退出");
      return;
    }
    const chatValue355 = new Date(),
      chatValue356 = chatValue355.getFullYear() + "年" + (chatValue355.getMonth() + 1) + "月" + chatValue355.getDate() + "日 " + chatValue355.getHours() + ":" + chatValue355.getMinutes().toString().padStart(2, "0");
    let text_159 = "";
    wtChatHistory.forEach(value_162 => {
      text_159 += "[" + (value_162.sender === "user" ? "我" : value_156.name) + "]: " + value_162.text + "\n";
    });
    const chatValue357 = window.tkBuildWorldBookContext ? window.tkBuildWorldBookContext(text_159) : "",
      chatValue358 = "\n请总结这段\"一起看视频\"的连麦过程。\n记录时间：" + chatValue356 + "\n聊天记录：\n" + text_159 + "\n" + (chatValue357 ? "\nTikTok Mounted World Book:\n" + chatValue357 + "\n" : "") + "\n\n要求：\n1. 提取真实的互动时间和内容。\n2. 用精练、自然的第三人称日记视角来写（例如：\"2024年X月X日 XX:XX，我和某某一起连麦刷了会儿视频，聊了聊关于...\"）。\n3. 绝对不要胡编乱造没有发生过的事情，如果没有特定细节就一笔带过。真实的啥简化啥。\n4. 返回严格的 JSON 格式，包含一个 summary 字段，不要有 markdown。格式：\n{ \"summary\": \"总结内容\" }\n";
    try {
      const chatValue359 = window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint),
        value_164 = await window.tkFetch("dms", chatValue359, {
          u2ApiTrace: {
            service: "text",
            source: "TikTok › 私信",
            purpose: "总结私信"
          },
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + window.apiConfig.apiKey
          },
          body: JSON.stringify({
            model: window.apiConfig.model || "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: "You are an accurate summarizer."
            }, {
              role: "user",
              content: chatValue358
            }],
            temperature: 0.3
          })
        });
      if (!value_164.ok) throw window.u2Api?.createHttpError?.(value_164, await window.u2Api?.readApiError?.(value_164)) || Object.assign(new Error("HTTP " + value_164.status), {
        status: value_164.status
      });
      const value_165 = await value_164.json();
      let content_166 = value_165.choices[0].message.content;
      content_166 = content_166.replace(/```json/g, "").replace(/```/g, "").trim();
      const result_167 = JSON.parse(content_166);
      result_167.summary && (window.autoSaveSummaryToWorldBook ? window.autoSaveSummaryToWorldBook("Watch Together History with " + value_156.name + " (" + chatValue356 + ")", result_167.summary) : window.showToast("总结完成，但未保存"));
    } catch (err_2) {
      if (err_2?.name === "AbortError") return;
      console.error("Summary Error:", err_2), window.showToast("总结保存失败");
    }
  }
  tkSubProfileMsgBtn && tkSubProfileMsgBtn.addEventListener("click", e_3 => {
    e_3.stopPropagation();
    const charId_10 = window.currentTkSubProfileCharId;
    if (charId_10) {
      let dm_4 = tkState.dms.find(d_4 => d_4.charId === charId_10);
      if (!dm_4) {
        dm_4 = {
          charId: charId_10,
          messages: []
        }, tkState.dms.push(dm_4);
        if (window.tkPersistState) window.tkPersistState();
        if (window.tkRenderChat) window.tkRenderChat();
      }
      window.tkOpenChatView(charId_10);
    }
  });
  window.tkOpenChatView = function (value_173) {
    const char_13 = window.tkGetChar(value_173);
    if (!char_13 || !chatView) return;
    if (currentChatCharId !== char_13.id) {
      chatValue335(null);
      if (chatInput) chatInput.value = "";
    }
    currentChatCharId = char_13.id, chatValue278.textContent = char_13.name || char_13.handle;
    const headerAvatar = document.getElementById("tk-dm-chat-avatar"),
      headerAvatarIcon = document.getElementById("tk-dm-chat-avatar-icon"),
      src_3 = tkDmResolveAvatar(char_13);
    if (src_3) {
      headerAvatar && (headerAvatar.src = src_3, headerAvatar.style.display = "block");
      if (headerAvatarIcon) headerAvatarIcon.style.display = "none";
    } else {
      if (headerAvatar) headerAvatar.style.display = "none";
      if (headerAvatarIcon) headerAvatarIcon.style.display = "block";
    }
    window.openView(chatView), renderMessages(), chatValue298();
  };
  function chatValue300(chatValue360 = currentChatCharId) {
    return chatValue360 == null ? null : tkState.dms.find(chatValue361 => String(chatValue361.charId) === String(chatValue360));
  }
  function chatValue362() {
    return new Date().toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  function chatValue363(chatValue364) {
    if (!chatValue364.sharedVideoId) return null;
    return window.findVideoGlobal?.(chatValue364.sharedVideoId)?.video || tkState.videos.find(chatValue365 => chatValue365.id === chatValue364.sharedVideoId);
  }
  function chatValue366(chatValue367) {
    const chatValue368 = document.createElement("button");
    chatValue368.type = "button", chatValue368.className = "tk-dm-video-card";
    const chatValue369 = window.tkGetVideoCover?.(chatValue367) || chatValue367.bgImage;
    if (chatValue369) chatValue368.style.backgroundImage = "url(" + JSON.stringify(chatValue369) + ")";
    if (chatValue367.bgColor) chatValue368.style.backgroundColor = chatValue367.bgColor;
    if (!chatValue369 && chatValue367.desc) {
      const chatValue370 = document.createElement("span");
      chatValue370.className = "tk-dm-video-caption", chatValue370.textContent = chatValue367.desc, chatValue368.appendChild(chatValue370);
    }
    const chatValue371 = document.createElement("span");
    return chatValue371.className = "tk-dm-video-author", chatValue371.textContent = "@" + (chatValue367.authorName || "User"), chatValue368.appendChild(chatValue371), chatValue368.addEventListener("click", () => {
      if (window.tkOpenFullscreenVideo) window.tkOpenFullscreenVideo(chatValue367.id);else window.showToast?.("组件未就绪");
    }), chatValue368;
  }
  function chatValue372(chatValue373, chatValue374) {
    const chatValue375 = document.createElement("strong"),
      chatValue376 = document.createElement("span");
    chatValue375.textContent = chatValue374.name, chatValue376.textContent = chatValue374.text, chatValue373.replaceChildren(chatValue375, chatValue376);
  }
  function chatValue335(chatValue377) {
    chatValue286 = chatValue377;
    if (!messagesContainer || !chatValue284) return;
    messagesContainer.hidden = !chatValue377;
    if (chatValue377) chatValue372(chatValue284, chatValue378(chatValue377));else chatValue284.replaceChildren();
  }
  function chatValue378(chatValue379) {
    const chatValue380 = window.tkGetChar(currentChatCharId),
      chatValue381 = chatValue363(chatValue379);
    return {
      name: chatValue379.sender === "user" ? tkState.profile.name || "我" : chatValue380?.name || chatValue380?.handle || "TA",
      text: (chatValue381?.desc ? "分享视频 · " + chatValue381.desc : String(chatValue379.text || "分享视频")).trim()
    };
  }
  function chatValue382() {
    if (chatValue288) clearTimeout(chatValue288.timer);
    chatValue288 = null;
  }
  function chatValue334({
    restoreFocus = false
  } = {}) {
    chatValue382();
    if (restoreFocus) chatValue287?.bubble.focus({
      preventScroll: true
    });
    chatValue287 = null;
    if (chatValue283) chatValue283.hidden = true;
  }
  function chatValue383(chatValue384, chatValue385 = false) {
    const chatValue386 = chatValue300(),
      chatValue387 = chatValue292.get(chatValue384);
    if (!chatValue283 || !chatView?.classList.contains("active") || !chatValue387 || !chatValue279.contains(chatValue384) || !chatValue386?.messages.includes(chatValue387)) return false;
    chatValue334(), chatValue287 = {
      bubble: chatValue384,
      thread: chatValue386,
      message: chatValue387
    }, chatValue283.querySelector("[data-tk-dm-action=\"edit\"]").hidden = Boolean(chatValue387.sharedVideoId), chatValue283.hidden = false;
    const chatValue388 = chatView.getBoundingClientRect(),
      chatValue389 = chatValue279.getBoundingClientRect(),
      chatValue390 = chatValue384.getBoundingClientRect(),
      chatValue391 = chatValue283.getBoundingClientRect(),
      chatValue392 = chatValue389.top - chatValue388.top + chatView.querySelector(".tk-header").offsetHeight + 4,
      chatValue393 = Math.max(chatValue392, chatValue389.bottom - chatValue388.top - chatValue391.height - 4),
      chatValue394 = chatValue390.top - chatValue388.top - chatValue391.height - 6,
      chatValue395 = chatValue394 >= chatValue392 ? chatValue394 : chatValue390.bottom - chatValue388.top + 6,
      chatValue396 = chatValue390.left - chatValue388.left + (chatValue390.width - chatValue391.width) / 2;
    chatValue283.style.top = Math.max(chatValue392, Math.min(chatValue395, chatValue393)) + "px", chatValue283.style.left = Math.max(8, Math.min(chatValue396, chatValue388.width - chatValue391.width - 8)) + "px";
    if (chatValue385) chatValue283.querySelector("button:not([hidden])")?.focus({
      preventScroll: true
    });
    return true;
  }
  function chatValue397(chatValue398, {
    message: chatValue399,
    thread: chatValue400
  }) {
    const chatValue401 = () => chatView.classList.contains("active") && chatValue300() === chatValue400;
    if (!chatValue401() || !chatValue400.messages.includes(chatValue399)) return;
    if (chatValue398 === "reply") {
      chatValue335(chatValue399), chatInput?.focus({
        preventScroll: true
      });
      return;
    }
    const chatValue402 = chatValue398 === "edit";
    if (chatValue402 ? chatValue399.sharedVideoId : chatValue398 !== "delete") return;
    const chatValue403 = window.imApp?.showCustomModal || window.showCustomModal;
    chatValue403?.({
      title: chatValue402 ? "编辑消息" : "删除消息",
      message: chatValue402 ? "" : "确定删除这条私信吗？",
      type: chatValue402 ? "prompt" : undefined,
      multiline: chatValue402,
      defaultValue: chatValue402 ? chatValue399.text : undefined,
      confirmText: chatValue402 ? "保存" : "删除",
      isDestructive: !chatValue402,
      onConfirm(chatValue404, chatValue405) {
        const chatValue406 = chatValue401() ? chatValue400.messages.indexOf(chatValue399) : -1;
        if (chatValue406 < 0) return;
        if (chatValue402) {
          const chatValue407 = String(chatValue404 ?? "").trim();
          if (!chatValue407) {
            if (chatValue405?.setPromptError) chatValue405.setPromptError("消息不能为空");else window.showToast?.("消息不能为空");
            return false;
          }
          if (chatValue407 === chatValue399.text) return;
          const chatValue408 = {
            ...chatValue399,
            text: chatValue407,
            translationZh: "",
            translationExpanded: false
          };
          chatValue400.messages[chatValue406] = chatValue408;
          if (chatValue286 === chatValue399) chatValue335(chatValue408);
        } else {
          chatValue400.messages.splice(chatValue406, 1);
          if (chatValue286 === chatValue399) chatValue335(null);
        }
        chatValue409({
          scrollToEnd: false
        });
      }
    });
  }
  chatValue279?.addEventListener("pointerdown", chatValue410 => {
    chatValue334(), chatValue289 = null;
    const chatValue411 = chatValue410.target.closest(".tk-dm-bubble");
    if (!chatValue411 || (chatValue410.button ?? 0) !== 0 || chatValue410.isPrimary === false) return;
    const {
        pointerId: chatValue412,
        clientX: chatValue413,
        clientY: chatValue414
      } = chatValue410,
      chatValue415 = setTimeout(() => {
        if (chatValue383(chatValue411)) chatValue289 = chatValue411;
      }, 500);
    chatValue288 = {
      pointerId: chatValue412,
      clientX: chatValue413,
      clientY: chatValue414,
      timer: chatValue415
    };
  }), chatValue279?.addEventListener("pointermove", chatValue416 => {
    if (chatValue288 && chatValue416.pointerId === chatValue288.pointerId && Math.hypot(chatValue416.clientX - chatValue288.clientX, chatValue416.clientY - chatValue288.clientY) > 10) chatValue382();
  }, {
    passive: true
  }), ["pointerup", "pointercancel", "pointerleave"].forEach(chatValue417 => chatValue279?.addEventListener(chatValue417, chatValue382)), chatValue279?.addEventListener("scroll", () => chatValue334(), {
    passive: true
  }), chatValue279?.addEventListener("contextmenu", chatValue418 => {
    const chatValue419 = chatValue418.target.closest(".tk-dm-bubble");
    if (!chatValue419) return;
    chatValue418.preventDefault(), chatValue418.button === 2 && chatValue418.pointerType !== "touch" && chatValue418.pointerType !== "pen" && chatValue383(chatValue419, true);
  }), chatValue279?.addEventListener("click", chatValue420 => {
    chatValue289?.contains(chatValue420.target) && (chatValue420.preventDefault(), chatValue420.stopImmediatePropagation()), chatValue289 = null;
  }, true), document.addEventListener("pointerdown", chatValue421 => {
    if (chatValue287 && !chatValue283.contains(chatValue421.target)) chatValue334();
  }, true), chatView?.addEventListener("keydown", chatValue422 => {
    if (chatValue422.key === "Escape" && chatValue287) chatValue422.preventDefault(), chatValue422.stopPropagation(), chatValue334({
      restoreFocus: true
    });else {
      if (chatValue422.key === "ContextMenu" || chatValue422.shiftKey && chatValue422.key === "F10") {
        const chatValue423 = chatValue422.target.closest(".tk-dm-bubble");
        if (chatValue423 && chatValue383(chatValue423, true)) chatValue422.preventDefault();
      }
    }
  }), chatValue283?.addEventListener("click", chatValue424 => {
    const chatValue425 = chatValue424.target.closest("[data-tk-dm-action]")?.dataset.tkDmAction,
      chatValue426 = chatValue287;
    if (!chatValue425 || !chatValue426) return;
    chatValue334(), chatValue397(chatValue425, chatValue426);
  }), document.getElementById("tk-dm-reply-cancel")?.addEventListener("click", () => chatValue335(null));
  function renderMessages({
    scrollToEnd = true
  } = {}) {
    if (!chatValue279 || !currentChatCharId) return;
    const chatValue427 = chatValue279.scrollTop;
    if (chatValue290 !== null) cancelAnimationFrame(chatValue290);
    chatValue290 = null, chatValue334(), chatValue279.innerHTML = "", chatValue326();
    const char_14 = window.tkGetChar(currentChatCharId);
    if (char_14) {
      const intro = document.createElement("div");
      intro.innerHTML = tkDmProfileIntroHtml(char_14), chatValue279.appendChild(intro.firstElementChild), chatValue279.querySelector("#tk-dm-profile-home-btn")?.addEventListener("click", () => {
        const charId_11 = currentChatCharId;
        window.closeView(chatView), _value(() => {
          if (window.tkOpenSubProfile) window.tkOpenSubProfile(charId_11);
        }, 40);
      });
    }
    const dm_5 = chatValue300();
    if (!dm_5 || dm_5.messages.length === 0) {
      const empty = document.createElement("div");
      empty.className = "tk-dm-empty-state", empty.textContent = "Say hi", chatValue279.appendChild(empty);
      return;
    }
    const tkDmResolveAvatar_178 = tkDmResolveAvatar(char_14);
    let lastSender = null;
    dm_5.messages.forEach((msg, index_2) => {
      const isSelf_2 = msg.sender === "user",
        timeStr = msg.timestamp || chatValue362();
      if (timeStr !== lastSender) {
        const timeRow = document.createElement("div");
        timeRow.style.width = "100%", timeRow.style.display = "flex", timeRow.style.flexShrink = "0", timeRow.style.justifyContent = "center", timeRow.style.marginBottom = "5px", timeRow.style.marginTop = index_2 === 0 ? "2px" : "7px", timeRow.innerHTML = "<span style=\"background: rgba(0,0,0,0.05); color: #999; font-size: 11px; padding: 2px 8px; border-radius: 8px;\">" + tkDmEscapeHtml(timeStr) + "</span>", chatValue279.appendChild(timeRow), lastSender = timeStr;
      }
      if (msg.sender === "system") {
        const sysRow = document.createElement("div");
        sysRow.style.width = "100%", sysRow.style.display = "flex", sysRow.style.flexShrink = "0", sysRow.style.justifyContent = "center", sysRow.style.marginBottom = "8px", sysRow.innerHTML = "\n                    <div style=\"background: rgba(0,0,0,0.05); color: #8e8e93; font-size: 12px; padding: 6px 12px; border-radius: 12px; font-weight: 500;\">\n                        " + tkDmEscapeHtml(msg.text) + "\n                    </div>\n                ", chatValue279.appendChild(sysRow);
        return;
      }
      const chatValue428 = dm_5.messages[index_2 - 1],
        chatValue429 = chatValue428?.sender === msg.sender && chatValue428.timestamp === msg.timestamp,
        chatValue430 = document.createElement("div");
      chatValue430.className = "tk-dm-row" + (isSelf_2 ? " is-self" : "") + (chatValue429 ? " has-prev" : "");
      if (!isSelf_2) {
        const chatValue431 = document.createElement("span");
        chatValue431.className = "tk-dm-row-avatar", chatValue431.setAttribute("aria-hidden", "true"), chatValue431.innerHTML = chatValue429 ? "" : tkDmResolveAvatar_178 ? "<img referrerpolicy=\"no-referrer\" src=\"" + tkDmEscapeHtml(tkDmResolveAvatar_178) + "\" alt=\"\">" : "<i class=\"fas fa-user\"></i>";
        if (chatValue429) chatValue431.classList.add("is-placeholder");
        chatValue430.appendChild(chatValue431);
      }
      const chatValue432 = document.createElement("div");
      chatValue432.className = "tk-dm-bubble", chatValue432.tabIndex = 0, chatValue292.set(chatValue432, msg);
      const chatValue433 = chatValue363(msg);
      if (chatValue433) chatValue432.classList.add("is-video"), chatValue432.appendChild(chatValue366(chatValue433));else {
        if (msg.replyTo?.text) {
          const chatValue434 = document.createElement("div");
          chatValue434.className = "tk-dm-quote", chatValue372(chatValue434, msg.replyTo), chatValue432.appendChild(chatValue434);
        }
        const chatValue435 = document.createElement("span");
        chatValue435.textContent = msg.text || "", chatValue432.appendChild(chatValue435);
      }
      const chatValue436 = String(msg.translationZh || "").trim();
      if (chatValue436 && !msg.sharedVideoId) {
        chatValue432.classList.add("tk-dm-translatable-bubble");
        const chatValue437 = document.createElement("div");
        chatValue437.className = "tk-dm-translation", chatValue437.textContent = chatValue436, chatValue437.style.display = msg.translationExpanded ? "block" : "none", chatValue432.appendChild(chatValue437), chatValue432.addEventListener("click", () => {
          msg.translationExpanded = !msg.translationExpanded, chatValue437.style.display = msg.translationExpanded ? "block" : "none", window.tkPersistState?.();
        });
      }
      chatValue430.appendChild(chatValue432), chatValue279.appendChild(chatValue430);
    });
    if (!scrollToEnd) {
      chatValue279.scrollTop = chatValue427;
      return;
    }
    chatValue290 = requestAnimationFrame(() => {
      chatValue290 = null, chatValue279.scrollTop = chatValue279.scrollHeight;
    });
  }
  chatSendBtn && chatInput && (chatSendBtn.addEventListener("click", () => {
    if (!currentChatCharId) return;
    const text_4 = chatInput.value.trim();
    if (!text_4) return;
    let dm_6 = chatValue300();
    !dm_6 && (dm_6 = {
      charId: currentChatCharId,
      messages: []
    }, tkState.dms.push(dm_6));
    const chatValue438 = dm_6.messages.includes(chatValue286) ? chatValue378(chatValue286) : null;
    dm_6.messages.push({
      sender: "user",
      text: text_4,
      timestamp: chatValue362(),
      ...(chatValue438 ? {
        replyTo: chatValue438
      } : {})
    }), chatInput.value = "", chatValue335(null), chatValue409();
  }), window.mobileInputCompat?.register({
    input: chatInput,
    root: chatView,
    scrollContainer: chatValue279,
    onSend: () => chatSendBtn.click(),
    allowEmpty: true
  }), chatInput.addEventListener("input", chatValue326));
  function chatValue409(chatValue439) {
    window.tkPersistState?.(), chatValue317(chatValue439);
  }
  function chatValue317({
    charId = currentChatCharId,
    scrollToEnd = true
  } = {}) {
    if (currentChatCharId === charId && chatView?.classList.contains("active")) renderMessages({
      scrollToEnd: scrollToEnd
    });
    window.tkRenderChat?.();
  }
  function chatValue440(chatValue441) {
    const chatValue442 = chatValue441?.messages,
      chatValue443 = chatValue442?.[chatValue442.length - 1];
    if (chatValue443?.sender !== "char" || chatValue443.source === "incoming" || chatValue443.sharedVideoId || !chatValue443.text) return -1;
    let chatValue444 = chatValue442.length - 1;
    if (chatValue443.generationId) {
      while (chatValue444 > 0 && chatValue442[chatValue444 - 1].sender === "char" && chatValue442[chatValue444 - 1].generationId === chatValue443.generationId) chatValue444--;
    } else {
      if (String(chatValue441.charId).startsWith("tk_dm_") && chatValue442.every(chatValue445 => chatValue445.sender === "char")) return -1;
    }
    return chatValue444;
  }
  function chatValue326() {
    const chatValue446 = Boolean(chatInput?.value.trim());
    if (chatSendBtn) chatSendBtn.style.display = chatValue446 ? "flex" : "none";
    chatValue280 && (chatValue280.style.display = chatValue446 ? "none" : "block", chatValue280.setAttribute("aria-busy", String(Boolean(isChatGenerating && !isChatGenerating.reroll))));
    if (chatValue282) chatValue282.style.display = chatValue446 ? "none" : "block";
    chatValue281 && (chatValue281.disabled = Boolean(isChatGenerating) || chatValue440(chatValue300()) < 0, chatValue281.setAttribute("aria-busy", String(Boolean(isChatGenerating?.reroll))));
  }
  function chatValue336(chatValue447) {
    if (isChatGenerating !== chatValue447) return;
    chatValue447.timers.forEach(chatValue448 => clearTimeout(chatValue448)), isChatGenerating = null, chatValue326();
  }
  chatValue280?.addEventListener("click", () => chatValue449()), chatValue281?.addEventListener("click", () => chatValue449({
    reroll: true
  }));
  async function chatValue449({
    reroll = false
  } = {}) {
    if (!currentChatCharId) return;
    if (isChatGenerating) {
      if (window.showToast) window.showToast("He is typing...");
      return;
    }
    if (!window.apiConfig || !window.apiConfig.endpoint || !window.apiConfig.apiKey) {
      if (window.showToast) window.showToast("请在系统设置中配置 API");
      return;
    }
    const tkGetChar_210 = window.tkGetChar(currentChatCharId);
    if (!tkGetChar_210) return;
    const isCurrentDm = window.tkCaptureDataGuard("dms");
    let dm_7 = chatValue300();
    const chatValue450 = reroll ? chatValue440(dm_7) : -1;
    if (reroll && chatValue450 < 0) return;
    !dm_7 && (dm_7 = {
      charId: currentChatCharId,
      messages: []
    }, tkState.dms.push(dm_7));
    const chatValue451 = dm_7.messages,
      chatValue452 = reroll ? chatValue451.slice() : null;
    let chatValue453 = chatValue451[chatValue451.length - 1];
    const chatValue454 = isChatGenerating = {
      reroll: reroll,
      thread: dm_7,
      timers: new Set()
    };
    chatValue326();
    const validThread = () => isChatGenerating === chatValue454 && isCurrentDm() && window.tkGetChar(tkGetChar_210.id) === tkGetChar_210 && chatValue300(tkGetChar_210.id) === dm_7 && dm_7.messages === chatValue451 && (reroll ? chatValue451.length === chatValue452.length && chatValue451.every((chatValue455, chatValue456) => chatValue455 === chatValue452[chatValue456]) : chatValue451[chatValue451.length - 1] === chatValue453);
    let chatValue457 = false;
    try {
      window.showToast?.(reroll ? "正在重回..." : "He is typing...");
      const chatValue458 = (reroll ? chatValue452.slice(0, chatValue450) : chatValue451).slice(-15);
      let chatValue459 = "历史聊天记录:\n",
        chatValue460 = "";
      chatValue458.forEach(chatValue461 => {
        let chatValue462 = chatValue461.text || "";
        if (chatValue461.replyTo?.text) chatValue462 += " [引用 " + (chatValue461.replyTo.name || "") + "：" + chatValue461.replyTo.text + "]";
        const chatValue463 = chatValue363(chatValue461);
        chatValue463 && (chatValue462 += " (分享了视频：文案[" + (chatValue463.desc || "无") + "] 画面内容[" + (chatValue463.sceneText || "无") + "])", chatValue460 = "\n请注意，User 刚刚分享了一个视频，视频文案是：" + (chatValue463.desc || "无") + "，视频内容是：" + (chatValue463.sceneText || "无") + "。请针对这个视频的内容、文案或者可能产生的评论进行互动和反馈。"), chatValue459 += "[" + (chatValue461.sender === "user" ? "User" : chatValue461.sender === "system" ? "System" : "Char") + "]: " + chatValue462 + "\n";
      });
      let chatValue464 = chatValue459,
        chatValue465 = "";
      const chatValue466 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("system_depth", tkGetChar_210, chatValue464) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("system_depth") : "",
        chatValue467 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("before_role", tkGetChar_210, chatValue464) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("before_role") : "",
        chatValue468 = window.imApp?.getWorldBookContextForFriendByPosition ? window.imApp.getWorldBookContextForFriendByPosition("after_role", tkGetChar_210, chatValue464) : window.getGlobalWorldBookContextByPosition ? window.getGlobalWorldBookContextByPosition("after_role") : "";
      chatValue465 = window.tkBuildWorldBookContext ? window.tkBuildWorldBookContext(chatValue464) : "";
      let chatValue469 = "";
      tkGetChar_210 && tkGetChar_210.memories && tkGetChar_210.memories.length > 0 && (chatValue469 += "角色记忆:\n", tkGetChar_210.memories.forEach(chatValue470 => {
        chatValue469 += "- " + chatValue470.text + "\n";
      }), chatValue469 += "\n");
      let chatValue471 = "";
      window.userState && window.userState.persona && (chatValue471 = "User的人设: " + window.userState.persona + "\n");
      const mountedMessages = await window.imApp?.buildImessageContextForTikTok?.(tkGetChar_210);
      if (!validThread()) return;
      const chatValue472 = "\n" + (chatValue466 ? "System Depth Rules (Highest Priority):\n" + chatValue466 + "\n\n" : "") + (chatValue467 ? "Before Role Rules:\n" + chatValue467 + "\n\n" : "") + (chatValue465 ? "TikTok Mounted World Book:\n" + chatValue465 + "\n\n" : "") + "你现在的身份是：" + tkGetChar_210.name + "\n你的人设是：" + tkGetChar_210.persona + "\n请扮演该角色，在 TikTok 的私信(DM)中与 User 开启沉浸式对话。" + chatValue460 + "\n\n要求：\n1. 一句一发，不要一大串。调用一次必须生成 3 到 6 条气泡回复。\n2. 如果 User 分享了视频，请务必读取视频内容和文案进行针对性玩梗、感叹或讨论（视频的作者不一定是user，读取视频创作者名字）。\n3. 这是一场真实的 TikTok 私信互动。如果对方人设是正常人，要有十足的\"活人感\"和短视频网感；如果对方人设是诈骗犯、推销员、杀猪盘或骚扰者，请淋漓尽致地展现他们的话术、生硬机翻或死缠烂打的套路。\n4. 绝对不要发emoji，也绝对不要使用句号结尾，保持短平快的发送习惯。禁止扮演user的身份发抖音和评论，你只能是除了user以外的人。\n5. 国际化翻译规则：回复可以使用符合角色国籍、人设和上下文的任意语言；如果 text 不是中文，必须填写 translationZh 作为自然中文翻译；如果 text 是中文，translationZh 必须是空字符串。\n6. 必须返回严格的 JSON 数组格式（不要带有 markdown 代码块标记），格式如下：\n[\n  { \"text\": \"第一条回复内容\", \"translationZh\": \"\" },\n  { \"text\": \"foreign-language reply\", \"translationZh\": \"这条外语回复的中文翻译\" },\n  { \"text\": \"第三条回复内容\", \"translationZh\": \"\" }\n]\n\n" + chatValue469 + "\n" + chatValue471 + "\n" + (mountedMessages || "") + "\n" + chatValue459 + "\n" + (chatValue468 ? "\nAfter Role Rules:\n" + chatValue468 : "") + "\n",
        chatValue473 = window.u2Api.resolveChatCompletionsEndpoint(window.apiConfig.endpoint),
        value_231 = await window.tkFetch("dms", chatValue473, {
          u2ApiTrace: {
            service: "text",
            source: "TikTok › 私信",
            purpose: reroll ? "重回私信回复" : "生成私信内容"
          },
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + window.apiConfig.apiKey
          },
          body: JSON.stringify({
            model: window.apiConfig.model || "gpt-3.5-turbo",
            messages: [{
              role: "system",
              content: "You are a roleplay character JSON generator."
            }, {
              role: "user",
              content: chatValue472
            }],
            temperature: parseFloat(window.apiConfig.temperature) || 0.8
          })
        });
      if (!value_231.ok) throw window.u2Api?.createHttpError?.(value_231, await window.u2Api?.readApiError?.(value_231)) || Object.assign(new Error("HTTP " + value_231.status), {
        status: value_231.status
      });
      const value_232 = await value_231.json();
      if (!validThread()) return;
      let chatValue474 = chatValue475(value_232.choices?.[0]?.message?.content, reroll);
      if (!chatValue474.length) {
        if (reroll) throw new Error("TikTok 私信回复为空");
        chatValue474 = [{
          text: "(微笑)",
          translationZh: ""
        }];
      }
      const chatValue476 = window.crypto?.randomUUID?.() || Date.now() + "-" + ++chatValue291,
        items_234 = chatValue474.map(chatValue477 => ({
          sender: "char",
          ...chatValue477,
          generationId: chatValue476,
          timestamp: chatValue362()
        }));
      if (reroll) {
        const chatValue478 = chatValue451.splice(chatValue450, chatValue451.length - chatValue450, ...items_234),
          chatValue479 = dm_7.unread;
        dm_7.unread = !chatValue296(tkGetChar_210.id);
        try {
          window.tkPersistState?.();
        } catch (chatValue480) {
          chatValue451.splice(chatValue450, items_234.length, ...chatValue478), dm_7.unread = chatValue479;
          throw chatValue480;
        }
        if (chatValue478.includes(chatValue286)) chatValue335(null);
        chatValue317({
          charId: tkGetChar_210.id
        });
        return;
      }
      chatValue457 = true;
      let count = 0;
      items_234.forEach((message_5, value_241) => {
        const chatValue481 = setTimeout(() => {
          chatValue454.timers["delete"](chatValue481);
          if (!validThread()) return chatValue336(chatValue454);
          chatValue451.push(message_5), dm_7.unread = !chatValue296(tkGetChar_210.id), chatValue453 = message_5;
          const chatValue482 = chatValue279.scrollHeight - chatValue279.clientHeight - chatValue279.scrollTop <= 60;
          try {
            chatValue409({
              charId: tkGetChar_210.id,
              scrollToEnd: chatValue482
            });
          } finally {
            if (value_241 === items_234.length - 1) chatValue336(chatValue454);
          }
        }, count);
        chatValue454.timers.add(chatValue481), count += 1500 + Math.random() * 1000;
      });
    } catch (error_4) {
      if (error_4?.name === "AbortError" || !validThread()) return;
      console.error("Chat Gen Error:", error_4);
      const chatValue483 = reroll ? "私信重回" : "聊天回复生成";
      (!window.u2Api?.isRequestError?.(error_4) || !window.u2Api.reportError(error_4, {
        operation: chatValue483
      })) && window.showToast?.(reroll ? "重回失败，原回复已保留" : "生成回复失败");
    } finally {
      if (!chatValue457) chatValue336(chatValue454);
    }
  }
  function chatValue475(chatValue484, chatValue485) {
    const chatValue486 = String(chatValue484 || "").replace(/```json/gi, "").replace(/```/g, "").trim();
    if (!chatValue486) return [];
    let chatValue487;
    try {
      chatValue487 = JSON.parse(chatValue486);
    } catch (chatValue488) {
      if (chatValue485) throw chatValue488;
      return tkDmNormalizeGeneratedMessages(chatValue486.split("\n").map(chatValue489 => chatValue489.replace(/^[-*•\d.\[\]"'\s]+/, "")));
    }
    if (Array.isArray(chatValue487)) return tkDmNormalizeGeneratedMessages(chatValue487);
    if (typeof chatValue487 === "string") return tkDmNormalizeGeneratedMessages([chatValue487]);
    if (!chatValue487 || typeof chatValue487 !== "object") return [];
    if (chatValue487.text || chatValue487.content || chatValue487.message) return tkDmNormalizeGeneratedMessages([chatValue487]);
    if (Array.isArray(chatValue487.reply)) return tkDmNormalizeGeneratedMessages(chatValue487.reply);
    if (Array.isArray(chatValue487.messages)) return tkDmNormalizeGeneratedMessages(chatValue487.messages);
    return chatValue485 ? [] : tkDmNormalizeGeneratedMessages(Object.values(chatValue487));
  }
  document.addEventListener("tk:data-cleared", ({
    detail: _value5
  }) => {
    if (_value5.kind === "videos") {
      if (!chatValue300()?.messages.includes(chatValue286)) chatValue335(null);
      if (currentChatCharId) renderMessages({
        scrollToEnd: false
      });
      return;
    }
    if (isChatGenerating) chatValue336(isChatGenerating);
    currentChatCharId = null;
    if (_value5.kind === "all") editingCharId = null;
    window.currentWtCharId = null, wtChatHistory = [];
    wtBubble && (wtBubble.style.display = "none", wtBubble.dataset.charId = "");
    chatValue279?.replaceChildren(), wtChatContainer?.replaceChildren();
    if (chatInput) chatInput.value = "";
    if (wtChatInput) wtChatInput.value = "";
    ["tk-dm-chat-view", "tk-dm-chat-settings-sheet", "tk-watch-together-sheet"].forEach(_value6 => window.closeView(document.getElementById(_value6)));
  });
});
