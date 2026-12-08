(() => {
    'use strict';

    window.imChat = window.imChat || {};
    const template = window.imApp.groupStatusXTemplate;
    const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    const dateFormat = new Intl.DateTimeFormat('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' });
    const defaultAvatar = 'assets/imessage/default-char-avatar.jpg';
    const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    })[char]);
    const handle = value => String(value ?? '').trim().replace(/^@+/, '');
    const memberName = member => member.nickname || member.realName || '群成员';
    function translation(value) {
        const text = String(value ?? '').trim();
        return /^(?:无|没有|无译文|none|null|n\/?a|[-—])$/i.test(text.replace(/[。，.,!！?？\s]/g, '')) ? '' : text;
    }
    let svgSequence = 0;

    function getHistory(group, member) {
        const memberId = String(member.id);
        const roster = window.imChat.getGroupMemberFriends(group);
        const history = (group.messages || []).filter(message => {
            if (message.role !== 'assistant' || typeof message.thought !== 'string' || !message.thought.trim() || message.id == null) return false;
            if (message.speakerMemberId != null && String(message.speakerMemberId).trim()) return String(message.speakerMemberId) === memberId;
            const speaker = roster.find(item => item.nickname === message.speaker || item.realName === message.speaker);
            return String(speaker?.id ?? '') === memberId;
        }).map(message => ({
            id: String(message.id),
            thought: message.thought.trim(),
            createdAt: Number(message.timestamp) || 0,
        })).reverse();
        const profile = group.memberProfiles?.[memberId];
        const latest = typeof profile?.thought === 'string' ? profile.thought.trim() : '';
        if (latest && !history.some(item => item.thought === latest)) {
            history.unshift({ id: 'member-latest:' + memberId, thought: latest, createdAt: Number(profile.updatedAt) || 0 });
        }
        return history.sort((a, b) => b.createdAt - a.createdAt);
    }

    function renderCard(group, member, snapshot, emptyText = '暂无心声') {
        const parsed = template.parse(snapshot?.thought || '');
        const values = parsed || {};
        const profile = group.memberProfiles?.[member.id]?.statusXProfile;
        const authorHandle = handle(profile?.handle || values.id);
        const createdAt = new Date(snapshot?.createdAt || 0);
        const hasTime = !!snapshot?.createdAt && Number.isFinite(createdAt.getTime());
        const data = {
            ...values,
            m: parsed ? values.m || '心声正文缺失' : snapshot?.thought || emptyText,
            t1: translation(values.t1),
            t2: translation(values.t2),
            xAvatar: member.avatarUrl || defaultAvatar,
            xSurfaceName: profile?.name || memberName(member),
            xSurfaceHandle: authorHandle ? '@' + authorHandle : '',
            xPostedAt: hasTime ? timeFormat.format(createdAt) + ' · ' + dateFormat.format(createdAt) : '—',
            xIconId: 'group-status-x-' + ++svgSequence,
        };
        const roster = new Map(window.imChat.getGroupMemberFriends(group).map(item => [String(item.id), item]));
        const used = new Set([String(member.id)]);
        const comments = new Set();
        for (const index of [1, 2, 3]) {
            const id = values['u' + index];
            const commenter = roster.get(id);
            const text = values['c' + index]?.trim();
            if (!commenter || used.has(id) || !text) continue;
            used.add(id);
            comments.add(String(index));
            data['commentAvatar' + index] = commenter.avatarUrl || defaultAvatar;
            data['commentName' + index] = memberName(commenter);
            data['i' + index] = handle(values['i' + index]) || handle(commenter.nickname || commenter.id);
            data['tc' + index] = translation(values['tc' + index]);
        }
        if (comments.has('1') && values.c_r?.trim()) comments.add('reply');

        const wrapper = document.createElement('template');
        wrapper.innerHTML = window.imApp.sanitizeHtmlTemplate(template.html.replace(/\{\{(\w+)\}\}/g, (_, key) =>
            escape(Object.hasOwn(data, key) ? data[key] : '')));
        wrapper.content.querySelectorAll('[data-group-comment]').forEach(row => {
            if (!comments.has(row.dataset.groupComment)) row.remove();
        });
        if (comments.has('reply')) wrapper.content.querySelector('.tw-thread-line').hidden = false;
        if (!snapshot) {
            wrapper.content.querySelector('.tw-follow-btn').disabled = true;
            wrapper.content.querySelectorAll('.tw-char-avatar-btn').forEach(avatar => {
                avatar.removeAttribute('role');
                avatar.removeAttribute('tabindex');
                avatar.removeAttribute('aria-label');
            });
        }
        return '<div class="chat-profile-panel-card is-status-template-card is-group-status-x-card">' + wrapper.innerHTML + '</div>';
    }

    function bindPaging(swiper, initialPage, length, selectPage) {
        if (length < 2) return;
        swiper.scrollTo({ left: initialPage * swiper.clientWidth, behavior: 'instant' });
        swiper.tabIndex = 0;
        swiper.setAttribute('aria-label', '左右翻阅状态');
        const finishScroll = () => {
            if (!swiper.isConnected || !swiper.clientWidth) return;
            const direction = Math.round(swiper.scrollLeft / swiper.clientWidth) - initialPage;
            if (direction) selectPage(direction, document.activeElement === swiper);
        };
        if ('onscrollend' in swiper) swiper.addEventListener('scrollend', finishScroll);
        else {
            let timer;
            let touching = false;
            const settle = () => {
                clearTimeout(timer);
                if (!touching) timer = setTimeout(finishScroll, 140);
            };
            swiper.addEventListener('scroll', settle, { passive: true });
            swiper.addEventListener('touchstart', () => {
                touching = true;
                settle();
            }, { passive: true });
            for (const type of ['touchend', 'touchcancel']) {
                swiper.addEventListener(type, event => {
                    touching = event.touches.length > 0;
                    settle();
                }, { passive: true });
            }
        }
        swiper.addEventListener('keydown', event => {
            if (event.target !== swiper || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
            event.preventDefault();
            swiper.scrollTo({ left: (initialPage + (event.key === 'ArrowLeft' ? -1 : 1)) * swiper.clientWidth, behavior: 'smooth' });
        });
    }

    function editHistory(group, member, updates) {
        return window.imApp.commitScopedFriendChange(group.id, target => {
            const history = getHistory(target, member);
            const statusIds = new Set(history.map(item => item.id));
            for (const message of target.messages || []) {
                const id = String(message.id);
                if (updates.has(id) && statusIds.has(id)) {
                    const thought = updates.get(id);
                    if (thought) message.thought = thought;
                    else delete message.thought;
                }
            }
            const next = history.map(item => ({
                ...item,
                thought: updates.has(item.id) ? updates.get(item.id) : item.thought,
            })).find(item => item.thought);
            target.memberProfiles ??= {};
            const profile = target.memberProfiles[member.id] ??= {};
            profile.thought = next?.thought || '';
            profile.updatedAt = next?.createdAt || 0;
        }, { silent: true, includeMessages: true });
    }

    function showPanel(group, member, messageId, chatPage) {
        document.getElementById('group-status-x-overlay')?.remove();
        const panel = document.createElement('div');
        panel.id = 'group-status-x-overlay';
        panel.className = 'chat-profile-panel-overlay is-group-status-x-overlay';
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', '群聊成员心声');
        panel.style.display = 'flex';
        chatPage.appendChild(panel);
        const currentGroup = () => window.imApp.getFriendById(group.id) || group;
        const currentMember = () => window.imApp.getFriendById(member.id) || member;
        const getInitialIndex = () => Math.max(0, getHistory(currentGroup(), currentMember()).findIndex(item => item.id === String(messageId)));
        let index = getInitialIndex();
        let loadingHistory = currentGroup().messagesLoaded !== true;
        let selection = null;
        let saving = false;
        let closing = false;
        const close = () => {
            if (closing) return;
            closing = true;
            panel.classList.remove('active');
            setTimeout(() => panel.remove(), 220);
        };
        panel.addEventListener('click', event => {
            if (event.target === panel || event.target.matches('.chat-profile-panel-layout, .chat-profile-status-swiper, .chat-profile-status-slide')) close();
        });
        panel.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !event.defaultPrevented) close();
        });

        const render = (translated = false) => {
            if (!panel.isConnected || closing) return;
            const author = currentMember();
            const targetGroup = currentGroup();
            const history = getHistory(targetGroup, author);
            index = Math.max(0, Math.min(index, history.length - 1));
            const snapshot = history[index];
            const choosing = Boolean(selection && snapshot);
            const slide = (item, direction = '') => {
                const card = renderCard(targetGroup, author, item, loadingHistory ? '正在读取心声…' : '暂无心声');
                const chosen = choosing && selection.has(item.id);
                const contents = choosing
                    ? `<div class="chat-profile-status-selection-card is-group-status-x-card">
                         ${card}<button type="button" class="chat-profile-status-check" aria-label="选择这条心声" aria-pressed="${chosen}"><i class="${chosen ? 'fas fa-check-circle' : 'far fa-circle'}" aria-hidden="true"></i></button>
                       </div>`
                    : card;
                return `<div class="chat-profile-status-slide"${direction ? ` data-direction="${direction}" inert aria-hidden="true"` : ''}>${contents}</div>`;
            };
            panel.innerHTML = `
                <div class="chat-profile-panel-layout"><div class="chat-profile-status-swiper">
                    ${slide(snapshot)}
                    ${!loadingHistory && history[index + 1] ? slide(history[index + 1], 'older') : ''}
                    ${!loadingHistory && history[index - 1] ? slide(history[index - 1], 'newer') : ''}
                </div></div>
                ${loadingHistory ? '<div class="chat-profile-panel-page-indicator" role="status">正在读取历史…</div>' : choosing ? `<div class="chat-profile-status-delete-bar" role="group" aria-label="删除心声">
                    <button type="button" data-action="cancel-status-deletion">取消</button>
                    <span role="status">已选 ${selection.size} 项</span>
                    <div class="chat-profile-status-delete-actions">
                        <button type="button" data-action="select-all">全选</button>
                        <button type="button" data-action="confirm-status-deletion"${selection.size ? '' : ' disabled'}>删除</button>
                    </div>
                </div>` : snapshot ? `
                <div class="chat-profile-status-actions">
                    <div class="chat-profile-status-action-items" role="group" aria-label="状态操作" inert>
                        <button type="button" class="chat-profile-panel-action-btn" data-action="edit" aria-label="编辑状态"><i class="fas fa-pen"></i></button>
                        <button type="button" class="chat-profile-panel-action-btn" data-action="favorite" aria-label="收藏到 Treasure"><i class="far fa-bookmark"></i></button>
                        <button type="button" class="chat-profile-panel-action-btn is-danger" data-action="delete" aria-label="删除状态"><i class="fas fa-trash-alt"></i></button>
                    </div>
                    <button type="button" class="chat-profile-status-action-toggle" aria-label="展开状态操作" aria-expanded="false"></button>
                </div>
                <div class="chat-profile-panel-page-indicator" role="status">${index + 1} / ${history.length}</div>` : ''}
            `;
            const swiper = panel.querySelector('.chat-profile-status-swiper');
            const currentSlide = swiper.querySelector('.chat-profile-status-slide:not([data-direction])');
            const card = currentSlide.querySelector('.im-group-status-x');
            if (!loadingHistory) bindPaging(swiper, history[index + 1] ? 1 : 0, history.length, (direction, restoreFocus) => {
                if (saving || currentSlide.querySelector('.chat-profile-status-edit-overlay.active') || !card.querySelector('.tw-user-modal').hidden) return;
                const nextIndex = index - direction;
                if (nextIndex < 0 || nextIndex >= history.length) return;
                index = nextIndex;
                render();
                if (restoreFocus) panel.querySelector('.chat-profile-status-swiper').focus({ preventScroll: true });
            });
            const action = (name, callback) => panel.querySelector('[data-action="' + name + '"]')?.addEventListener('click', callback);
            card.querySelector('.tw-back').addEventListener('click', close);
            const follow = card.querySelector('.tw-follow-btn');
            if (translated && snapshot) {
                card.classList.add('tw-show-translation');
                follow.setAttribute('aria-pressed', 'true');
            }
            follow.addEventListener('click', () => follow.setAttribute('aria-pressed', String(card.classList.toggle('tw-show-translation'))));
            if (!snapshot || loadingHistory) return;
            if (choosing) {
                currentSlide.querySelector('.chat-profile-panel-card').inert = true;
                currentSlide.querySelector('.chat-profile-status-check').addEventListener('click', () => {
                    if (selection.has(snapshot.id)) selection.delete(snapshot.id);
                    else selection.add(snapshot.id);
                    render();
                    panel.querySelector('.chat-profile-status-slide:not([data-direction]) .chat-profile-status-check')?.focus();
                });
                action('cancel-status-deletion', () => { selection = null; render(); });
                action('select-all', () => { selection = new Set(history.map(item => item.id)); render(); });
                action('confirm-status-deletion', () => {
                    const ids = [...selection];
                    window.showCustomModal({
                        title: '删除状态',
                        message: `确定删除选中的 ${ids.length} 条心声吗？`,
                        confirmText: '删除',
                        cancelText: '取消',
                        isDestructive: true,
                        onConfirm: async () => {
                            if (saving) return;
                            saving = true;
                            const saved = await editHistory(currentGroup(), currentMember(), new Map(ids.map(id => [id, ''])));
                            saving = false;
                            if (saved) {
                                index = history.slice(0, index).filter(item => !ids.includes(item.id)).length;
                                selection = null;
                                render();
                            }
                            window.showToast?.(saved ? '状态已删除' : '状态删除失败');
                        },
                    });
                });
                return;
            }

            const toggle = panel.querySelector('.chat-profile-status-action-toggle');
            const items = panel.querySelector('.chat-profile-status-action-items');
            const expand = expanded => {
                if (!expanded && items.contains(document.activeElement)) toggle.focus({ preventScroll: true });
                items.inert = !expanded;
                toggle.setAttribute('aria-expanded', String(expanded));
                toggle.setAttribute('aria-label', expanded ? '收起状态操作' : '展开状态操作');
            };
            toggle.addEventListener('click', event => {
                event.stopPropagation();
                expand(items.inert);
            });
            const statusAction = (name, callback) => action(name, event => {
                event.stopPropagation();
                expand(false);
                callback();
            });
            statusAction('delete', () => { selection = new Set(); render(); });
            const favorite = panel.querySelector('[data-action="favorite"]');
            window.treasureStore?.syncStatusButton(favorite, targetGroup, snapshot);
            statusAction('favorite', async () => {
                if (saving || !window.treasureStore) return;
                saving = true;
                try {
                    const presentation = renderCard(currentGroup(), currentMember(), snapshot);
                    const result = await window.treasureStore.toggleStatus(currentGroup(), snapshot, { html: presentation });
                    if (favorite.isConnected) window.treasureStore.syncStatusButton(favorite, currentGroup(), snapshot);
                    window.showToast?.(result.removed ? '已取消收藏' : '已收藏到 Treasure');
                } catch (error) {
                    window.showToast?.(error.message || '收藏失败，请重试');
                } finally {
                    saving = false;
                }
            });
            statusAction('edit', () => {
                const editor = document.createElement('div');
                editor.className = 'chat-profile-status-edit-overlay active';
                editor.style.display = 'flex';
                editor.innerHTML = `<form class="chat-profile-status-edit-card">
                    <div class="chat-profile-status-edit-title">编辑状态</div>
                    <label>状态内容<textarea name="thought" rows="6" required></textarea></label>
                    <div class="chat-profile-status-edit-actions">
                        <button type="button" data-cancel>取消</button><button type="submit" class="is-primary">保存</button>
                    </div>
                </form>`;
                currentSlide.querySelector('.chat-profile-panel-card').appendChild(editor);
                const form = editor.querySelector('form');
                const input = form.elements.namedItem('thought');
                input.value = snapshot.thought;
                input.focus({ preventScroll: true });
                editor.querySelector('[data-cancel]').addEventListener('click', () => editor.remove());
                editor.addEventListener('click', event => { if (event.target === editor) editor.remove(); });
                editor.addEventListener('keydown', event => {
                    if (event.key === 'Escape') {
                        event.preventDefault();
                        editor.remove();
                    }
                });
                form.addEventListener('submit', async event => {
                    event.preventDefault();
                    const thought = input.value.trim();
                    if (saving || !thought) return;
                    if (template.parse(snapshot.thought)?.m && !template.parse(thought)?.m) {
                        window.showToast?.('状态内容格式无效');
                        return;
                    }
                    saving = true;
                    const saved = await editHistory(currentGroup(), currentMember(), new Map([[snapshot.id, thought]]));
                    saving = false;
                    if (saved) render();
                    window.showToast?.(saved ? '状态已更新' : '状态更新失败');
                });
            });
            bindAuthorProfile(card, targetGroup, author, render);
        };
        render();
        requestAnimationFrame(() => { if (!closing) panel.classList.add('active'); });
        if (loadingHistory) {
            window.imApp.ensureFriendMessagesLoaded(group.id, { hydrateAssets: false }).then(() => {
                const translated = !!panel.querySelector('.im-group-status-x.tw-show-translation');
                loadingHistory = false;
                index = getInitialIndex();
                render(translated);
            });
        }
    }

    function bindAuthorProfile(card, group, author, render) {
        const modal = card.querySelector('.tw-user-modal');
        const form = modal.querySelector('form');
        const name = form.elements.namedItem('name');
        const userHandle = form.elements.namedItem('handle');
        const save = form.querySelector('.tw-user-save');
        let trigger;
        const close = () => {
            modal.hidden = true;
            trigger?.focus({ preventScroll: true });
        };
        const open = avatar => {
            trigger = avatar;
            const latest = window.imApp.getFriendById(group.id) || group;
            const profile = latest.memberProfiles?.[author.id]?.statusXProfile;
            name.value = profile?.name || '';
            userHandle.value = profile?.handle || '';
            modal.hidden = false;
            form.focus({ preventScroll: true });
        };
        card.querySelectorAll('.tw-char-avatar-btn').forEach(avatar => {
            avatar.addEventListener('click', () => open(avatar));
            avatar.addEventListener('keydown', event => {
                if (!['Enter', ' '].includes(event.key)) return;
                event.preventDefault();
                open(avatar);
            });
        });
        form.querySelector('.tw-user-cancel').addEventListener('click', close);
        modal.addEventListener('click', event => { if (event.target === modal) close(); });
        modal.addEventListener('keydown', event => {
            if (event.key !== 'Escape') return;
            event.preventDefault();
            close();
        });
        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (save.disabled) return;
            save.disabled = true;
            const alias = { name: name.value.trim(), handle: handle(userHandle.value).replace(/[^a-zA-Z0-9_]/g, '') };
            if (alias.name && !alias.handle) alias.handle = 'user' + Math.floor(1000 + Math.random() * 9000);
            const saved = await window.imApp.commitScopedFriendChange(group.id, target => {
                target.memberProfiles ??= {};
                const profile = target.memberProfiles[author.id] ??= {};
                profile.statusXProfile = alias;
            }, { metaOnly: true, silent: true });
            save.disabled = false;
            if (saved) render();
            else window.showToast?.('保存失败，请重试');
        });
    }

    window.imChat.showGroupMemberProfileCard = (member, chatPage, group, messageId) => {
        if (!member || !chatPage || group?.type !== 'group') return;
        if (!chatPage.isConnected || String(window.imData.currentActiveFriend?.id) !== String(group.id)) return;
        showPanel(window.imApp.getFriendById(group.id) || group, member, messageId, chatPage);
    };
})();
