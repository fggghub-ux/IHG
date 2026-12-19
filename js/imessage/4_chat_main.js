(window.u2OnStorageReady || (callback => document.addEventListener("DOMContentLoaded", callback)))(() => {
    const {
        apiConfig: apiConfig_2,
        userState: userState_2,
        openView: openView_2,
        closeView: closeView_2,
        showToast: showToast_2,
    } = window;
    async function commitMainFriendChange(friendOrId, value_11, value_12 = {}) {
        if (!window.imApp.commitFriendChange) return false;
        const targetId =
            typeof friendOrId === 'object' && friendOrId !== null ? friendOrId.id : friendOrId;
        return window.imApp.commitFriendChange(
            targetId,
            (currentActiveFriend_2) => {
                if (!currentActiveFriend_2) return;
                return (
                    window.imData.currentActiveFriend &&
                        String(window.imData.currentActiveFriend.id) ===
                            String(currentActiveFriend_2.id) &&
                        (window.imData.currentActiveFriend = currentActiveFriend_2),
                    value_11(currentActiveFriend_2)
                );
            },
            value_12,
        );
    }
    const chatsContent = document.getElementById('chats-content'),
        msgContextOverlay = document.getElementById('msg-context-overlay'),
        msgContextMenu = document.getElementById('msg-context-menu'),
        value_7 = new Map();
  function featureValue126(featureValue127, featureValue128, featureValue129) {
    const featureValue130 = {
        id: featureValue129.id || null,
        timestamp: featureValue129.timestamp || featureValue128.getAttribute("data-timestamp") || null
      },
      featureValue131 = JSON.stringify([featureValue127.id, featureValue130.id, featureValue130.id ? null : featureValue130.timestamp]),
      featureValue132 = value_7.get(featureValue131) || {
        visible: !!featureValue129.showTranslation,
        savedVisible: !!featureValue129.showTranslation,
        task: Promise.resolve()
      },
      featureValue133 = !featureValue132.visible;
    featureValue132.visible = featureValue133, value_7.set(featureValue131, featureValue132);
    const featureValue134 = featureValue128.closest(".ins-chat-messages"),
      featureValue135 = (featureValue136, featureValue137) => {
        window.imChat.setChatBubbleTranslation(featureValue136?.querySelector(".chat-bubble"), featureValue137, featureValue129.translation,featureValue127);
      };
    featureValue135(featureValue128, featureValue133);
    const featureValue138 = featureValue139 => {
        if (featureValue139) featureValue139.showTranslation = featureValue133;
      },
      featureValue140 = featureValue132.task.then(async () => {
        let featureValue141 = false;
        try {
          featureValue141 = window.imApp.updateFriendMessage ? await window.imApp.updateFriendMessage(featureValue127.id, featureValue130, featureValue138, {
            silent: true
          }) : await commitMainFriendChange(featureValue127, featureValue142 => {
            featureValue138(window.imChat.getContextMenuMessage(featureValue128, featureValue142));
          }, {
            silent: true
          });
        } catch (featureValue143) {
          console.warn("[iMessage] Failed to save translation visibility", featureValue143);
        }
        if (featureValue141) featureValue132.savedVisible = featureValue133;
        if (featureValue132.task !== featureValue140) return;
        value_7["delete"](featureValue131);
        const featureValue144 = featureValue128.isConnected ? featureValue128 : window.imChat.findMessageRow?.(featureValue134, featureValue130);
        featureValue135(featureValue144, featureValue132.savedVisible);
        if (!featureValue141) window.showToast?.("翻译状态保存失败");
      });
    return featureValue132.task = featureValue140, featureValue140;
  }
  if (chatsContent) {
    const featureValue145 = 350,
      featureValue147 = 6;
    let featureValue148 = null,
      featureValue149 = null,
      featureValue150 = 0;
    const featureValue151 = () => {
        const drag = featureValue148;
        if (drag?.offset) {
          drag.row.style.removeProperty('translate');
          if (!drag.openedSingleReply) drag.row.animate?.([{ translate: drag.offset + 'px' }, { translate: '0px' }],
            { duration: 180, easing: 'ease-out' });
        }
        if (window.imData.longPressTimer) clearTimeout(window.imData.longPressTimer);
        window.imData.longPressTimer = null, featureValue148 = null;
      },
      featureValue152 = featureValue153 => featureValue153.touches?.[0] || featureValue153.changedTouches?.[0] || featureValue153,
      featureValue154 = featureValue155 => {
        if (featureValue155.isPrimary === false || featureValue155.touches?.length > 1) {
          featureValue151();
          return;
        }
        if (featureValue155.type === "mousedown" && Date.now() - featureValue150 < 700) return;
        featureValue149 = null;
      };
    window.addEventListener("click", featureValue156 => {
      if (!featureValue149 || featureValue156.detail === 0 || featureValue156.isTrusted === false) return;
      if (featureValue149.id != null && featureValue156.pointerId > 0 && featureValue156.pointerId !== featureValue149.id) return;
      featureValue149 = null, featureValue156.preventDefault(), featureValue156.stopImmediatePropagation();
    }, true);
    const startPress = e_2 => {
        if (featureValue148) featureValue151();
        if (window.imData.batchSelectMode || e_2.type === "pointerdown" && e_2.isPrimary === false) return;
        if (e_2.touches?.length > 1) return;
        if ((e_2.type === "mousedown" || e_2.type === "pointerdown" && e_2.pointerType === "mouse") && e_2.button !== 0) return;
        if (e_2.type === "touchstart") featureValue150 = Date.now();
        if (e_2.type === "mousedown" && Date.now() - featureValue150 < 700) return;
        const row = e_2.target.closest?.(".chat-row");
        if (!row || row.classList.contains('unblock-request-row') || row.closest('.im-reply-stage')) return;
        const featureValue157 = featureValue152(e_2);
        if (!featureValue157) return;
        const featureValue159 = featureValue145,
          featureValue160 = window.performance?.now(),
          featureValue161 = {
            row,
            direction: row.matches('.user-row, .ai-row') &&
              !row.querySelector('.album-image-message-bubble') &&
              ['char', 'group'].includes(window.imData.currentActiveFriend?.type) &&
              row.closest('.active-chat-interface .ins-chat-messages') &&
              featureValue157.clientX > 24 && !e_2.target.closest('input, textarea, [contenteditable="true"]')
              ? (row.matches('.user-row') ? -1 : 1) : 0,
            pointerId: e_2.pointerId,
            x: featureValue157.clientX,
            y: featureValue157.clientY
          };
        featureValue148 = featureValue161, window.imData.longPressTimer = setTimeout(() => {
          if (featureValue148 !== featureValue161) return;
          if (!row.isConnected || window.imData.batchSelectMode) return featureValue151();
          window.imData.longPressTimer = null, featureValue148 = null, window.imChat.showContextMenu(row, {
            startedAt: featureValue160
          }) !== false && (featureValue149 = {
            id: featureValue161.pointerId
          });
        }, featureValue159);
      },
      value_22 = value_25 => {
        if (!featureValue148 || value_25.pointerId != null && value_25.pointerId !== featureValue148.pointerId) return;
        if (value_25.touches?.length > 1) return featureValue151();
        const featureValue162 = featureValue152(value_25);
        const drag = featureValue148;
        if (!featureValue162 || window.imData.batchSelectMode) return featureValue151();
        const dx = featureValue162.clientX - drag.x;
        const dy = featureValue162.clientY - drag.y;
        if (Math.max(Math.abs(dx), Math.abs(dy)) > featureValue147) {
          clearTimeout(window.imData.longPressTimer);
          window.imData.longPressTimer = null;
          if (!drag.direction) return featureValue151();
        }
        if (!drag.horizontal) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
          if (Math.abs(dx) <= Math.abs(dy) * 1.8) return featureValue151();
          drag.horizontal = true;
        }
        drag.offset = drag.direction * Math.min(80, Math.max(0, drag.direction * dx - 10));
        if (drag.offset) drag.row.style.translate = drag.offset + 'px';
        else drag.row.style.removeProperty('translate');
      },
      movePress = event => {
        const drag = featureValue148;
        if (!drag || (event.pointerId != null && event.pointerId !== drag.pointerId)) return;
        if (drag.horizontal && ['pointerup', 'mouseup', 'touchend'].includes(event.type)) {
          featureValue149 = { id: drag.pointerId };
          if (Math.abs(drag.offset) > 64 && !window.imData.batchSelectMode) {
            const page = handleAction_9();
            if (page?.contains(drag.row))
              drag.openedSingleReply = prepareReply(drag.row, false) && page.classList.contains('im-chat-single');
          }
        }
        featureValue151();
      };
    window.PointerEvent ? (window.addEventListener("pointerdown", featureValue154, {
      capture: true,
      passive: true
    }), chatsContent.addEventListener("pointerdown", startPress, {
      passive: true
    }), chatsContent.addEventListener("pointermove", value_22, {
      passive: true
    }), window.addEventListener("pointerup", movePress, {
      passive: true
    }), window.addEventListener("pointercancel", movePress, {
      passive: true
    }), chatsContent.addEventListener("pointerleave", movePress, {
      passive: true
    })) : (window.addEventListener("touchstart", featureValue154, {
      capture: true,
      passive: true
    }), window.addEventListener("mousedown", featureValue154, true), chatsContent.addEventListener("touchstart", startPress, {
      passive: true
    }), chatsContent.addEventListener("touchmove", value_22, {
      passive: true
    }), window.addEventListener("touchend", movePress, {
      passive: true
    }), window.addEventListener("touchcancel", featureValue151, {
      passive: true
    }), chatsContent.addEventListener("mousedown", startPress), chatsContent.addEventListener("mousemove", value_22), window.addEventListener("mouseup", movePress), chatsContent.addEventListener("mouseleave", featureValue151));
    chatsContent.addEventListener("scroll", featureValue151, {
      capture: true,
      passive: true
    });
        chatsContent.addEventListener('contextmenu', (event_29) => {
            event_29.target.closest('.chat-row') && event_29.preventDefault();
        });
    let quoteRequest = 0;
    chatsContent.addEventListener('click', async event => {
        const quote = event.target.closest('.msg-reply-quote, .group-reply');
        if (!quote || window.imData.batchSelectMode) return;
        const row = quote.closest('.chat-row');
        const page = handleAction_9();
        const friend = window.imData.currentActiveFriend;
        if (!page?.contains(row) || !['char', 'group'].includes(friend?.type)) return;
        event.preventDefault();
        event.stopPropagation();
        const request = ++quoteRequest;
        const message = window.imChat.getContextMenuMessage(row, friend);
        if (!message?.replyTo) return;
        const current = () => request === quoteRequest && page === handleAction_9() && page.contains(row);
        try {
            const resolve = chat => message.replyToMessageId
                ? { id: message.replyToMessageId }
                : window.imChat.findQuotedMessage(chat, message, message.replyTo);
            const reveal = chat => {
                const source = resolve(chat);
                return source && window.imChat.revealChatMessage(chat.id, { id: source.id, timestamp: source.timestamp });
            };
            const result = reveal(friend);
            if (result?.ok) return;
            if ((!result || result.reason === 'missing') && !friend.messagesLoaded) {
                await window.imApp.ensureFriendMessagesLoaded(friend, { requireComplete: true });
                if (!current()) return;
                const full = window.imApp.getFriendById(friend.id);
                if (full && reveal(full)?.ok) return;
            }
            window.showToast?.('原消息已不存在或无法定位');
        } catch (error) {
            if (current()) window.showToast?.('聊天记录读取失败，请重试');
        }
    }, true);
    chatsContent.addEventListener("click", async e_4 => {
            const selection = window.getSelection();
            if (selection && selection.toString().trim().length > 0) return;
            const bubble = e_4.target.closest('.chat-bubble');
      if (bubble) {
                if (bubble.querySelector('.chat-image-bubble-img')) return;
                if (bubble.classList.contains('pay-transfer-bubble')) return;
                if (bubble.classList.contains('group-red-packet-bubble')) return;
                if (bubble.classList.contains('moment-forward-bubble')) return;
                if (bubble.classList.contains('voice-message-bubble')) return;
                if (bubble.classList.contains('sticker-bubble')) return;
                if (bubble.classList.contains('voice-call-record-bubble')) return;
                const row_2 = bubble.closest('.chat-row');
        if (!row_2) return;
        const featureValue178 = window.imData.currentActiveFriend,
          featureValue179 = window.imChat.getContextMenuMessage(row_2, featureValue178);
        if (featureValue179?.translation) await featureValue126(featureValue178, row_2, featureValue179);
      }
    });
  }
    msgContextOverlay &&
        msgContextOverlay.addEventListener('click', (e) => {
            if (e.target === msgContextOverlay) window.imChat.closeContextMenu();
        });
    function handleAction_9() {
        const currentActiveFriend_46 = window.imData.currentActiveFriend;
        if (currentActiveFriend_46?.id != null) {
            const page = document.getElementById('chat-interface-' + currentActiveFriend_46.id);
            if (page && page.classList.contains('active-chat-interface')) return page;
        }
        return document.querySelector(
            '.active-chat-interface[style*="display: flex"], .active-chat-interface[style*="display:flex"]',
        );
    }
  function prepareReply(row_3, focus) {
        if (!row_3) return false;
    const messageId_2 = String(row_3.getAttribute("data-message-id") || "").trim(),
      messageTimestamp = String(row_3.getAttribute("data-timestamp") || "").trim(),
      sourceMessage = window.imChat.getContextMenuMessage(row_3,window.imData.currentActiveFriend);
        let text_2 =
            sourceMessage && window.imApp.getFriendMessagePreview
                ? String(window.imApp.getFriendMessagePreview(sourceMessage) || '').trim()
                : '';
        if (!text_2) {
            const bubble_2 =
                row_3.querySelector('.chat-bubble') || row_3.querySelector('.sticker-message-wrap');
            if (!bubble_2) return false;
            const clone = bubble_2.cloneNode(true);
            clone
                .querySelectorAll(
                    '.bubble-meta, .msg-translation, .msg-reply-quote, .bubble-reaction-icon',
                )
                .forEach((node) => node.remove());
            text_2 = (clone.innerText || clone.textContent || '').trim();
        }
        if (!text_2) return false;
        window.imData.currentReplyText = text_2;
        window.imData.currentReplyMessageId = sourceMessage?.id || messageId_2 || null;
        const page_2 = handleAction_9();
        if (page_2) {
            const previewContainer = page_2.querySelector('.reply-preview-container'),
                previewText = page_2.querySelector('.reply-preview-text'),
                input = page_2.querySelector('.chat-input');
            if (previewContainer && previewText) {
                const single = previewContainer.classList.contains('im-reply-stage');
                const transcript = single && sourceMessage?.type === 'voice_message'
                    ? String(sourceMessage.transcript || sourceMessage.text || '').trim() : '';
                previewText.textContent = transcript || text_2;
                if (single) {
                    previewContainer.querySelector('bdi').textContent = window.imData.currentActiveFriend.nickname;
                }
                previewContainer.style.display = single ? 'flex' : 'block';
                if (previewText._replyScrolled) previewText.scrollTop = 0;
            }
            if (focus) input?.focus();
        }
    return true;
  }
    const reactionActions = { '❤️': 'heart', '👍': 'up', '👎': 'down', '哈哈': 'laugh', '‼️': '', '❓': 'custom' };
    let emojiPattern;
    try {
        emojiPattern = new RegExp('^\\p{RGI_Emoji}$', 'v');
    } catch {
        emojiPattern = /^(?:\p{Regional_Indicator}{2}|[#*0-9]\uFE0F?\u20E3|\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?(?:\u200D\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?)*)$/u;
    }
    function openReactionDialog(apply) {
        const dialog = document.createElement('dialog');
        dialog.className = 'im-emoji-dialog';
        dialog.setAttribute('aria-labelledby', 'im-emoji-title');
        dialog.innerHTML = '<form><div class="im-emoji-header">' +
            '<h2 id="im-emoji-title">Emoji</h2><button type="button" aria-label="关闭"><i class="fas fa-times"></i></button></div>' +
            '<label class="im-emoji-field"><input aria-label="Emoji" placeholder="e.g. 🤍" autocomplete="off" spellcheck="false"></label>' +
            '<div class="im-emoji-actions"><button type="button">cancel</button><button type="submit" disabled>Add</button></div></form>';
        const input = dialog.querySelector('input');
        const add = dialog.querySelector('[type="submit"]');
        let accepted = '';
        function validate() {
            const value = input.value.trim();
            if (!value || emojiPattern.test(value)) accepted = value;
            input.value = accepted;
            add.disabled = !accepted;
        }
        input.oninput = event => { if (!event.isComposing) validate(); };
        input.oncompositionend = validate;
        dialog.querySelectorAll('[type="button"]').forEach(button => button.onclick = () => dialog.close());
        dialog.querySelector('form').onsubmit = event => {
            event.preventDefault();
            validate();
            if (!accepted) return;
            dialog.close();
            apply(accepted);
        };
        dialog.onclose = () => dialog.remove();
        document.body.append(dialog);
        dialog.showModal();
    }
    function selectReaction(button) {
        const { currentActiveRow: row, currentActiveFriend: friend } = window.imData;
        const message = window.imChat.getContextMenuMessage(row, friend);
        const action = reactionActions[button.dataset.emoji];
        window.imChat.closeContextMenu();
        if (!message || action === undefined) return;
        const ref = { id: message.id || row.dataset.messageId, timestamp: message.timestamp || row.dataset.timestamp };
        async function apply(value) {
            if ((message.bubbleReaction || '') === value && (!value || message.bubbleReactionSource?.role === 'user')) return;
            const saved = await window.imApp.updateFriendMessage(friend.id, ref, target => {
                if (value) {
                    target.bubbleReaction = value;
                    target.bubbleReactionSource = { role: 'user' };
                } else {
                    delete target.bubbleReaction;
                    delete target.bubbleReactionSource;
                }
            }, { silent: true }).catch(() => false);
            if (!saved) return window.showToast?.('贴图保存失败');
            window.imChat.renderBubbleReaction(row, value);
            if (friend.type === 'group' && value) {
                await window.imChat.appendGroupReactionNotice(friend, message, value, { role: 'user' });
            }
        }
        if (action === 'custom') openReactionDialog(apply);
        else apply(action);
    }
  if (msgContextMenu) {
    msgContextMenu.addEventListener("click", async e_7 => {
      if (!window.imData.currentActiveRow) return;
            const menuItem = e_7.target.closest('.msg-menu-item');
      if (menuItem) {
                let action = menuItem.getAttribute('data-action');
                if (action.startsWith('voice-')) {
                    e_7.preventDefault(); e_7.stopPropagation();
                    if (action === 'voice-saved') return;
                    if (action === 'voice-more') {
                        document.getElementById('msg-context-voice-actions').style.display = 'none';
                        document.getElementById('msg-context-actions').style.display = 'flex';
                        requestAnimationFrame(() => window.imChat.fitContextMenuToViewport?.());
                        return;
                    }
                    const friend = window.imApp.getFriendById(window.imData.currentActiveFriend?.id) || window.imData.currentActiveFriend;
                    const id = window.imData.currentActiveRow?.getAttribute('data-message-id');
                    const message = friend?.messages?.find(m => String(m.id) === String(id));
                    if (!message || message.role !== 'assistant') return;
                    if (action === 'voice-tts') action = 'speak';
                    else {
                        if (menuItem.dataset.busy === 'true') return;
                        menuItem.dataset.busy = 'true'; menuItem.setAttribute('aria-busy', 'true');
                        try {
                            if (action === 'voice-reroll') {
                                await window.imVoiceMessageUI.regenerate(friend, message);
                                window.showToast?.('语音已重新生成');
                            } else if (action === 'voice-download') {
                                await window.imVoiceMessageAudio.download(friend, message);
                                await window.imVoiceMessageUI.inspect(friend, message);
                            }
                        } catch (error) {
                            window.imVoiceMessageUI.reportError(error);
                        } finally { delete menuItem.dataset.busy; menuItem.removeAttribute('aria-busy'); }
                        return;
                    }
                }
                if (['edit', 'translate', 'speak'].includes(action)) {
                    const rowId = window.imData.currentActiveRow?.getAttribute('data-message-id');
                    const message = (window.imData.currentActiveFriend?.messages || []).find(item => String(item.id) === String(rowId));
                    if (message?.type === 'file') { window.imChat.closeContextMenu(); return; }
                }
        if (action === "treasure") {
                    const row = window.imData.currentActiveRow, currentFriend = window.imData.currentActiveFriend;
                window.imChat.closeContextMenu();
          if (row && currentFriend) {
                        const liveFriend = window.imApp.getFriendById?.(currentFriend.id) || currentFriend;
            try {
              const cached = window.imChat.getContextMenuMessage(row,liveFriend);
              const messages = cached ? [cached] : window.treasureStore.resolveMessages(liveFriend, [{
id: row.getAttribute('data-message-id'),
timestamp: row.getAttribute('data-timestamp')
              }]);
                            const result = await window.treasureStore.save(liveFriend, messages, 'online');
                            window.showToast?.(result.duplicate ? '已在 Treasure 中' : '已收藏到 Treasure');
            } catch (error) { window.showToast?.(error.message || '收藏失败，请重试'); }
          }
          return;
        }
        if (action === "reply") {
          e_7.preventDefault(), e_7.stopPropagation(), prepareReply(window.imData.currentActiveRow, true), window.imChat.closeContextMenu();
          return;
        }
                if (action === 'select') {
                    if (window.imData.currentActiveRow) {
                        const row_4 = window.imData.currentActiveRow,
                            page_3 = handleAction_9(),
                            activeFriend_2 = window.imData.currentActiveFriend;
                        page_3 &&
                            activeFriend_2 &&
                            window.imChat.enterBatchSelectMode &&
                            window.imChat.enterBatchSelectMode(activeFriend_2, row_4, page_3);
                    }
                    window.imChat.closeContextMenu();
                    return;
                }
                if (action === 'forward') {
                    const currentActiveRow_70 = window.imData.currentActiveRow,
                        currentActiveFriend_71 = window.imData.currentActiveFriend;
                    if (currentActiveRow_70 && currentActiveFriend_71) {
                        const id_2 = currentActiveRow_70.getAttribute('data-message-id'),
                            timestamp_2 = currentActiveRow_70.getAttribute('data-timestamp'),
                            liveFriend_2 =
                                (window.imData.friends || []).find(
                                    (value_76) =>
                                        String(value_76.id) === String(currentActiveFriend_71.id),
                                ) || currentActiveFriend_71,
                            messages_2 = window.imApp.findForwardMessagesByDescriptors
                                ? window.imApp.findForwardMessagesByDescriptors(liveFriend_2, [
                                      {
                                          id: id_2,
                                          timestamp: timestamp_2,
                                      },
                                  ])
                                : [];
                        window.imChat.closeContextMenu();
                        window.imChat.openChatRecordForwardPicker?.(liveFriend_2, messages_2);
                    } else window.imChat.closeContextMenu();
                    return;
                }
        if (action === "more") {
                    const moreActions = document.getElementById('msg-context-more-actions'),
                        mainActions = document.getElementById('msg-context-actions');
          moreActions && mainActions && (mainActions.style.display = "none", moreActions.style.display = "flex", window.imChat.fitContextMenuToViewport?.());
          return;
        }
        if (action === "recall") {
                    const row_5 = window.imData.currentActiveRow,
                        activeFriend_3 = window.imData.currentActiveFriend;
                    if (!row_5 || !activeFriend_3) {
                        window.imChat.closeContextMenu();
                        return;
                    }
          const messageId_3 = row_5.getAttribute("data-message-id"),
            timestamp_3 = row_5.getAttribute("data-timestamp"),
            featureValue190 = row_5.closest(".ins-chat-messages"),
            liveFriend_3 = (window.imData.friends || []).find(value_86 => String(value_86.id) === String(activeFriend_3.id)) || activeFriend_3,
            targetMessage = window.imChat.getContextMenuMessage(row_5, liveFriend_3);
                window.imChat.closeContextMenu();
          if (!window.imApp?.isRecallableUserMessage?.(targetMessage)) {
                        if (window.showToast) window.showToast('这条消息不能撤回');
            return;
          }
          const recalledNotice = window.imApp.createRecalledNoticeMessage(targetMessage, {
              actorRole: "user",
                            actorName: window.userState?.name || 'User'
            }),
            saved = window.imApp.updateFriendMessage ? await window.imApp.updateFriendMessage(liveFriend_3.id, {
                                      id: messageId_3 || targetMessage.id || null,
                                      timestamp: timestamp_3 || targetMessage.timestamp || null
            }, storedMessage => {
              Object.keys(storedMessage).forEach(featureValue191 => delete storedMessage[featureValue191]), Object.assign(storedMessage, recalledNotice);
            }, {
              silent: true
            }) : false;
          if (!saved) {
                        if (window.showToast) window.showToast('撤回消息失败');
            return;
          }
          const featureValue192 = window.imApp.getFriendById ? window.imApp.getFriendById(liveFriend_3.id) || liveFriend_3 : liveFriend_3;
          if (featureValue190?.isConnected && window.imChat.rerenderChatContainer) {
            const featureValue193 = featureValue192.messages?.find(featureValue194 => String(featureValue194.id) === String(messageId_3));
            if (featureValue193) window.imChat.replaceMessageInContainer(featureValue192, featureValue190, featureValue193, {
              id: messageId_3
            }, {
              scroll: false
            });else window.imChat.rerenderChatContainer(featureValue192, featureValue190, {
              scroll: false
            });
          }
                    if (window.showToast) window.showToast('已撤回');
          return;
        }
        if (action === "delete") {
          const currentActiveRow_88 = window.imData.currentActiveRow,
            featureValue195 = window.imData.currentActiveFriend;
                window.imChat.closeContextMenu();
          if (currentActiveRow_88 && featureValue195) {
            const ts = currentActiveRow_88.getAttribute("data-timestamp"),
              messageId = currentActiveRow_88.getAttribute("data-message-id"),
              container = currentActiveRow_88.closest(".ins-chat-messages"),
              saved_2 = window.imApp.removeFriendMessages ? await window.imApp.removeFriendMessages(featureValue195.id, {
                id: messageId || null,
                timestamp: ts || null
              }, {
                silent: true
              }) : await commitMainFriendChange(featureValue195, targetFriend => {
                                          if (!Array.isArray(targetFriend.messages)) return;
                                          targetFriend.messages = targetFriend.messages.filter(
                                              (m) => {
                                                  if (!m) return false;
                                                  if (
                                                      messageId &&
                                                      String(m.id) === String(messageId)
                                                  )
                                                      return false;
                                                  if (ts && String(m.timestamp) === String(ts))
                                                      return false;
                                                  return true;
                                              },
                                          );
                                      }, {
                silent: true
              });
            if (!saved_2) {
                            if (window.showToast) window.showToast('删除消息失败');
              return;
            }
            if (container?.isConnected) {
                            const removed = window.imChat.removeMessageFromContainer
                                ? window.imChat.removeMessageFromContainer(
                                      container,
                                      {
                                          id: messageId || null,
                                          timestamp: ts || null,
                                      },
                                      {
                                          scroll: true,
                                      },
                                  )
                                : false;
              if (!removed && window.imChat.rerenderChatContainer) {
                const featureValue196 = window.imApp.getFriendById?.(featureValue195.id) || featureValue195;
                window.imChat.rerenderChatContainer(featureValue196, container, {
                  scroll: true
                });
              }
            }
                        if (window.showToast) window.showToast('已删除该消息');
          }
          return;
        } else {
          if (action === "copy") {
            const featureValue197 = window.imData.currentActiveRow,
              featureValue198 = window.imChat.getContextMenuMessage(featureValue197, window.imData.currentActiveFriend),
              featureValue199 = featureValue197?.querySelector(".chat-bubble");
                window.imChat.closeContextMenu();
            if (featureValue198?.type === "file") await window.imChat.copyFileText(featureValue198.fileData?.text || featureValue198.content);else featureValue199 && (await window.imChat.copyFileText(featureValue199.innerText || featureValue199.textContent));
            return;
          } else {
            if (action === "speak") {
              if (window.imData.currentActiveRow && window.imData.currentActiveFriend) {
                const row_6 = window.imData.currentActiveRow,
                  ts_3 = row_6.getAttribute("data-timestamp"),
                  messageId_4 = row_6.getAttribute("data-message-id"),
                  friendId = window.imData.currentActiveFriend.id,
                  liveFriend_4 = (window.imData.friends || []).find(value_51 => String(value_51.id) === String(friendId)) || window.imData.currentActiveFriend,
                  msg_2 = window.imChat.getContextMenuMessage(row_6, liveFriend_4);
                window.imChat.closeContextMenu();
                                if (
                                    row_6.classList.contains('user-row') &&
                                    (msg_2?.type === 'voice_message' ||
                                        row_6.querySelector('.voice-message-bubble'))
                                ) {
                                    window.imChat.closeContextMenu();
                                    return;
                                }
                                if (
                                    msg_2?.type === 'voice_message' &&
                                    window.imVoiceMessageAudio?.canManage?.(liveFriend_4, msg_2)
                                ) {
                                    window.imChat.closeContextMenu();
                                    try {
                                        const result = await window.imVoiceMessageUI.play(
                                            liveFriend_4,
                                            msg_2,
                                            {restart: true},
                                        );
                                        if (result?.readyForTap)
                                            window.showToast?.('语音已准备好，请再次点击播放');
                                    } catch (error) {
                                        console.error('Voice message playback failed', error);
                                        (!window.u2Api?.isRequestError?.(error) ||
                                            !window.u2Api.reportError(error, {
                                                operation: '语音生成',
                                            })) &&
                                            window.showToast?.(
                                                window.u2Tts?.getUserErrorMessage?.(error) ||
                                                    '语音播放失败',
                                            );
                                    }
                                    return;
                                }
                                const bubble_4 = row_6.querySelector('.chat-bubble');
                                let text_4 =
                                    msg_2?.type === 'voice_message'
                                        ? msg_2.transcript || msg_2.text || ''
                                        : msg_2 &&
                                          (msg_2.content || msg_2.text || msg_2.description || '');
                                if (!text_4 && bubble_4) {
                                    const clone_2 = bubble_4.cloneNode(true);
                                    clone_2
                                        .querySelectorAll(
                                            '.bubble-meta, .msg-translation, .msg-reply-quote, .bubble-reaction-icon',
                                        )
                                        .forEach((node_2) => node_2.remove());
                                    text_4 = clone_2.innerText || clone_2.textContent || '';
                                }
                                const ttsMessage = msg_2 || {
                                        role: row_6.classList.contains('user-row')
                                            ? 'user'
                                            : 'assistant',
                                        speaker: row_6.getAttribute('data-speaker') || '',
                                        speakerMemberId:
                                            row_6.getAttribute('data-speaker-member-id') || null,
                                    },
                                    ttsFriend = window.u2Tts?.resolveMessageTtsFriend
                                        ? window.u2Tts.resolveMessageTtsFriend(
                                              liveFriend_4,
                                              ttsMessage,
                                          )
                                        : liveFriend_4,
                                    canSpeakTts = window.u2Tts?.canSpeakForFriend
                                        ? window.u2Tts.canSpeakForFriend(ttsFriend)
                                        : true;
                                if (!canSpeakTts) {
                                    window.imChat.closeContextMenu();
                                    return;
                                }
                                try {
                                    if (
                                        !window.u2Tts ||
                                        typeof window.u2Tts.speakTextCached !== 'function'
                                    )
                                        throw new Error('TTS 未初始化');
                                    const cacheOwner =
                                            msg_2 && typeof msg_2 === 'object' ? msg_2 : {},
                                        voiceCacheEpoch = window.appStorage?.voiceCacheEpoch,
                                        audioUrl = await window.u2Tts.speakTextCached(
                                            text_4,
                                            ttsFriend,
                                            cacheOwner,
                                        );
                                    audioUrl &&
                                        msg_2 &&
                                        typeof msg_2 === 'object' &&
                                        !msg_2.ttsAudioUrl &&
                                        window.imApp?.updateFriendMessage &&
                                        (await window.imApp.updateFriendMessage(
                                            friendId,
                                            {
                                                id: msg_2.id || messageId_4 || null,
                                                timestamp: ts_3 || null,
                                            },
                                            (targetMsg) => {
                                                if (
                                                    targetMsg &&
                                                    voiceCacheEpoch ===
                                                        window.appStorage?.voiceCacheEpoch
                                                )
                                                    targetMsg.ttsAudioUrl = audioUrl;
                                            },
                                            {
                                                silent: true,
                                            },
                                        ));
                                } catch (error_2) {
                                    console.error('TTS speech failed', error_2);
                                    if (
                                        (!window.u2Api?.isRequestError?.(error_2) ||
                                            !window.u2Api.reportError(error_2, {
                                                operation: '语音生成',
                                            })) &&
                                        window.showToast
                                    )
                                        window.showToast(
                                            window.u2Tts?.getUserErrorMessage?.(error_2) ||
                                                '语音播放失败',
                                        );
                                }
              }
            } else {
              if (action === "translate") {
                const featureValue201 = window.imData.currentActiveRow,
                  featureValue202 = window.imData.currentActiveFriend,
                  featureValue203 = window.imChat.getContextMenuMessage(featureValue201, featureValue202);
                window.imChat.closeContextMenu();
                if (featureValue203?.type === "file") return;
                if (featureValue203?.translation) await featureValue126(featureValue202, featureValue201, featureValue203);else {
                  if (featureValue203) window.showToast?.("该消息无需翻译或暂无翻译");
                }
                return;
              } else {
                if (action === "edit") {
                  if (window.imData.currentActiveRow) {
                                        const currentActiveRow_131 = window.imData.currentActiveRow,
                                            attribute_132 =
                                                currentActiveRow_131.getAttribute('data-timestamp');
                    if (attribute_132 && window.imData.currentActiveFriend) {
                      const friendId_2 = window.imData.currentActiveFriend.id,
                        liveFriend_5 = (window.imData.friends || []).find(value_139 => String(value_139.id) === String(friendId_2)) || window.imData.currentActiveFriend,
                        attribute_135 = currentActiveRow_131.getAttribute("data-message-id"),
                        options_136 = {
                                                    id: attribute_135 || null,
                                                    timestamp: attribute_132 || null
                        },
                        message_138 = window.imChat.getContextMenuMessage(currentActiveRow_131, liveFriend_5);
                                            if (message_138 && message_138.type !== "file") {
                                                if (window.showCustomModal) {
                                                    const defaultValue_2 =
                                                            typeof message_138.translation ===
                                                                'string' &&
                                                            message_138.translation.trim()
                                                                ? message_138.translation
                                                                : typeof message_138.translationZh ===
                                                                        'string' &&
                                                                    message_138.translationZh.trim()
                                                                  ? message_138.translationZh
                                                                  : '',
                                                        value_142 = !!defaultValue_2;
                                                    window.showCustomModal({
                                                        type: 'prompt',
                                                        title: '编辑消息',
                                                        placeholder: '修改内容...',
                                                        multiline: true,
                                                        textareaLabel: value_142 ? '默认语言' : (typeof message_138.replyTo === 'string' && message_138.replyTo.trim()) ? '正文' : '',
                                                        quoteTextarea: (typeof message_138.replyTo === 'string' && message_138.replyTo.trim()) ? { defaultValue: message_138.replyTo } : null,
                                                        defaultValue: message_138.type === 'voice_message'
                                                            ? message_138.transcript || message_138.text || ''
                                                            : message_138.content || '',
                                                        secondaryTextarea: value_142
                                                            ? {
                                                                  label: '翻译',
                                                                  defaultValue: defaultValue_2,
                                                                  placeholder:
                                                                      '修改翻译（留空将清除）',
                                                              }
                                                            : null,
                                                        confirmText: '保存',
                                                        confirmTone: 'dark',
                                                        onConfirm: async (
                                                            value_143,
                                                            value_144 = {},
                                                        ) => {
                                                            if (
                                                                value_143 !== null &&
                                                                value_143.trim() !== ''
                                                            ) {
                                                                const applyQuote = message => {
                                                                    if (typeof value_144.quoteValue !== 'string') return;
                                                                    const quote = value_144.quoteValue.trim();
                                                                    if (quote) message.replyTo = quote;
                                                                    else { delete message.replyTo; delete message.replyToMessageId; }
                                                                };
                                                                const content_2 = value_143.trim(),
                                                                    value_146 = value_142
                                                                        ? String(
                                                                              value_144.secondaryValue ||
                                                                                  '',
                                                                          ).trim()
                                                                        : null,
                                                                    previousAudioAssetId = message_138.type === "voice_message" ? message_138.ttsAudioAssetId : "",
                                                                    saved_4 = window.imApp
                                                                        .updateFriendMessage
                                                                        ? await window.imApp.updateFriendMessage(
                                                                              friendId_2,
                                                                              {
                                                                                  id:
                                                                                      message_138.id ||
                                                                                      attribute_135 ||
                                                                                      null,
                                                                                  timestamp:
                                                                                      message_138.timestamp ||
                                                                                      attribute_132 ||
                                                                                      null,
                                                                              },
                                                                              (message_149) => {
                                                                                  if (!message_149)
                                                                                      return;
                                                                                  if (message_149.type === "voice_message") window.imVoiceMessageAudio.applyTextEdit(message_149, content_2);
                                                                                  else message_149.content = content_2;
                                                                            applyQuote(message_149);
                                                                                  value_142 &&
                                                                                      ((message_149.translation =
                                                                                          value_146),
                                                                                      Object.prototype.hasOwnProperty.call(
                                                                                          message_149,
                                                                                          'translationZh',
                                                                                      ) &&
                                                                                          (message_149.translationZh =
                                                                                              value_146));
                                                                              },
                                                                              {
                                                                                  silent: true,
                                                                              },
                                                                          )
                                                                        : await commitMainFriendChange(
                                                                              liveFriend_5,
                                                                              (value_150) => {
                                                                                  if (
                                                                                      !Array.isArray(
                                                                                          value_150.messages,
                                                                                      )
                                                                                  )
                                                                                      return;
                                                                                  const result_151 =
                                                                                      value_150.messages.find(
                                                                                          message_152 => attribute_135 ? String(message_152.id) === String(attribute_135) : String(message_152.timestamp) === String(attribute_132),
                                                                                      );
                                                                                  if (!result_151)
                                                                                      return;
                                                                                  if (result_151.type === "voice_message") window.imVoiceMessageAudio.applyTextEdit(result_151, content_2);
                                                                                  else result_151.content = content_2;
                                                                            applyQuote(result_151);
                                                                                  value_142 &&
                                                                                      ((result_151.translation =
                                                                                          value_146),
                                                                                      Object.prototype.hasOwnProperty.call(
                                                                                          result_151,
                                                                                          'translationZh',
                                                                                      ) &&
                                                                                          (result_151.translationZh =
                                                                                              value_146));
                                                                              },
                                                                              {
                                                                                  silent: true,
                                                                              },
                                                                          );
                                                                if (!saved_4) {
                                                                    if (window.showToast)
                                                                        window.showToast(
                                                                            '消息保存失败',
                                                                        );
                                                                    return;
                                                                }
                                                                if (message_138.type === "voice_message") {
                                                                    window.imVoiceMessageAudio.invalidate(liveFriend_5, message_138, previousAudioAssetId);
                                                                }
                                                                const container_2 =
                                                                    currentActiveRow_131.closest(
                                                                        '.ins-chat-messages',
                                                                    );
                                                                if (
                                                                    container_2 &&
                                                                    window.imChat
                                                                        .rerenderChatContainer
                                                                ) {
                                                                    const updatedFriend_2 =
                                                                        (
                                                                            window.imData.friends ||
                                                                            []
                                                                        ).find(
                                                                            (f) =>
                                                                                String(f.id) ===
                                                                                String(friendId_2),
                                                                        ) || liveFriend_5;
                                                                    const updated = updatedFriend_2.messages?.find(message => String(message.id) === String(message_138.id || attribute_135));
                                                                    if (updated) {
                                                                        window.imChat.replaceMessageInContainer(updatedFriend_2, container_2, updated, { id: updated.id }, { scroll: false });
                                                                    } else {
                                                                        window.imChat.rerenderChatContainer(updatedFriend_2, container_2, { scroll: false });
                                                                    }
                                                                }
                                                            }
                                                        },
                                                    });
                                                }
                                            }
                    }
                  }
                window.imChat.closeContextMenu();
                  return;
                } else {
                                    if (window.showToast) window.showToast(action + ' 功能未实现');
                                }
              }
            }
          }
        }
                window.imChat.closeContextMenu();
        return;
      }
      const reaction = e_7.target.closest('.msg-reaction');
      if (reaction) selectReaction(reaction);
    });
  }
    window.imApp.updateChatsView = window.imChat.updateChatsView;
    window.imApp.renderChatsList = window.imChat.renderChatsList;
    window.imApp.openChatTab = window.imChat.openChatTab;
    window.imApp.scrollToBottom = window.imChat.scrollToBottom;
    window.imApp.renderTimestamp = window.imChat.renderTimestamp;
    window.imApp.renderMomentForwardBubble = window.imChat.renderMomentForwardBubble;
    window.imApp.renderImageBubble = window.imChat.renderImageBubble;
    window.imApp.renderPayTransferBubble = window.imChat.renderPayTransferBubble;
    window.imApp.openAttachmentSheet = window.imChat.openAttachmentSheet;
    window.imApp.showBannerNotification = window.showBannerNotification;
});
