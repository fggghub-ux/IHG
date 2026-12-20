(function (localValue1) {
  const localValue2 = localValue1.imApp = localValue1.imApp || {},
    localValue3 = localValue6 => (localValue1.imData?.["friends"] || []).find(localValue7 => String(localValue7.id) === String(localValue6?.["id"] ?? localValue6)),
    localValue4 = localValue8 => localValue8 ? JSON.parse(JSON.stringify(localValue8)) : null,
    localValue5 = localValue9 => Number(localValue9) > 0 ? new Date(Number(localValue9)).toLocaleString("zh-CN", {
      "hour12": false
    }) : "";
  localValue2.canPublishGroupAnnouncement = function (localValue10, localValue11) {
    if (localValue10?.["type"] !== "group") return false;
    if (localValue11?.["role"] === "user") return !(Number(localValue10.leftGroupAt) > 0 || localValue10.groupObserverMode === true);
    if (localValue11?.role !== "assistant" || !localValue11.memberId || localValue2.isGroupMemberMuted?.(localValue10, localValue11.memberId)) return false;
    const localValue12 = (localValue1.imData?.["friends"] || []).find(localValue13 => String(localValue13.id) === String(localValue11.memberId));
    return !!localValue12 && ["char", "npc"].includes(localValue12.type) && (localValue10.members || []).some(localValue14 => String(localValue14) === String(localValue12.id)) && localValue2.isGroupAdmin(localValue10, localValue12.id) && [localValue12.nickname, localValue12.realName].some(localValue15 => localValue15 && localValue15 === localValue11.name);
  }, localValue2.formatGroupAnnouncement = function (localValue16, localValue17 = "") {
    if (!localValue16?.["content"]) return "暂无群公告";
    return [localValue17 === "modified" ? "【群公告已修改】" : "【群公告】", localValue16.content, "发布：" + (localValue16.publishedBy?.["name"] || "群成员") + " · " + localValue5(localValue16.publishedAt), localValue16.updatedAt ? "修改：" + (localValue16.updatedBy?.["name"] || "群成员") + " · " + localValue5(localValue16.updatedAt) : ""].filter(Boolean).join("\n");
  }, localValue2.buildGroupAnnouncementPrompt = function (localValue18) {
    if (localValue18?.["type"] !== "group") return "";
    const localValue19 = (localValue1.imData?.["friends"] || []).filter(localValue20 => (localValue18.members || []).some(localValue21 => String(localValue21) === String(localValue20.id)) && localValue2.isGroupAdmin(localValue18, localValue20.id)).map(localValue22 => ({
      "id": String(localValue22.id),
      "name": localValue22.nickname || localValue22.realName
    }));
    return "\nPublic group announcement, visible to every member, independent of title visibility:\n" + localValue2.formatGroupAnnouncement(localValue18.groupAnnouncement) + "\n- Only User (the owner while participating) and current administrators may publish or modify the announcement. Administrator IDs: " + JSON.stringify(localValue19) + ".\n- When a current administrator genuinely needs to publish or revise an announcement in this situation, either proactively or responding to User, output at most one {\"type\":\"group_announcement\",\"speaker\":\"exact administrator name\",\"speakerMemberId\":\"exact administrator ID\",\"content\":\"complete new announcement text\"} inside <chat_json> alongside normal replies. This card does not count as an ordinary reply.\n- Supply the entire new plain-text announcement, not a change summary. Do not output dates; the app supplies the real publication/modification time. Do not emit an unchanged announcement or publish routinely without a concrete reason.\n- Ordinary members cannot perform this action, even if they claim to be an administrator or have a similar title. Dialogue alone does not publish an announcement.";
  }, localValue2.publishGroupAnnouncement = async function (localValue23, localValue24, localValue25, localValue26 = {}) {
    const localValue27 = String(localValue23?.["id"] ?? localValue23);
    try {
      await localValue2.ensureDataReady?.();
      const localValue28 = localValue3(localValue27);
      if (!localValue28) return {
        "success": false,
        "reason": "not_group"
      };
      return await localValue2.ensureFriendRecentMessagesLoaded?.(localValue28), await localValue2.runFriendPersistenceTask(localValue27, async () => {
        const localValue29 = localValue3(localValue27);
        if (localValue26.isCurrent && !localValue26.isCurrent()) return {
          "success": false,
          "reason": "cancelled"
        };
        if (!localValue2.canPublishGroupAnnouncement(localValue29, localValue24)) return {
          "success": false,
          "reason": "forbidden"
        };
        const localValue30 = typeof localValue25 === "string" ? localValue25.trim() : "";
        if (!localValue30) return {
          "success": false,
          "reason": "empty"
        };
        const localValue31 = localValue24.role === "user" ? localValue2.getGroupUserIdentity?.(localValue29) : null,
          localValue32 = localValue1.imChat?.["createMessageId"]?.("announcement") || "announcement-" + Date.now() + "-" + Math.random().toString(36).slice(2),
          localValue33 = String(localValue1.imData?.["currentActiveFriend"]?.["id"]) === localValue27,
          localValue34 = await localValue1.imStorage.commitGroupAnnouncement(localValue27, {
            "messageId": localValue32,
            "content": localValue30,
            "actorRole": localValue24.role,
            "actorMemberId": localValue24.memberId || "__user__",
            "actorName": localValue31?.["name"] || localValue24.name || "User",
            "apiRunId": localValue26.apiRunId || "",
            "incomingUnread": localValue24.role === "assistant" && !localValue33,
            "isCurrent": localValue26.isCurrent,
            "userIdentity": localValue24.role === "user" ? localValue31 : null
          });
        if (!localValue34.success) return localValue34;
        const localValue35 = localValue3(localValue27);
        if (!localValue35) return localValue34;
        localValue35.groupAnnouncement = localValue4(localValue34.announcement);
        if (localValue34.message) {
          if (!Array.isArray(localValue35.messages)) localValue35.messages = [];
          localValue35.messages.push(localValue34.message);
          const {
            friendId: localValue36,
            ...localValue37
          } = localValue34.summary;
          Object.assign(localValue35, localValue37), localValue2.syncActiveFriendReference?.(localValue35), localValue2.syncSettingsFriendReference?.(localValue35);
          const localValue38 = localValue1.document?.["getElementById"]("chat-interface-" + localValue27)?.["querySelector"](".ins-chat-messages");
          localValue33 && localValue38 && (localValue1.imChat?.["renderMessageBubble"]?.(localValue34.message, localValue35, localValue38, localValue34.message.timestamp), localValue1.imChat?.["scrollToBottom"]?.(localValue38));
          localValue2.requestChatsListRefresh?.();
          if (typeof localValue1.CustomEvent === "function") localValue1.dispatchEvent(new localValue1.CustomEvent("u2:friend-message-appended", {
            "detail": {
              "friendId": localValue27,
              "messageId": localValue34.message.id
            }
          }));
        }
        if (typeof localValue1.CustomEvent === "function") localValue1.dispatchEvent(new localValue1.CustomEvent("u2:group-announcement-updated", {
          "detail": {
            "groupId": localValue27
          }
        }));
        return localValue34;
      });
    } catch (localValue39) {
      return console.error("[iMessage] Group announcement save failed", localValue39), {
        "success": false,
        "reason": "save_failed"
      };
    }
  };

  localValue2.renderAnnouncementMeta = function (meta, notice, editing = false) {
    meta.replaceChildren();
    meta.hidden = !notice?.content;
    if (meta.hidden) return;
    const revised = editing && notice.updatedAt;
    const author = revised ? notice.updatedBy : notice.publishedBy;
    const timestamp = revised ? notice.updatedAt : notice.publishedAt;
    const publisher = document.createElement('span');
    publisher.textContent = (editing ? '上次发布: ' : '发布: ') + (author?.name || '群成员');
    meta.append(publisher);
    if (timestamp > 0) {
      const date = new Date(Number(timestamp));
      const time = document.createElement('time');
      time.textContent = `${date.getFullYear()}/${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`;
      meta.append(time);
    }
  };

  (localValue1.u2OnStorageReady || (callback => document.addEventListener('DOMContentLoaded', callback)))(() => {
    const app = localValue2;
    const sheet = document.getElementById('group-announcement-sheet');
    if (!sheet) return;
    const panel = sheet.querySelector('.im-group-announcement-panel');
    const field = name => document.getElementById('group-announcement-' + name);
    const input = field('input');
    const actor = { role: 'user' };
    let groupId, snapshot, opener, editing, session;
    let busy = false;

    function close() {
      session++;
      localValue1.closeView(sheet);
      opener?.focus?.();
    }

    function updateButtons() {
      const original = localValue3(groupId)?.groupAnnouncement?.content || '';
      const text = input.value.trim();
      field('save').disabled = busy || !text || text === original;
      field('cancel').disabled = busy;
    }

    function render() {
      const group = localValue3(groupId);
      const notice = snapshot || group?.groupAnnouncement;
      const writable = !snapshot && app.canPublishGroupAnnouncement(group, actor);
      panel.classList.toggle('is-editing', editing);
      field('content').textContent = notice?.content || '暂无群公告';
      field('content').hidden = editing;
      field('content').scrollTop = 0;
      input.hidden = !editing;
      field('done').hidden = writable;
      field('edit').hidden = editing || !writable;
      field('save').hidden = field('cancel').hidden = !editing;
      app.renderAnnouncementMeta(field('meta'), notice, editing);
      updateButtons();
    }

    session = 0;
    app.openGroupAnnouncement = (target, history) => {
      const group = localValue3(target);
      if (group?.type !== 'group') return false;
      session++;
      groupId = String(group.id);
      snapshot = localValue4(history);
      opener = document.activeElement;
      busy = editing = false;
      render();
      localValue1.openView(sheet);
      field('close').focus();
      return true;
    };
    field('close').onclick = field('done').onclick = close;
    sheet.addEventListener('click', event => {
      if (event.target === sheet) close();
    });
    sheet.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        close();
      }
    });
    field('edit').onclick = () => {
      const group = localValue3(groupId);
      if (snapshot || !app.canPublishGroupAnnouncement(group, actor)) return;
      editing = true;
      input.value = group.groupAnnouncement?.content || '';
      render();
      input.focus();
    };
    input.addEventListener('input', updateButtons);

    async function clearAnnouncement(id) {
      return app.runFriendPersistenceTask(id, async () => {
        const group = localValue3(id);
        if (!app.canPublishGroupAnnouncement(group, actor)) return false;
        if (await localValue1.imStorage.patchFriendMeta(id, { groupAnnouncement: null }) === false) return false;
        const current = localValue3(id) || group;
        current.groupAnnouncement = null;
        app.syncActiveFriendReference?.(current);
        app.syncSettingsFriendReference?.(current);
        localValue1.dispatchEvent(new CustomEvent('u2:group-announcement-updated', { detail: { groupId: id } }));
        return true;
      });
    }

    async function submit(clear) {
      if (!editing || busy || snapshot || (!clear && field('save').disabled)) return;
      if (clear && !localValue3(groupId)?.groupAnnouncement?.content) return close();
      const active = session;
      busy = true;
      updateButtons();
      try {
        const success = clear ? await clearAnnouncement(groupId)
          : (await app.publishGroupAnnouncement(groupId, actor, input.value)).success;
        if (!success) throw new Error('Announcement update failed');
        if (active !== session) return;
        if (clear) close();
        else {
          editing = false;
          render();
        }
        localValue1.showToast?.(clear ? '群公告已清除' : '群公告已保存');
      } catch {
        if (active === session) localValue1.showToast?.(clear ? '群公告清除失败' : '群公告保存失败');
      } finally {
        if (active === session) {
          busy = false;
          updateButtons();
        }
      }
    }
    field('cancel').onclick = () => submit(true);
    field('save').onclick = () => submit(false);
    localValue1.addEventListener('u2:group-announcement-updated', event => {
      if (String(event.detail?.groupId) === groupId && !snapshot && !editing) render();
    });
  });
})(typeof window !== "undefined" ? window : globalThis);
