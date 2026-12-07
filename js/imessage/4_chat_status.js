(
    window.u2OnStorageReady ||
    ((callback) => document.addEventListener('DOMContentLoaded', callback))
)(() => {
    window.imChat = window.imChat || {};
    const statusDeleteStyles = document.createElement('style');
    statusDeleteStyles.textContent = `
        .chat-profile-status-selection-card {
            position: relative;
            width: var(--chat-profile-status-card-width, 100%);
        }

        .chat-profile-status-check {
            position: absolute;
            top: -10px;
            right: -10px;
            z-index: 2;
            display: grid;
            place-items: center;
            width: 26px;
            height: 26px;
            padding: 0;
            border: 0;
            background: transparent;
            color: #c7c7cc;
            font-size: 22px;
            cursor: pointer;
            touch-action: manipulation;
        }

        .chat-profile-status-check[aria-pressed="true"] {
            color: #111;
        }

        .chat-profile-status-check[aria-pressed="true"]::before {
            content: "";
            grid-area: 1 / 1;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            background: #fff;
        }

        .chat-profile-status-check > i {
            grid-area: 1 / 1;
            z-index: 1;
        }

        .chat-profile-status-delete-bar {
            position: absolute;
            inset: auto 0 0;
            z-index: 102;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            min-height: 46px;
            padding: 6px 14px max(10px, env(safe-area-inset-bottom, 0px));
            color: #111;
            font-size: 16px;
            font-weight: 600;
        }

        .chat-profile-status-delete-actions {
            display: flex;
            align-items: center;
            gap: 16px;
        }

        .chat-profile-status-delete-bar button {
            padding: 5px;
            border: 0;
            color: inherit;
            background: transparent;
            font: inherit;
            cursor: pointer;
            white-space: nowrap;
        }

        .chat-profile-status-delete-bar [data-action="cancel-status-deletion"] {
            font-weight: 500;
        }

        .chat-profile-status-delete-bar [data-action="confirm-status-deletion"] {
            color: #ff3b30;
            -webkit-text-fill-color: #ff3b30;
        }

        .chat-profile-status-delete-bar button:disabled {
            opacity: 0.4;
            cursor: default;
        }

        .chat-profile-status-slide[data-direction] > .chat-profile-status-selection-card {
            position: absolute;
            top: 0;
            content-visibility: auto;
        }

        .chat-profile-status-slide > .chat-profile-status-selection-card.is-status-story-card {
            --chat-profile-status-card-width: min(86.07%, 380px, 39.62dvh, calc((94.508dvh - 121px) * 346 / 680));
        }

        .chat-profile-status-delete-bar [data-action="confirm-status-deletion"]:disabled {
            opacity: 1;
        }
    `;
    document.head.appendChild(statusDeleteStyles);
    const statusInstagramStyles = document.createElement('style');
    statusInstagramStyles.textContent = `
        .is-status-instagram-overlay .chat-profile-status-swiper {
            overflow-anchor: none;
        }
        .is-status-instagram-overlay .chat-profile-status-slide[data-direction] {
            contain: paint;
        }
        .chat-profile-status-slide > .is-status-instagram-card {
            --chat-profile-status-card-width: min(89.444%, 440px);
        }
        .im-status-instagram {
            container-type: inline-size;
        }
    `;
    document.head.appendChild(statusInstagramStyles);
    const instagramCoverOperations = new Set();
    const instagramDateFormat = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric' });
    function updateInstagramCover(card, url) {
        const image = card.querySelector('[data-instagram-cover]');
        const placeholder = card.querySelector('[data-instagram-placeholder]');
        if (image) {
            if (url) image.src = url;
            else image.removeAttribute('src');
            image.style.display = url ? 'block' : 'none';
        }
        if (placeholder) placeholder.style.display = url ? 'none' : 'grid';
    }
    function bindStatusInstagram(friend, panel, card, empty = false) {
        const friendId = String(friend.id);
        const coverButton = card.querySelector('[data-instagram-action="cover"]');
        const resetButton = card.querySelector('[data-instagram-action="reset"]');
        const translate = card.querySelector('[data-instagram-action="translate"]');
        card.querySelector('[data-instagram-action="close"]')?.addEventListener('click', event => {
            event.stopPropagation();
            window.imChat.hideProfilePanel(friendId, panel);
        });
        if (empty) {
            if (coverButton) coverButton.disabled = true;
            if (resetButton) resetButton.disabled = true;
            if (translate) translate.parentElement.style.display = 'none';
            const emptyDate = card.querySelector('.im-status-instagram-text > :empty');
            if (emptyDate) emptyDate.style.display = 'none';
            return;
        }
        const setLanguage = (language) => {
            card.querySelectorAll('[data-instagram-language]').forEach(text => {
                text.hidden = text.dataset.instagramLanguage !== language;
            });
            if (translate) {
                translate.textContent = language === 'zh' ? 'See original' : 'See translation';
                translate.setAttribute('aria-pressed', String(language === 'zh'));
            }
        };
        setLanguage('en');
        translate?.addEventListener('click', () => {
            setLanguage(translate.getAttribute('aria-pressed') === 'true' ? 'en' : 'zh');
        });
        const updateCover = async file => {
            if (instagramCoverOperations.has(friendId)) return;
            instagramCoverOperations.add(friendId);
            try {
                const url = file ? await window.imApp.compressImageFile(file, {
                    maxWidth: 1200,
                    maxHeight: 2160,
                    quality: 0.82,
                    mimeType: 'image/jpeg',
                }) : '';
                if (file && !url) throw new Error('Empty cover image');
                const saved = await commitStatusFriendChange(friendId, target => {
                    target.statusInstagramCoverUrl = url;
                }, { silent: true, syncSettings: true });
                if (!saved) throw new Error('Cover save failed');
                panel.querySelectorAll('.im-status-instagram').forEach(rendered => updateInstagramCover(rendered, url));
                if (!file) window.showToast?.('Background reset');
            } catch (error) {
                console.error('Failed to save status cover', error);
                window.showToast?.('背景保存失败，请重试');
            } finally {
                instagramCoverOperations.delete(friendId);
            }
        };
        coverButton?.addEventListener('click', () => {
            if (instagramCoverOperations.has(friendId)) return;
            coverButton.parentElement.querySelector('input[type=file]')?.remove();
            const picker = document.createElement('input');
            picker.type = 'file';
            picker.accept = 'image/*';
            picker.hidden = true;
            coverButton.after(picker);
            picker.addEventListener('cancel', () => picker.remove(), { once: true });
            picker.addEventListener('change', () => {
                const file = picker.files?.[0];
                picker.remove();
                if (file) void updateCover(file);
            }, { once: true });
            picker.click();
        });
        resetButton?.addEventListener('click', () => void updateCover());
    }
    let nextStatusXIconId = 0;
    function formatStatusXHandle(value) {
        const handle = String(value || '').trim().replace(/^@+/, '');
        return handle ? '@' + handle : '';
    }
    const statusXTimeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    const statusXDateFormat = new Intl.DateTimeFormat('en-US', { month: 'numeric', day: 'numeric', year: '2-digit' });
    function getStatusXIdentity(friend, world, generatedHandle = '') {
        const alias = friend?.statusXProfiles?.[world];
        return {
            name: alias?.name || (world === 'inner' ? '404' : friend?.nickname || friend?.realName || 'Char'),
            handle: formatStatusXHandle(alias?.handle || (world === 'inner' ? '404' : generatedHandle)),
        };
    }
    function getStatusXTemplateValues(groups, { friend, date }) {
        const generatedHandle = formatStatusXHandle(groups.id);
        const surface = getStatusXIdentity(friend, 'surface', generatedHandle);
        const inner = getStatusXIdentity(friend, 'inner');
        const values = {
            xSurfaceName: surface.name,
            xSurfaceHandle: surface.handle,
            xSurfaceGeneratedHandle: generatedHandle,
            xPostedAt: date ? statusXTimeFormat.format(date) + ' · ' + statusXDateFormat.format(date) : '—',
            xInnerName: inner.name,
            xInnerHandle: inner.handle,
            xAvatar: friend?.avatarUrl || 'assets/imessage/default-char-avatar.jpg',
            xIconId: 'status-x-' + ++nextStatusXIconId,
        };
        for (const [key, raw] of Object.entries(groups)) {
            const text = String(raw || '').trim();
            const field = key.replace(/^n_/, '');
            if (field.startsWith('tm')) {
                if (text === '刚刚') values[key] = 'just now';
                else values[key] = text.replace(/^(\d+)\s*(分钟|小时|天)前$/, (_, count, unit) =>
                    count + ({ 分钟: 'm', 小时: 'h', 天: 'd' })[unit] + ' ago');
            } else if (/^(?:t[12]|tc[1-3])$/.test(field)) {
                values[key] = /^(?:无|没有|none|null|[-—])$/i.test(text.replace(/[。，.,!！?？\s]/g, '')) ? '' : text;
            } else if (/^i[1-3]$/.test(field)) {
                values[key] = text.replace(/^@+/, '');
            }
        }
        return values;
    }
    function bindStatusX(friend, panel, card) {
        const surface = card.querySelector('[data-tw-world="surface"]');
        const inner = card.querySelector('[data-tw-world="inner"]');
        const toggle = card.querySelector('.tw-world-toggle');
        const modal = card.querySelector('.tw-user-modal');
        const form = modal?.querySelector('form');
        const name = form?.elements.namedItem('name');
        const handle = form?.elements.namedItem('handle');
        const save = form?.querySelector('.tw-user-save');
        let world = 'surface';
        let avatarTrigger;
        card.querySelector('.tw-back')?.addEventListener('click', event => {
            event.stopPropagation();
            window.imChat.hideProfilePanel(friend, panel);
        });
        toggle?.addEventListener('click', () => {
            if (!surface || !inner) return;
            world = world === 'surface' ? 'inner' : 'surface';
            surface.hidden = world === 'inner';
            inner.hidden = world === 'surface';
            toggle.setAttribute('aria-pressed', String(world === 'inner'));
        });
        card.querySelectorAll('button.tw-follow-btn, button.tw-quotes').forEach(button => {
            const view = button.closest('[data-tw-world]');
            button.addEventListener('click', () => {
                const translated = view.classList.toggle('tw-show-translation');
                button.setAttribute('aria-pressed', String(translated));
            });
        });
        card.querySelectorAll('.tw-comment-row').forEach(row => {
            const content = row.querySelector('.tw-cmt-text')?.textContent.trim();
            if (!content || content === '无') row.hidden = true;
        });
        if (!modal || !form || !name || !handle || !save) return;
        const closeModal = () => {
            modal.hidden = true;
            avatarTrigger?.focus({ preventScroll: true });
        };
        const openModal = avatar => {
            avatarTrigger = avatar;
            const latest = window.imApp.getFriendById(friend.id) || friend;
            const alias = latest.statusXProfiles?.[world];
            name.value = alias?.name || '';
            handle.value = alias?.handle || '';
            modal.hidden = false;
            form.focus({ preventScroll: true });
        };
        card.querySelectorAll('.tw-char-avatar-btn').forEach(avatar => {
            avatar.addEventListener('click', () => openModal(avatar));
            avatar.addEventListener('keydown', event => {
                if (event.key !== 'Enter' && event.key !== ' ') return;
                event.preventDefault();
                openModal(avatar);
            });
        });
        form.querySelector('.tw-user-cancel')?.addEventListener('click', closeModal);
        modal.addEventListener('click', event => {
            if (event.target === modal) closeModal();
        });
        modal.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                event.stopPropagation();
                closeModal();
            }
        });
        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (save.disabled) return;
            const changedWorld = world;
            const editedName = name.value.trim();
            let editedHandle = handle.value.trim().replace(/^@+/, '');
            if (changedWorld === 'surface') {
                editedHandle = editedHandle.replace(/[^a-zA-Z0-9_]/g, '');
                if (!editedHandle && editedName) editedHandle = 'user' + Math.floor(1000 + Math.random() * 9000);
            }
            const alias = { name: editedName, handle: editedHandle };
            save.disabled = true;
            try {
                const saved = await commitStatusFriendChange(friend.id, target => {
                    target.statusXProfiles = { ...target.statusXProfiles, [changedWorld]: alias };
                }, { silent: true });
                if (!saved) {
                    window.showToast?.('保存失败，请重试');
                    return;
                }
                const latest = window.imApp.getFriendById(friend.id) || friend;
                panel.querySelectorAll('.im-status-x [data-tw-world="' + changedWorld + '"]').forEach(view => {
                    const identity = getStatusXIdentity(latest, changedWorld, view.dataset.twGeneratedHandle);
                    view.querySelectorAll('.tw-profile-name').forEach(node => node.textContent = identity.name);
                    view.querySelectorAll('.tw-profile-handle').forEach(node => node.textContent = identity.handle);
                });
                closeModal();
            } catch (error) {
                console.error('Failed to save X profile', error);
                window.showToast?.('保存失败，请重试');
            } finally {
                save.disabled = false;
            }
        });
    }
    function captureStatusPresentation(template) {
        if (!template?.enabled) return null;
        const story = window.imApp.statusStoryTemplate;
        const instagram = window.imApp.statusInstagramTemplate;
        if (template.html === story.html && template.regex === story.regex) return 'ig-qa';
        if (template.html === instagram.html && template.regex === instagram.regex) return 'instagram';
        const x = window.imApp.statusXTemplate;
        if (template.html === x.html && template.regex === x.regex) return 'x';
        return { enabled: true, prompt: template.prompt, regex: template.regex, html: template.html };
    }
    function getStatusSnapshotTemplate(friend, snapshot) {
        const story = window.imApp.statusStoryTemplate;
        const instagram = window.imApp.statusInstagramTemplate;
        const presentation = snapshot.statusPresentation;
        if (presentation === 'ig-qa') return story;
        if (presentation === 'instagram') return instagram;
        if (presentation === 'x') return window.imApp.statusXTemplate;
        if (presentation !== undefined) return presentation;
        const active = getActiveStatusTemplate(friend);
        if (/^\[IG:/i.test(snapshot.thought)) {
            return active?.html?.includes('class="im-status-story"') ? active : story;
        }
        return active;
    }
    function preserveLegacyStatusPresentation(friend) {
        const history = getProfileStatusHistory_2(friend);
        for (const snapshot of history) {
            if (!Object.hasOwn(snapshot, 'statusPresentation')) {
                snapshot.statusPresentation = captureStatusPresentation(getStatusSnapshotTemplate(friend, snapshot));
            }
        }
    }
    function formatProfileStatusLabel(value_2, isSleeping = false) {
        if (isSleeping) return 'offline';
        const raw_2 = String(value_2 || 'online').trim(),
            normalized = raw_2.toLowerCase();
        if (normalized === 'offline' || raw_2 === '离线') return 'offline';
        if (normalized === 'online' || raw_2 === '在线') return 'online';
        return raw_2 || 'online';
    }
    async function commitStatusFriendChange(friendOrId, mutator, options = {}) {
        const commitOptions = {
            metaOnly: options.metaOnly !== false,
            ...options,
        };
        return window.imApp.commitScopedFriendChange(friendOrId, mutator, {
            syncActive: true,
            ...commitOptions,
        });
    }
    function ensureProfilePanelData(friend_2) {
        if (!friend_2) return window.imApp.createDefaultProfilePanel({});
        window.imApp.migrateSingleChatProfileStatus &&
            window.imApp.migrateSingleChatProfileStatus(friend_2);
        const profilePanel_2 = window.imApp.createDefaultProfilePanel(friend_2);
        return (
            (friend_2.profilePanel = profilePanel_2),
            (friend_2.latestThought = profilePanel_2.thought),
            (friend_2.status = profilePanel_2.status || 'online'),
            profilePanel_2
        );
    }
    function getProfilePanelData_2(friend) {
        if (!friend) return window.imApp.createDefaultProfilePanel({});
        return ensureProfilePanelData(friend);
    }
    function getProfilePanelUiState_2(friendOrId_2) {
        const targetId = window.imApp.resolveFriendId(friendOrId_2),
            safeFriendId = targetId != null ? String(targetId) : 'default',
            stateMap =
                window.imData.profilePanelUiStateByFriendId ||
                (window.imData.profilePanelUiStateByFriendId = {}),
            value_34 = stateMap[safeFriendId];
        return (
            (!value_34 || typeof value_34 !== 'object') &&
                (stateMap[safeFriendId] = {
                    open: false,
                    selectedHistoryIndex: 0,
                }),
            (!Number.isInteger(stateMap[safeFriendId].selectedHistoryIndex) ||
                stateMap[safeFriendId].selectedHistoryIndex < 0) &&
                (stateMap[safeFriendId].selectedHistoryIndex = 0),
            stateMap[safeFriendId]
        );
    }
    function escapeProfilePanelHtml(value_3) {
        return String(value_3 ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }
    const value_5 = new Set(['raw', 'time', 'index', 'total', 'avatar']);
    function getStatusRenderMode_2(value_36) {
        if (!value_36 || value_36.type === 'group') return 'default';
        const trim_37 = String(value_36.statusRenderMode || '').trim();
        if (['template', 'css', 'default'].includes(trim_37)) return trim_37;
        if (value_36.statusTemplate?.enabled === true) return 'template';
        if (value_36.statusCssEnabled && String(value_36.statusCss || '').trim()) return 'css';
        return 'default';
    }
    function getActiveStatusTemplate(friend) {
        if (!friend || friend.type === 'group') return null;
        const mode = getStatusRenderMode_2(friend);
        if (mode === 'default' && friend.type === 'char') return window.imApp.statusStoryTemplate;
        return mode === 'template' ? friend.statusTemplate : null;
    }
    const storyCommentFields = ['firstComment', 'secondComment', 'comment', 'reply', 'fifthComment', 'sixthComment'];
    const storyBackgroundOperations = new Set();
    let nextStoryId = 0;
    function getStoryTemplateValues(groups, contact) {
        const values = {
            remark: contact.remark || '',
            accountAvatar: window.userState?.avatarUrl || window.U2_DEFAULT_USER_AVATAR_URL,
            storyId: 'im-status-story-' + ++nextStoryId,
        };
        for (const field of storyCommentFields) {
            const text = String(groups[field] || '').trim();
            const parts = text.match(/^(.+?)\s*(?:「([^」]+)」|[（(]([^）)]+)[）)]|[|｜]\s*(?:译文\s*[|｜]\s*)?([^|｜]+)\s*[|｜]?)$/u);
            const inlineTranslation = parts?.slice(2).find(Boolean)?.trim();
            const hasInlineTranslation = /\p{Script=Han}/u.test(inlineTranslation || '') &&
                /(?=\p{L})\P{Script=Han}/u.test(parts[1]);
            const translation = groups[field + 'Translation']?.trim() ||
                (hasInlineTranslation ? inlineTranslation : '');
            values[field] = hasInlineTranslation ? parts[1].trim() : text;
            values[field + 'Translation'] = translation ? '「' + translation + '」' : '';
        }
        return values;
    }
    function bindStatusStory(friend, story) {
        const background = story.querySelector('.im-status-story-background');
        const reset = story.querySelector('[data-story-action="reset"]');
        const choose = story.querySelector('[data-story-action="background"]');
        if (!background || !reset || !choose) return;
        const defaultBackground = background.getAttribute('src');
        const friendId = String(friend.id);
        const applyBackground = (image = background) => {
            const savedBackground = window.imApp.getFriendById(friendId)?.statusStoryBackgroundUrl;
            image.src = savedBackground || defaultBackground;
        };
        const updateBackground = async (file) => {
            if (storyBackgroundOperations.has(friendId)) return;
            storyBackgroundOperations.add(friendId);
            reset.disabled = choose.disabled = true;
            try {
                const backgroundUrl = file ? await window.imApp.compressImageFile(file, {
                    maxWidth: 1200,
                    maxHeight: 2160,
                    quality: 0.82,
                    mimeType: 'image/jpeg',
                }) : '';
                if (file && !backgroundUrl) throw new Error('Empty background image');
                const saved = await commitStatusFriendChange(friendId, (target) => {
                    target.statusStoryBackgroundUrl = backgroundUrl;
                }, { silent: true, syncSettings: true });
                if (!saved) throw new Error('Background save failed');
                const visibleBackgrounds = document.getElementById('chat-interface-' + friendId)
                    ?.querySelectorAll('.chat-profile-panel-overlay.active .im-status-story-background');
                if (visibleBackgrounds?.length) visibleBackgrounds.forEach(applyBackground);
                else applyBackground();
                if (!file) window.showToast?.('Background reset');
            } catch (error) {
                console.error('Failed to save status story background', error);
                window.showToast?.('背景保存失败，请重试');
            } finally {
                storyBackgroundOperations.delete(friendId);
                reset.disabled = choose.disabled = false;
            }
        };
        reset.addEventListener('click', () => void updateBackground());
        choose.addEventListener('click', () => {
            if (storyBackgroundOperations.has(friendId)) return;
            const input = document.createElement('input');
            choose.parentElement.querySelector('input[type=file]')?.remove();
            input.type = 'file';
            input.accept = 'image/*';
            input.hidden = true;
            choose.after(input);
            input.addEventListener('cancel', () => input.remove(), { once: true });
            input.addEventListener('change', () => {
                const file = input.files?.[0];
                if (file) void updateBackground(file).finally(() => input.remove());
                else input.remove();
            }, { once: true });
            input.click();
        });
        applyBackground();
    }
    function handleAction_7(value_38, value_39) {
        const trim_40 = String(value_38?.statusCss || '').trim();
        if (
            !value_39 ||
            getStatusRenderMode_2(value_38) !== 'css' ||
            value_38?.statusCssEnabled !== true ||
            !trim_40
        )
            return false;
        const max_41 = Math.max(0, Number(value_39.createdAt) || 0);
        if (!max_41) return false;
        const max_42 = Math.max(0, Number(value_38.statusCssAppliedAt) || 0);
        return max_42 === 0 || max_41 >= max_42;
    }
    function handleAction_8(value_43, value_44, value_45) {
        if (!value_44) return;
        value_44.dataset.statusCssActive = handleAction_7(value_43, value_45) ? 'true' : 'false';
    }
    function handleAction_9(value_46) {
        const value_47 = new Set(),
            value_48 = /\(\?<([$_\p{ID_Start}][$\u200C\u200D\p{ID_Continue}]*)>/gu;
        let value_49;
        while ((value_49 = value_48.exec(String(value_46 || '')))) {
            value_47.add(value_49[1]);
        }
        return Array.from(value_47);
    }
    function sanitizeHtmlTemplate_2(value_50) {
        const innerHTML_2 = String(value_50 || '');
        if (!innerHTML_2.trim() || typeof document === 'undefined') return '';
        const element = document.createElement('template');
        return (
            (element.innerHTML = innerHTML_2),
            element.content
                .querySelectorAll(
                    'script, style, iframe, object, embed, link, meta, base, frame, frameset',
                )
                .forEach((value_51) => value_51.remove()),
            element.content.querySelectorAll('*').forEach((value_52) => {
                Array.from(value_52.attributes).forEach((value_53) => {
                    const toLowerCase_54 = value_53.name.toLowerCase(),
                        trim_55 = String(value_53.value || '').trim(),
                        toLowerCase_56 = trim_55
                            .replace(/[\u0000-\u001f\u007f\s]+/g, '')
                            .toLowerCase();
                    if (toLowerCase_54.startsWith('on') || toLowerCase_54 === 'srcdoc') {
                        value_52.removeAttribute(value_53.name);
                        return;
                    }
                    if (
                        ['href', 'src', 'action', 'formaction', 'xlink:href'].includes(
                            toLowerCase_54,
                        ) &&
                        /^(?:javascript|vbscript):/.test(toLowerCase_56)
                    ) {
                        value_52.removeAttribute(value_53.name);
                        return;
                    }
                    toLowerCase_54 === 'style' &&
                        /(?:expression\s*\(|url\s*\(\s*['"]?\s*javascript:)/i.test(trim_55) &&
                        value_52.removeAttribute(value_53.name);
                });
            }),
            Array.from(element.content.childNodes).map(node => {
                if (node.nodeType === 1) return node.outerHTML;
                if (node.nodeType === 3) return escapeProfilePanelHtml(node.textContent);
                return '';
            }).join('')
        );
    }
    function validateStatusTemplate_2(value_57) {
        const template_2 = window.imApp.createDefaultStatusTemplate
                ? window.imApp.createDefaultStatusTemplate(value_57 || {})
                : {
                      enabled: value_57?.enabled === true,
                      prompt: String(value_57?.prompt || '').trim(),
                      regex: String(value_57?.regex || '').trim(),
                      html: String(value_57?.html || '').trim(),
                  },
            prompt_2 = String(value_57?.prompt || '').trim(),
            regex_2 = String(value_57?.regex || '').trim(),
            html_2 = String(value_57?.html || '').trim();
        if (!prompt_2)
            return {
                valid: false,
                error: '状态生成提示词不能为空',
                template: template_2,
            };
        if (!regex_2)
            return {
                valid: false,
                error: '解析正则不能为空',
                template: template_2,
            };
        if (!html_2)
            return {
                valid: false,
                error: '状态栏 HTML 不能为空',
                template: template_2,
            };
        try {
            new RegExp(regex_2, 'u');
        } catch (value_64) {
            return {
                valid: false,
                error: '解析正则无效：' + value_64.message,
                template: template_2,
            };
        }
        const captureNames_2 = handleAction_9(regex_2);
        if (captureNames_2.length === 0)
            return {
                valid: false,
                error: '解析正则至少需要一个命名捕获组，例如 (?<thought>[\\s\\S]+)',
                template: template_2,
            };
        const result = captureNames_2.find((value_65) => value_5.has(value_65));
        if (result)
            return {
                valid: false,
                error: '命名捕获组“' + result + '”是保留变量，请换一个名字',
                template: template_2,
            };
        const handleAction_10_63 = sanitizeHtmlTemplate_2(html_2);
        if (!handleAction_10_63.trim())
            return {
                valid: false,
                error: '状态栏 HTML 不包含可用内容',
                template: template_2,
            };
        return {
            valid: true,
            error: '',
            template: {
                ...template_2,
                enabled: value_57?.enabled !== false,
                prompt: prompt_2,
                regex: regex_2,
                html: html_2,
            },
            captureNames: captureNames_2,
        };
    }
    function renderStatusTemplateHtml(html, fields) {
        return sanitizeHtmlTemplate_2(html.replace(
            /\{\{\s*([$_\p{ID_Start}][$\u200C\u200D\p{ID_Continue}]*)\s*\}\}/gu,
            (_, key) => Object.hasOwn(fields, key) ? escapeProfilePanelHtml(fields[key]) : '',
        ));
    }
    function renderStatusTemplate_2(value_66, value_67, contact = {}) {
        const handleAction_11_68 = validateStatusTemplate_2(value_66);
        if (!handleAction_11_68.valid || value_66?.enabled !== true || !value_67)
            return {
                applied: false,
                html: '',
                error: handleAction_11_68.error || '',
            };
        const template = handleAction_11_68.template;
        const isStory = /<div class="im-status-story"(?:\s|>)/.test(template.html);
        const isInstagram = /<div class="im-status-instagram"(?:\s|>)/.test(template.html);
        const isStatusX = /<div class="im-status-x(?:\s|")/.test(template.html);
        let value_69;
        try {
            const thought = String(value_67.thought || '');
            if (isStory && template.regex === window.imApp.statusStoryTemplate.regex) {
                value_69 = thought.match(new RegExp(window.imApp.statusStoryHistoryRegex, 'u'));
            }
            value_69 ||= thought.match(new RegExp(template.regex, 'u'));
            if (!value_69 && isInstagram && template.regex === window.imApp.statusInstagramTemplate.regex) {
                value_69 = thought.match(new RegExp(window.imApp.statusInstagramHistoryRegex, 'u')) ||
                    thought.match(new RegExp(window.imApp.statusInstagramChineseHistoryRegex, 'u'));
            }
            if (!value_69 && isStatusX && template.regex === window.imApp.statusXTemplate.regex) {
                value_69 = thought.match(new RegExp(window.imApp.statusXHistoryRegex, 'u'));
            }
        } catch (value_73) {
            return {
                applied: false,
                html: '',
                error: '解析正则无效',
            };
        }
        if (!value_69?.groups)
            return {
                applied: false,
                html: '',
                error: '当前状态未匹配解析正则',
            };
        const options_70 = {
                ...value_69.groups,
                ...(isStory ? getStoryTemplateValues(value_69.groups, contact) : {}),
                ...(isStatusX ? getStatusXTemplateValues(value_69.groups, contact) : {}),
                ...(isInstagram ? {
                    ig_status: value_69.groups.ig_status ?? value_69.groups.random_jottings ?? value_69.groups['ig动态'],
                    inner_voice: value_69.groups.inner_voice ?? value_69.groups.heartfelt_voice ?? value_69.groups['心声'],
                    ig_status_zh: value_69.groups.ig_status_zh ?? value_69.groups.random_jottings_zh ?? value_69.groups['ig动态译'],
                    inner_voice_zh: value_69.groups.inner_voice_zh ?? value_69.groups.heartfelt_voice_zh ?? value_69.groups['心声译'],
                    remark: String(contact.remark || ''),
                    date: contact.date ? instagramDateFormat.format(contact.date) : '',
                } : {}),
                raw: String(value_67.thought || ''),
                time: String(contact.time || ''),
                index: String(contact.index || ''),
                total: String(contact.total || ''),
                avatar: String(contact.avatar || ''),
            },
            html_3 = renderStatusTemplateHtml(template.html, options_70);
        if (!html_3.trim())
            return {
                applied: false,
                html: '',
                error: '状态栏 HTML 不包含可用内容',
            };
        return {
            applied: true,
            isStory,
            isInstagram,
            isStatusX,
            html: html_3,
            error: '',
            captureNames: handleAction_11_68.captureNames,
            reservedVariables: Array.from(value_5),
        };
    }
    function getProfileStatusHistory_2(friend_3, panelOverride = null) {
        const panel_2 = panelOverride || window.imChat.getProfilePanelData(friend_3);
        return Array.isArray(panel_2.statusHistory) ? panel_2.statusHistory : [];
    }
    function getSelectedProfileStatus_2(value_78, value_79 = null) {
        const history_2 = getProfileStatusHistory_2(value_78, value_79),
            uiState_2 = window.imChat.getProfilePanelUiState(value_78),
            max_80 = Math.max(
                0,
                Math.min(uiState_2.selectedHistoryIndex || 0, Math.max(0, history_2.length - 1)),
            );
        return (
            (uiState_2.selectedHistoryIndex = max_80),
            {
                history: history_2,
                index: max_80,
                snapshot: history_2[max_80] || null,
            }
        );
    }
    function handleAction_15(value_81, value_82) {
        const snapshot_2 = value_82?.snapshot;
        const template = snapshot_2 && getStatusSnapshotTemplate(value_81, snapshot_2);
        if (!snapshot_2 || !template)
            return {
                applied: false,
                html: '',
            };
        const createdAt_2 = snapshot_2.createdAt ? new Date(snapshot_2.createdAt) : null,
            time_2 =
                createdAt_2 && !Number.isNaN(createdAt_2.getTime())
                    ? window.imDataUtils.formatUsDateTime(createdAt_2)
                    : '时间未记录';
        return renderStatusTemplate_2(template, snapshot_2, {
            friend: value_81,
            remark: value_81.nickname,
            date: createdAt_2 && !Number.isNaN(createdAt_2.getTime()) ? createdAt_2 : null,
            time: time_2,
            index: value_82.index + 1,
            total: value_82.history.length,
            avatar: value_81.avatarUrl || 'https://picsum.photos/seed/char/100/100',
        });
    }
    function applySnapshotAsCurrent(panel_3, friend_4, snapshot_3) {
        if (!panel_3 || !friend_4) return;
        panel_3.thought = snapshot_3?.thought || '';
        panel_3.affection = typeof snapshot_3?.affection === 'number' ? snapshot_3.affection : 0;
        panel_3.affectionChange =
            typeof snapshot_3?.affectionChange === 'number' ? snapshot_3.affectionChange : 0;
        friend_4.latestThought = panel_3.thought;
    }
    async function editProfileStatusSnapshot_2(value_89, snapshotId, updates) {
        const targetFriend_2 = window.imApp.getFriendById(value_89);
        if (!targetFriend_2 || !snapshotId || !updates) return false;
        return commitStatusFriendChange(
            targetFriend_2,
            (friend_5) => {
                const panel_4 = ensureProfilePanelData(friend_5),
                    statusHistory_3 = Array.isArray(panel_4.statusHistory)
                        ? panel_4.statusHistory
                        : [],
                    index_2 = statusHistory_3.findIndex(
                        (value_96) => String(value_96.id) === String(snapshotId),
                    );
                if (index_2 < 0) return;
                const snapshot_4 = statusHistory_3[index_2];
                if (typeof updates.thought === 'string')
                    snapshot_4.thought = updates.thought.trim();
                snapshot_4.legacy = false;
                panel_4.statusHistory = statusHistory_3;
                if (index_2 === 0) applySnapshotAsCurrent(panel_4, friend_5, snapshot_4);
            },
            {
                silent: true,
            },
        );
    }
    function deleteProfileStatusSnapshots(friend, selectedIds) {
        return commitStatusFriendChange(friend, (target) => {
            const panel = ensureProfilePanelData(target);
            const history = panel.statusHistory;
            panel.statusHistory = history.filter(snapshot => !selectedIds.has(String(snapshot.id)));
            if (history.length && selectedIds.has(String(history[0].id))) {
                applySnapshotAsCurrent(panel, target, panel.statusHistory[0] || null);
            }
        }, { silent: true });
    }
    async function deleteProfileStatusSnapshot_2(friendOrId, snapshotId) {
        const friend = window.imApp.getFriendById(friendOrId);
        if (!friend || !snapshotId) return false;
        return deleteProfileStatusSnapshots(friend, new Set([String(snapshotId)]));
    }
    function buildProfilePanelBody_2(friend_7, renderContext = {}) {
        const panel_6 = renderContext.panel || window.imChat.getProfilePanelData(friend_7),
            { history: history_3, index: index_4 } =
                renderContext.statusSelection || getSelectedProfileStatus_2(friend_7, panel_6);
        if (history_3.length === 0)
            return `
                <div class="chat-profile-panel-empty">
                    <div class="chat-profile-panel-empty-title">暂无状态</div>
                    <div class="chat-profile-panel-empty-desc">生成新的聊天回复后，这里会保存完整状态记录。</div>
                </div>
            `;
        const snapshot_5 = history_3[index_4],
            createdAt_3 = snapshot_5.createdAt ? new Date(snapshot_5.createdAt) : null,
            timeLabel =
                createdAt_3 && !Number.isNaN(createdAt_3.getTime())
                    ? window.imDataUtils.formatUsDateTime(createdAt_3)
                    : '时间未记录',
            field = (value_4) => escapeProfilePanelHtml(value_4 || '未记录'),
            value_114 =
                renderContext.templateResult ||
                handleAction_15(friend_7, {
                    history: history_3,
                    index: index_4,
                    snapshot: snapshot_5,
                });
        if (value_114.applied) return value_114.html;
        return (
            `
            <div class="chat-profile-status-page" data-selected-index="` +
            index_4 +
            '" data-status-id="' +
            escapeProfilePanelHtml(snapshot_5.id) +
            `">
                <div class="chat-profile-status-time">` +
            escapeProfilePanelHtml(timeLabel) +
            `</div>
                <div class="gmp-inner-voice chat-profile-panel-thought">` +
            field(snapshot_5.thought) +
            `</div>
            </div>
        `
        );
    }
    function bindStatusPaging(friend, panel, swiper) {
        const older = swiper.querySelector(':scope > [data-direction="older"]');
        const newer = swiper.querySelector(':scope > [data-direction="newer"]');
        if (!older && !newer) return;

        const initialPage = older ? 1 : 0;
        const resetScroll = () => swiper.scrollTo({ left: initialPage * swiper.clientWidth, behavior: 'instant' });
        if (swiper.clientWidth) resetScroll();
        else requestAnimationFrame(resetScroll);

        const finishScroll = () => {
            if (!swiper.isConnected || !panel.classList.contains('active') || !swiper.clientWidth) return;
            const direction = Math.round(swiper.scrollLeft / swiper.clientWidth) - initialPage;
            if (!direction) return;

            const latestFriend = window.imApp.getFriendById(friend) || friend;
            const profile = window.imChat.getProfilePanelData(latestFriend);
            const { history, index } = getSelectedProfileStatus_2(latestFriend, profile);
            const selectedHistoryIndex = index - direction;
            if (selectedHistoryIndex < 0 || selectedHistoryIndex >= history.length) {
                resetScroll();
                return;
            }

            const restoreFocus = document.activeElement === swiper;
            window.imChat.getProfilePanelUiState(latestFriend).selectedHistoryIndex = selectedHistoryIndex;
            window.imChat.renderProfilePanel(latestFriend, panel);
            if (restoreFocus) panel.querySelector('.chat-profile-status-swiper').focus({ preventScroll: true });
        };

        if ('onscrollend' in swiper) {
            swiper.addEventListener('scrollend', finishScroll);
        } else {
            let settleTimer;
            let touching = false;
            const waitForSnap = () => {
                clearTimeout(settleTimer);
                if (!touching) settleTimer = setTimeout(finishScroll, 140);
            };
            swiper.addEventListener('scroll', waitForSnap, { passive: true });
            swiper.addEventListener('touchstart', () => {
                touching = true;
                waitForSnap();
            }, { passive: true });
            for (const event of ['touchend', 'touchcancel']) {
                swiper.addEventListener(event, (touchEvent) => {
                    touching = touchEvent.touches.length > 0;
                    waitForSnap();
                }, { passive: true });
            }
        }

        swiper.tabIndex = 0;
        swiper.setAttribute('aria-label', '左右翻阅状态');
        swiper.addEventListener('keydown', (event) => {
            if (event.target !== swiper || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
            event.preventDefault();
            const direction = event.key === 'ArrowLeft' ? -1 : 1;
            swiper.scrollTo({ left: (initialPage + direction) * swiper.clientWidth, behavior: 'smooth' });
        });
    }
    function bindStatusDeleteSelection(friend, panelEl, swiper, uiState) {
        const selectedIds = uiState.statusDeleteSelection;
        const bar = panelEl.querySelector(':scope > .chat-profile-status-delete-bar');
        const count = bar.querySelector('[role="status"]');
        const selectAll = bar.querySelector('[data-action="select-all-status"]');
        const remove = bar.querySelector('[data-action="confirm-status-deletion"]');
        const cancel = bar.querySelector('[data-action="cancel-status-deletion"]');
        const checks = swiper.querySelectorAll(':scope > .chat-profile-status-slide > .chat-profile-status-selection-card > .chat-profile-status-check');
        const getFriend = () => window.imApp.getFriendById(friend.id) || friend;
        const updateSelection = () => {
            const history = getProfileStatusHistory_2(getFriend());
            const statusIds = new Set(history.map(snapshot => String(snapshot.id)));
            for (const id of selectedIds) {
                if (!statusIds.has(id)) selectedIds.delete(id);
            }
            count.textContent = `已选 ${selectedIds.size} 项`;
            selectAll.disabled = uiState.statusDeleteSaving || !history.length || selectedIds.size === history.length;
            remove.disabled = uiState.statusDeleteSaving || !selectedIds.size;
            cancel.disabled = Boolean(uiState.statusDeleteSaving);
            for (const check of checks) {
                const selected = selectedIds.has(check.dataset.statusId);
                check.setAttribute('aria-pressed', String(selected));
                check.setAttribute('aria-label', selected ? '取消选择这条心声' : '选择这条心声');
                check.firstElementChild.className = selected ? 'fas fa-check-circle' : 'far fa-circle';
                check.disabled = Boolean(uiState.statusDeleteSaving);
            }
            return history;
        };

        swiper.addEventListener('click', (event) => {
            if (event.target.closest('.chat-profile-status-selection-card')) event.stopPropagation();
        });
        bar.addEventListener('click', (event) => event.stopPropagation());
        for (const check of checks) {
            check.addEventListener('click', () => {
                const id = check.dataset.statusId;
                if (selectedIds.has(id)) selectedIds.delete(id);
                else selectedIds.add(id);
                updateSelection();
            });
        }
        selectAll.addEventListener('click', () => {
            for (const snapshot of getProfileStatusHistory_2(getFriend())) selectedIds.add(String(snapshot.id));
            updateSelection();
        });
        cancel.addEventListener('click', () => {
            delete uiState.statusDeleteSelection;
            window.imChat.renderProfilePanel(getFriend(), panelEl);
            panelEl.querySelector('.chat-profile-status-action-toggle')?.focus({ preventScroll: true });
        });
        remove.addEventListener('click', () => {
            const history = updateSelection();
            if (remove.disabled) return;
            const ids = new Set(selectedIds);
            const clearAll = ids.size === history.length;
            const includesLatest = ids.has(String(history[0].id));
            const viewingSelected = ids.has(String(history[uiState.selectedHistoryIndex]?.id));
            const message = clearAll
                ? '确定清空当前角色的最新心声及全部历史状态吗？聊天记录、好感度、模板和样式会保留，此操作不可恢复。'
                : ids.size === 1
                    ? includesLatest
                        ? '删除最新状态后，上一条状态会自动接替为当前状态。'
                        : viewingSelected
                            ? '确定删除当前查看的这条历史状态吗？'
                            : '确定删除选中的这条历史状态吗？'
                    : includesLatest
                        ? `确定删除选中的 ${ids.size} 条状态吗？最近一条保留的状态会接替为当前状态。`
                        : `确定删除选中的 ${ids.size} 条历史状态吗？`;
            window.showCustomModal?.({
                title: clearAll ? '清空心声状态栏' : '删除状态',
                message,
                confirmText: clearAll ? '清空' : '删除',
                cancelText: '取消',
                isDestructive: true,
                onConfirm: async () => {
                    if (uiState.statusDeleteSaving) return;
                    const target = getFriend();
                    const { history: currentHistory, index } = getSelectedProfileStatus_2(target);
                    const nextIndex = currentHistory.slice(0, index).filter(snapshot => !ids.has(String(snapshot.id))).length;
                    uiState.statusDeleteSaving = true;
                    updateSelection();
                    let saved;
                    try {
                        saved = clearAll
                            ? await window.imApp.clearFriendProfileStatus(target.id)
                            : await deleteProfileStatusSnapshots(target, ids);
                    } catch (error) {
                        console.error('Failed to delete status history', error);
                    } finally {
                        delete uiState.statusDeleteSaving;
                    }
                    if (!saved) {
                        if (bar.isConnected) updateSelection();
                        else if (uiState.statusDeleteSelection === selectedIds) window.imChat.refreshProfilePanel(target.id);
                        window.showToast?.(clearAll ? '清空心声状态栏失败' : '状态删除失败');
                        return;
                    }
                    if (!clearAll) {
                        delete uiState.statusDeleteSelection;
                        uiState.selectedHistoryIndex = nextIndex;
                        window.imChat.refreshProfilePanel(target.id);
                    }
                    window.showToast?.(clearAll ? '已清空心声状态栏' : '状态已删除');
                },
            });
        });
        updateSelection();
    }
    function renderProfilePanel_2(friend_8, panelEl) {
        if (!friend_8 || !panelEl) return;
        const panel_7 = window.imChat.getProfilePanelData(friend_8),
            avatarUrl_2 = friend_8.avatarUrl || 'https://picsum.photos/seed/char/100/100';
        let isSleeping_2 = false;
        if (typeof window.imApp.isCharacterSleeping === 'function')
            isSleeping_2 = window.imApp.isCharacterSleeping(friend_8);
        else {
            if (friend_8.memory && friend_8.memory.schedule && friend_8.memory.schedule.enabled) {
                const now = new Date(),
                    currentTotalMinutes = now.getHours() * 60 + now.getMinutes(),
                    parseTime = (timeStr) => {
                        if (!timeStr) return 0;
                        const [h, m] = timeStr.split(':').map(Number);
                        return (h || 0) * 60 + (m || 0);
                    },
                    sleepMin = parseTime(friend_8.memory.schedule.sleepTime || '23:00'),
                    wakeMin = parseTime(friend_8.memory.schedule.wakeTime || '07:00');
                sleepMin > wakeMin
                    ? (isSleeping_2 =
                          currentTotalMinutes >= sleepMin || currentTotalMinutes < wakeMin)
                    : (isSleeping_2 =
                          currentTotalMinutes >= sleepMin && currentTotalMinutes < wakeMin);
            }
        }
        const name_2 = escapeProfilePanelHtml(friend_8.nickname || friend_8.realName || 'Unknown'),
            signature_2 = escapeProfilePanelHtml(friend_8.signature || '这个人很懒，什么都没写'),
            onlineLabel = formatProfileStatusLabel(
                panel_7.status || friend_8.status || 'online',
                isSleeping_2,
            ),
            statusSelection_3 = getSelectedProfileStatus_2(friend_8, panel_7),
            snapshot_135 = statusSelection_3.snapshot;
        handleAction_8(friend_8, panelEl, snapshot_135);
        const buildCardContent = (selection, templateResult) => {
            if (templateResult.applied) {
                return '<div class="chat-profile-panel-template-content">' + templateResult.html + '</div>';
            }
            const snapshot = selection.snapshot;
            const affection = typeof snapshot?.affection === 'number'
                ? snapshot.affection
                : typeof panel_7.affection === 'number' ? panel_7.affection : 0;
            const affectionChange = typeof snapshot?.affectionChange === 'number'
                ? snapshot.affectionChange
                : typeof panel_7.affectionChange === 'number' ? panel_7.affectionChange : 0;
            const affectionChangeText = affectionChange >= 0 ? '+' + affectionChange : String(affectionChange);
            return `
                <div class="gmp-header chat-profile-panel-header" style="position: relative;">
                    <div class="gmp-avatar-wrapper">
                        <div class="gmp-avatar"><img src="` +
                  escapeProfilePanelHtml(avatarUrl_2) +
                  `"></div>
                        <div class="gmp-status-bubble chat-profile-panel-header-status">` +
                  onlineLabel +
                  `</div>
                    </div>
                    <button type="button" class="chat-profile-panel-close" aria-label="关闭">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="gmp-body chat-profile-panel-body">
                    <div class="gmp-name-row" style="display: flex; justify-content: space-between; align-items: center; width: 100%;">
                        <div class="gmp-name">` +
                  name_2 +
                  `</div>
                        <div style="display: flex; flex-direction: column; align-items: flex-end;">
                            <div class="chat-profile-status-affection" style="background: #f2f2f7; color: #8e8e93; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; display: flex; align-items: center; gap: 4px;">
                                <i class="fas fa-heart"></i> <span>` +
                  affection +
                  `</span>
                            </div>
                            <div class="chat-profile-status-affection-change" style="font-size: 10px; color: #8e8e93; margin-top: 4px; font-weight: 600; ` +
                  (affectionChange === 0 ? 'display:none;' : '') +
                  '">' +
                  affectionChangeText +
                  `</div>
                        </div>
                    </div>
                    <div class="gmp-signature">` +
                  signature_2 +
                  `</div>
                    <div class="chat-profile-panel-content">
                        ` +
                  window.imChat.buildProfilePanelBody(friend_8, {
                      panel: panel_7,
                      statusSelection: selection,
                      templateResult,
                  }) +
                  `
                    </div>
                </div>
            `;
        };
        const uiState = window.imChat.getProfilePanelUiState(friend_8);
        const selectingForDeletion = Boolean(uiState.statusDeleteSelection && snapshot_135);
        const buildCard = (selection, templateResult, editor = '') => {
            const presentationClass = templateResult.isStory
                ? ' is-status-story-card'
                : templateResult.isInstagram ? ' is-status-instagram-card'
                    : templateResult.isStatusX ? ' is-status-x-card' : '';
            const card = `
                <div class="chat-profile-panel-card${templateResult.applied ? ' is-status-template-card' : ''}${presentationClass}" style="width: ${selectingForDeletion ? '100%' : 'var(--chat-profile-status-card-width, 100%)'};"${selectingForDeletion ? ' inert' : ''}>
                    ${buildCardContent(selection, templateResult)}
                    ${editor}
                </div>
            `;
            if (!selectingForDeletion) return card;
            return `
                <div class="chat-profile-status-selection-card${presentationClass}">
                    ${card}
                    <button type="button" class="chat-profile-status-check" data-status-id="${escapeProfilePanelHtml(selection.snapshot.id)}"><i aria-hidden="true"></i></button>
                </div>
            `;
        };
        const buildPreview = (index, direction) => {
            const snapshot = statusSelection_3.history[index];
            if (!snapshot) return '';
            const selection = { history: statusSelection_3.history, index, snapshot };
            return `
                <div class="chat-profile-status-slide" data-direction="${direction}" inert aria-hidden="true">
                    ${buildCard(selection, handleAction_15(friend_8, selection))}
                </div>
            `;
        };
        const emptyInstagram = friend_8.type === 'char' && statusSelection_3.history.length === 0;
        const templateResult_2 = emptyInstagram
            ? {
                applied: true,
                isInstagram: true,
                html: renderStatusTemplateHtml(window.imApp.statusInstagramTemplate.html, {
                    avatar: friend_8.avatarUrl || 'assets/imessage/default-char-avatar.jpg',
                    remark: friend_8.nickname || friend_8.realName || 'Unknown',
                    ig_status: '暂无动态',
                    inner_voice: '生成新的聊天回复后，这里会保存完整状态记录。',
                }),
            }
            : handleAction_15(friend_8, statusSelection_3);
        const editor = `
                    <div class="chat-profile-status-edit-overlay" style="display:none;">
                        <form class="chat-profile-status-edit-card">
                            <div class="chat-profile-status-edit-title">编辑状态</div>
                            <label>状态内容<textarea name="thought" rows="6" required></textarea></label>
                            <div class="chat-profile-status-edit-readonly"></div>
                            <div class="chat-profile-status-edit-actions">
                                <button type="button" data-action="cancel-status-edit">取消</button>
                                <button type="submit" class="is-primary">保存</button>
                            </div>
                        </form>
                    </div>
        `;
        panelEl.classList.toggle('is-status-story-overlay', templateResult_2.isStory === true);
        panelEl.classList.toggle('is-status-instagram-overlay', templateResult_2.isInstagram === true);
        panelEl.classList.toggle('is-status-x-overlay', templateResult_2.isStatusX === true);
        panelEl.innerHTML = `
            <div class="chat-profile-panel-layout">
                <div class="chat-profile-status-swiper">
                    <div class="chat-profile-status-slide">
                        ${buildCard(statusSelection_3, templateResult_2, editor)}
                    </div>
                    ${buildPreview(statusSelection_3.index + 1, 'older')}
                    ${buildPreview(statusSelection_3.index - 1, 'newer')}
                </div>
            </div>
            ${selectingForDeletion ? `
            <div class="chat-profile-status-delete-bar" role="group" aria-label="删除心声">
                <button type="button" data-action="cancel-status-deletion">取消</button>
                <span role="status">已选 0 项</span>
                <div class="chat-profile-status-delete-actions">
                    <button type="button" data-action="select-all-status">全选</button>
                    <button type="button" data-action="confirm-status-deletion">删除</button>
                </div>
            </div>
            ` : `
            <div class="chat-profile-status-actions">
                <div class="chat-profile-status-action-items" role="group" aria-label="状态操作" inert>
                    <button type="button" class="chat-profile-panel-action-btn" data-action="edit-status" aria-label="编辑状态"><i class="fas fa-pen"></i></button>
                    ${friend_8.type === 'group' ? '' : '<button type="button" class="chat-profile-panel-action-btn" data-action="treasure-status" aria-label="收藏到 Treasure"><i class="far fa-bookmark"></i></button>'}
                    <button type="button" class="chat-profile-panel-action-btn is-danger" data-action="delete-status" aria-label="删除状态"><i class="fas fa-trash-alt"></i></button>
                </div>
                <button type="button" class="chat-profile-status-action-toggle" aria-label="展开状态操作" aria-expanded="false"></button>
            </div>
            ${snapshot_135 ? `<div class="chat-profile-panel-page-indicator" role="status">${statusSelection_3.index + 1} / ${statusSelection_3.history.length}</div>` : ''}
            `}
        `;
        const swiper = panelEl.querySelector('.chat-profile-status-swiper');
        const story = templateResult_2.isStory && panelEl.querySelector('.im-status-story');
        if (story) bindStatusStory(friend_8, story);
        swiper.querySelectorAll('.im-status-instagram').forEach(card => {
            updateInstagramCover(card, friend_8.statusInstagramCoverUrl);
        });
        const instagram = templateResult_2.isInstagram && swiper.querySelector('.im-status-instagram');
        if (instagram) bindStatusInstagram(friend_8, panelEl, instagram, emptyInstagram);
        const x = templateResult_2.isStatusX && swiper.querySelector('.im-status-x');
        if (x && !selectingForDeletion) bindStatusX(friend_8, panelEl, x);
        if (friend_8.statusStoryBackgroundUrl) {
            swiper.querySelectorAll(':scope > [data-direction] .im-status-story-background').forEach(image => {
                image.src = friend_8.statusStoryBackgroundUrl;
            });
        }
        bindStatusPaging(friend_8, panelEl, swiper);
        if (selectingForDeletion) {
            bindStatusDeleteSelection(friend_8, panelEl, swiper, uiState);
            return;
        }
        const statusActions = panelEl.querySelector(':scope > .chat-profile-status-actions');
        const actionsToggle = statusActions.querySelector('.chat-profile-status-action-toggle');
        const actionItems = statusActions.querySelector('.chat-profile-status-action-items');
        const setActionsExpanded = (expanded) => {
            if (!expanded && actionItems.contains(document.activeElement)) {
                actionsToggle.focus({ preventScroll: true });
            }
            actionsToggle.setAttribute('aria-expanded', String(expanded));
            actionsToggle.setAttribute('aria-label', expanded ? '收起状态操作' : '展开状态操作');
            actionItems.inert = !expanded;
        };
        actionsToggle.addEventListener('click', (event) => {
            event.stopPropagation();
            setActionsExpanded(actionsToggle.getAttribute('aria-expanded') !== 'true');
        });
        actionItems.addEventListener('click', (event) => {
            if (event.target.closest('.chat-profile-panel-action-btn')) setActionsExpanded(false);
        }, { capture: true });
        const treasureButton = panelEl.querySelector('[data-action="treasure-status"]');
        if (treasureButton && friend_8.type !== 'group') {
            const sync = () => {
                const friend = window.imApp.getFriendById?.(friend_8.id) || friend_8;
                const snapshot = getSelectedProfileStatus_2(friend, window.imChat.getProfilePanelData(friend)).snapshot;
                window.treasureStore?.syncStatusButton(treasureButton, friend, snapshot);
                treasureButton.disabled = !snapshot || !!treasureButton._treasureSaving || !window.treasureStore;
            };
            treasureButton._treasureSync = sync; sync();
            treasureButton.addEventListener('click', async event => {
                event.preventDefault(); event.stopPropagation();
                if (treasureButton.disabled) return;
                const friend = window.imApp.getFriendById?.(friend_8.id) || friend_8;
                const snapshot = getSelectedProfileStatus_2(friend, window.imChat.getProfilePanelData(friend)).snapshot;
                if (!snapshot) return;
                treasureButton._treasureSaving = true; treasureButton.disabled = true; treasureButton.setAttribute('aria-busy', 'true');
                try {
                    const cssActive = handleAction_7(friend, snapshot);
                    const savedCard = panelEl.querySelector('.chat-profile-panel-card')?.cloneNode(true);
                    savedCard?.querySelectorAll('.chat-profile-status-edit-overlay, .chat-profile-panel-close').forEach(element => element.remove());
                    const result = await window.treasureStore.toggleStatus(friend, snapshot, { html: savedCard?.outerHTML || '', cssActive, css: cssActive ? String(friend.statusCss || '') : '' });
                    window.showToast?.(result.removed ? '已取消收藏' : '已收藏到 Treasure');
                } catch (error) { window.showToast?.(error.message || '收藏失败，请重试'); }
                finally { treasureButton._treasureSaving = false; treasureButton.setAttribute('aria-busy','false'); if (treasureButton.isConnected) sync(); }
            });
        }
        const closeBtn = panelEl.querySelector(
            '.chat-profile-panel-close, .chat-profile-panel-system-close',
        );
        closeBtn &&
            closeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                window.imChat.hideProfilePanel(friend_8, panelEl);
            });
        const editOverlay = panelEl.querySelector('.chat-profile-status-edit-overlay'),
            editForm = panelEl.querySelector('.chat-profile-status-edit-card'),
            closeStatusEditor = () => {
                if (!editOverlay) return;
                editOverlay.classList.remove('active');
                setTimeout(() => {
                    if (!editOverlay.classList.contains('active'))
                        editOverlay.style.display = 'none';
                }, 180);
            };
        panelEl
            .querySelector('[data-action="cancel-status-edit"]')
            ?.addEventListener('click', closeStatusEditor);
        editOverlay?.addEventListener('click', (e_2) => {
            if (e_2.target === editOverlay) closeStatusEditor();
        });
        panelEl
            .querySelector('[data-action="edit-status"]')
            ?.addEventListener('click', (event_157) => {
                event_157.stopPropagation();
                const latestFriend_3 = window.imApp.getFriendById(friend_8) || friend_8,
                    { snapshot: snapshot_6 } = getSelectedProfileStatus_2(latestFriend_3);
                if (!snapshot_6 || !editOverlay || !editForm) {
                    if (window.showToast) window.showToast('暂无可编辑的状态');
                    return;
                }
                editForm.dataset.statusId = snapshot_6.id;
                const thoughtInput = editForm.elements.namedItem('thought');
                if (thoughtInput) thoughtInput.value = snapshot_6.thought || '';
                const readonly = editForm.querySelector('.chat-profile-status-edit-readonly');
                if (readonly) {
                    const affectionText =
                            typeof snapshot_6.affection === 'number'
                                ? snapshot_6.affection
                                : '未记录',
                        value_162 =
                            typeof snapshot_6.affectionChange === 'number'
                                ? snapshot_6.affectionChange >= 0
                                    ? '+' + snapshot_6.affectionChange
                                    : snapshot_6.affectionChange
                                : '未记录';
                    readonly.textContent = '好感度 ' + affectionText + ' · 本次变化 ' + value_162;
                }
                editOverlay.style.display = 'flex';
                requestAnimationFrame(() => editOverlay.classList.add('active'));
            });
        editForm?.addEventListener('submit', async (e_3) => {
            e_3.preventDefault();
            e_3.stopPropagation();
            const thought_2 = String(editForm.elements.namedItem('thought')?.value || '').trim();
            if (!thought_2) {
                if (window.showToast) window.showToast('状态内容不能为空');
                return;
            }
            const saved_2 = await editProfileStatusSnapshot_2(friend_8, editForm.dataset.statusId, {
                thought: thought_2,
            });
            if (!saved_2) {
                if (window.showToast) window.showToast('状态更新失败');
                return;
            }
            closeStatusEditor();
            const latestFriend_4 = window.imApp.getFriendById(friend_8) || friend_8;
            window.imChat.renderProfilePanel(latestFriend_4, panelEl);
            if (window.showToast) window.showToast('状态已更新');
        });
        panelEl
            .querySelector('[data-action="delete-status"]')
            ?.addEventListener('click', (event) => {
                event.stopPropagation();
                const friend = window.imApp.getFriendById(friend_8.id) || friend_8;
                if (!getProfileStatusHistory_2(friend).length) {
                    window.showToast?.('暂无可删除的状态');
                    return;
                }
                uiState.statusDeleteSelection = new Set();
                window.imChat.renderProfilePanel(friend, panelEl);
            });
    }
    function showProfilePanel_2(friend_9, element_173) {
        if (!friend_9 || !element_173) return;
        const hadLegacyFields = window.imApp.migrateSingleChatProfileStatus
            ? window.imApp.migrateSingleChatProfileStatus(friend_9)
            : false;
        (hadLegacyFields || friend_9._profileStatusNeedsPersistence) &&
            window.imApp.commitScopedFriendChange &&
            void window.imApp.commitScopedFriendChange(
                friend_9,
                (targetFriend) => {
                    window.imApp.migrateSingleChatProfileStatus(targetFriend);
                    delete targetFriend._profileStatusNeedsPersistence;
                },
                {
                    syncActive: true,
                    metaOnly: true,
                    silent: true,
                },
            );
        const uiState_3 = window.imChat.getProfilePanelUiState(friend_9);
        delete uiState_3.statusDeleteSelection;
        uiState_3.open = true;
        uiState_3.selectedHistoryIndex = 0;
        window.imChat.renderProfilePanel(friend_9, element_173);
        element_173.style.display = 'flex';
        requestAnimationFrame(() => {
            element_173.classList.add('active');
        });
    }
    function hideProfilePanel_2(value_176, element_177) {
        const profilePanelUiState_178 = window.imChat.getProfilePanelUiState(value_176);
        delete profilePanelUiState_178.statusDeleteSelection;
        profilePanelUiState_178.open = false;
        if (!element_177) return;
        element_177.classList.remove('active');
        setTimeout(() => {
            !element_177.classList.contains('active') && (element_177.style.display = 'none');
        }, 220);
    }
    function toggleProfilePanel_2(friend_10, panelEl_3) {
        if (!friend_10 || !panelEl_3) return;
        const profilePanelUiState_181 = window.imChat.getProfilePanelUiState(friend_10);
        profilePanelUiState_181.open && panelEl_3.classList.contains('active')
            ? window.imChat.hideProfilePanel(friend_10, panelEl_3)
            : window.imChat.showProfilePanel(friend_10, panelEl_3);
    }
    function refreshProfilePanel_2(value_182, value_183 = {}) {
        const value_184 =
            window.imApp.getFriendById?.(value_182) ||
            (value_182 && typeof value_182 === 'object' ? value_182 : null);
        if (!value_184 || value_184.type === 'group') return false;
        const elementById = document.getElementById('chat-interface-' + value_184.id),
            chatProfilePanelOverlayElement = elementById?.querySelector(
                '.chat-profile-panel-overlay',
            );
        if (!chatProfilePanelOverlayElement) return false;
        if (value_183.reveal === true)
            return (showProfilePanel_2(value_184, chatProfilePanelOverlayElement), true);
        const uiState_4 = window.imChat.getProfilePanelUiState(value_184);
        if (value_183.resetSelection === true) uiState_4.selectedHistoryIndex = 0;
        const contains_186 = chatProfilePanelOverlayElement.classList.contains('active');
        return (
            renderProfilePanel_2(value_184, chatProfilePanelOverlayElement),
            !contains_186 &&
                (chatProfilePanelOverlayElement.classList.remove('active'),
                (chatProfilePanelOverlayElement.style.display = 'none')),
            true
        );
    }
    function applyFriendStatusBarCss_2(value_187) {
        if (!value_187 || value_187.type === 'group' || typeof document === 'undefined') return;
        const replace_188 = encodeURIComponent(String(value_187.id || '')).replace(/%/g, '_'),
            id_2 = 'friend-status-css-' + (replace_188 || 'unknown');
        let elementById_190 = document.getElementById(id_2);
        const string_191 = String(value_187.statusCss || ''),
            value_192 =
                getStatusRenderMode_2(value_187) === 'css' &&
                value_187.statusCssEnabled &&
                string_191.trim(),
            value_193 =
                '#chat-interface-' +
                value_187.id +
                ' .chat-profile-panel-overlay[data-status-css-active="true"]',
            textContent_2 =
                value_192 && window.imApp?.scopeUserCss
                    ? window.imApp.scopeUserCss(string_191, value_193)
                    : '';
        if (!textContent_2) return (elementById_190?.remove(), false);
        !elementById_190 &&
            ((elementById_190 = document.createElement('style')),
            (elementById_190.id = id_2),
            document.head.appendChild(elementById_190));
        if (elementById_190.textContent !== textContent_2)
            elementById_190.textContent = textContent_2;
        return true;
    }
    window.imChat.getProfilePanelData = getProfilePanelData_2;
    window.imChat.getProfilePanelUiState = getProfilePanelUiState_2;
    window.imChat.getProfileStatusHistory = getProfileStatusHistory_2;
    window.imChat.getSelectedProfileStatus = getSelectedProfileStatus_2;
    window.imChat.editProfileStatusSnapshot = editProfileStatusSnapshot_2;
    window.imChat.deleteProfileStatusSnapshot = deleteProfileStatusSnapshot_2;
    window.imChat.buildProfilePanelBody = buildProfilePanelBody_2;
    window.imChat.renderProfilePanel = renderProfilePanel_2;
    window.imChat.showProfilePanel = showProfilePanel_2;
    window.imChat.hideProfilePanel = hideProfilePanel_2;
    window.imChat.toggleProfilePanel = toggleProfilePanel_2;
    window.imChat.refreshProfilePanel = refreshProfilePanel_2;
    window.imApp.sanitizeHtmlTemplate = sanitizeHtmlTemplate_2;
    window.imApp.validateStatusTemplate = validateStatusTemplate_2;
    window.imApp.renderStatusTemplate = renderStatusTemplate_2;
    window.imApp.getStatusRenderMode = getStatusRenderMode_2;
    window.imApp.getActiveStatusTemplate = getActiveStatusTemplate;
    window.imApp.captureStatusPresentation = captureStatusPresentation;
    window.imApp.preserveLegacyStatusPresentation = preserveLegacyStatusPresentation;
    window.imChat.applyFriendStatusBarCss = applyFriendStatusBarCss_2;
    window.imApp.applyFriendStatusBarCss = applyFriendStatusBarCss_2;
});
