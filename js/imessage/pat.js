window.imPat = (() => {
    const enabled = friend => friend?.type === 'char' && friend.pat?.enabled === true;
    const name = friend => friend.nickname || friend.realName || 'TA';
    const clean = (value, limit) => typeof value === 'string'
        ? Array.from(value.trim().replace(/[\r\n]+/g, ' ')).slice(0, limit).join('') : '';
    const verb = (settings, actor) => settings?.[actor + 'Verb'] || '拍了拍';
    const suffix = (settings, target) => settings?.[target + 'Suffix'] || '';
    const current = id => window.imData.friends.find(f => String(f.id) === String(id));
    const messages = id => document.getElementById('chat-interface-' + id)?.querySelector('.ins-chat-messages');

    function setup(commit, feature = null) {
        const key = feature?.key || 'pat';
        const title = feature?.title || '拍一拍';
        const button = document.getElementById('chat-' + key + '-options');
        function refresh(friend) {
            button.querySelector('span').textContent = (feature || window.imPat).enabled(friend) ? 'On' : 'Off';
            const container = messages(friend.id);
            if (container) (feature || window.imPat).bind(friend, container);
        }
        button.onclick = () => {
            const friend = window.imData.currentSettingsFriend;
            if (friend?.type !== 'char') return;
            const dialog = document.createElement('dialog');
            dialog.className = 'im-emoji-dialog im-pat-dialog';
            dialog.setAttribute('aria-label', title);
            const section = (actor, target, title, object, hint) => `
                <section>
                    <h3>${title}</h3><output></output>
                    <div class="pat-fields">
                        <label class="im-emoji-field"><input name="${actor}Verb" aria-label="${title}的动作" placeholder="拍了拍" maxlength="6"></label>
                        <span>${object}</span>
                        <label class="im-emoji-field"><input name="${target}Suffix" aria-label="${title}的后缀" placeholder="${hint}" maxlength="12"></label>
                    </div>
                </section>`;
            dialog.innerHTML = `<form autocomplete="off" tabindex="-1" autofocus>
                <div class="im-emoji-header">
                    <button type="button" aria-label="填写说明"></button>
                    <h2>${title}</h2>
                    <button type="button" aria-label="取消"><i class="fas fa-times"></i></button>
                </div>
                ${feature ? feature.sections() : section('char','user','TA 拍你时','你','的小腹') + section('user','char','你拍 TA 时','TA','的脸')}
                <div class="im-emoji-actions"><button type="button">关闭</button><button type="submit">保存并应用</button></div>
            </form><div class="toast-bubble" role="status"></div>`;
            const form = dialog.querySelector('form');
            const [help, cancel, off, save] = form.querySelectorAll('button');
            const toast = dialog.querySelector('.toast-bubble');
            let timer;
            function hint(text) {
                toast.textContent = text;
                toast.classList.add('show');
                clearTimeout(timer);
                timer = setTimeout(() => toast.classList.remove('show'), 4000);
            }
            help.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="10" cy="10" r="8.3"/><path d="M10 9v6"/><circle cx="10" cy="6" r=".5"/></svg>';
            help.onclick = () => hint(feature ? '最多 12 字' : '动作填动词，最多 6 字，留空默认“拍了拍”。后缀填被拍的部位或短句，最多 12 字。拍自己时用自己的动作和后缀，TA 也可修改双方设置。');
            const fields = form.querySelectorAll('input');
            for (const input of fields) input.value = friend[key]?.[input.name] || '';
            const [a,b] = form.querySelectorAll('output');
            const data = () => Object.fromEntries(Array.from(fields, input => [input.name, clean(input.value, input.maxLength)]));
            if (!feature) form.oninput = () => {
                const draft = data();
                a.textContent = '"' + name(friend) + '" ' + verb(draft,'char') + '你' + draft.userSuffix;
                b.textContent = '你' + verb(draft,'user') + ' "' + name(friend) + '"' + draft.charSuffix;
            };
            form.oninput?.();
            async function apply(on) {
                if (window.imData.currentSettingsFriend?.id !== friend.id || save.disabled) return;
                const draft = on ? data() : {};
                save.disabled = off.disabled = true;
                try {
                    if (!await commit(target => {
                        const next = { ...target[key], ...draft, enabled: on };
                        if (key === 'puff' && !on) delete next.starts;
                        target[key] = next;
                    }, { silent: true, syncActive: true })) throw Error();
                    refresh(current(friend.id));
                    dialog.close();
                } catch {
                    save.disabled = off.disabled = false;
                    hint('保存失败，请重试');
                }
            }
            form.onsubmit = event => { event.preventDefault(); apply(true); };
            off.onclick = () => apply(false);
            cancel.onclick = () => dialog.close();
            dialog.onclick = event => {
                if (event.target !== dialog) return;
                const r = dialog.getBoundingClientRect();
                if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
            };
            dialog.onclose = () => { clearTimeout(timer); dialog.remove(); };
            document.body.append(dialog);
            dialog.showModal();
        };
        return refresh;
    }

    function describe(friend, pat, api = false) {
        const self = pat.actor === pat.target;
        const label = '"' + name(friend) + '"';
        const subject = pat.actor === 'user' ? (api ? 'User' : '我') : (api ? '你' : label + ' ');
        const object = self ? '自己' : pat.target === 'user' ? (api ? 'User' : '我') : (api ? '你' : ' ' + label);
        return subject + pat.verb + object + pat.suffix;
    }

    async function append(friend, kind, payload, content, run) {
        const message = {
            id: (kind === 'pat_change' ? 'pat' : kind) + '-' + (crypto.randomUUID?.() || crypto.getRandomValues(new Uint32Array(4)).join('-')),
            role: 'system', type: 'system_notice', noticeKind: kind, timestamp: Date.now(),
            actorRole: payload.actor === 'user' ? 'user' : 'assistant', content, payload,
            ...(run ? { apiRunId: run } : {})
        };
        if (!await window.imApp.appendFriendMessage(friend.id, message, { silent: true })) return false;
        const container = messages(friend.id);
        if (container && String(window.imData.currentActiveFriend?.id) === String(friend.id)) {
            window.imChat.renderMessageBubble(message, current(friend.id), container, message.timestamp);
        }
        return true;
    }

    async function touch(friend, actor, action, run) {
        const target = action.target === 'self' ? actor : action.target;
        const pat = { actor, target, verb: clean(action.verb, 6) || verb(friend.pat, actor),
            suffix: typeof action.suffix === 'string' ? clean(action.suffix, 12) : suffix(friend.pat, target) };
        return append(friend, 'pat', pat, describe(friend, pat), run);
    }

    async function execute(friend, action, run) {
        if (!enabled(friend)) return false;
        if (action.type === 'pat') return touch(friend, 'char', action, run);
        const target = action.target === 'self' ? 'char' : 'user';
        const next = { ...friend.pat };
        if (typeof action.verb === 'string') next[target + 'Verb'] = clean(action.verb, 6);
        if (typeof action.suffix === 'string') next[target + 'Suffix'] = clean(action.suffix, 12);
        const changed = suffix(next, target) !== suffix(friend.pat, target);
        if (!changed && verb(next, target) === verb(friend.pat, target)) return true;
        if (!await window.imApp.commitScopedFriendChange(friend, f => { f.pat = next; }, { metaOnly: true, silent: true })) return false;
        if (!changed) return true;
        const text = name(friend) + ' 更改了' + (target === 'char' ? '自己' : '你') + '的拍一拍后缀为「' + suffix(next,target) + '」';
        return append(friend, 'pat_change', { actor: 'char', target }, text, run);
    }

    function prompt(friend) {
        const p = friend.pat;
        return '拍一拍是无言的触碰，不是一句话。注意 User 拍你或拍自己的每次互动，结合当前语境自然反应，可以回拍动作，也可以说话，看你此刻是什么状态；当没发生过是不对的。\n你可以偶尔使用 {"type":"pat","target":"user"} 主动拍用户，也可用 {"type":"pat","target":"self"} 拍自己。拍一拍无需每轮使用，但应自然融入日常互动，避免长期缺乏主动性或对 User 的拍一拍无动于衷。\n以上动作写入 chat_json 数组，可单独使用或搭配消息。可选 verb（动作≤6字）、suffix（后缀≤12字）仅本次生效，省略用发起人的动作和被拍者的后缀。永久修改用 {"type":"pat_update","target":"self","verb":"拍了拍","suffix":"的脸"}，target 为 self 或 user，只填要改的字段，空串重置。拍一拍可单独成轮，免除气泡数量要求。当前设置 ' +
            JSON.stringify({ self: { verb: verb(p,'char'), suffix: suffix(p,'char') }, user: { verb: verb(p,'user'), suffix: suffix(p,'user') } });
    }

    const shakeTimers = new WeakMap();
    function feedback(avatar) {
        requestAnimationFrame(() => {
            clearTimeout(shakeTimers.get(avatar));
            avatar.classList.remove('poke-avatar-shake');
            void avatar.offsetWidth;
            avatar.classList.add('poke-avatar-shake');
            shakeTimers.set(avatar, setTimeout(() => {
                avatar.classList.remove('poke-avatar-shake');
                shakeTimers.delete(avatar);
            }, 650));
            try { navigator.vibrate?.(5); } catch { /* 设备可能禁用触感反馈 */ }
        });
    }

    const taps = new WeakMap();
    function onTap(event) {
        const avatar = event.target.closest('.im-message-avatar, .chat-header-avatar');
        if (!avatar) return;
        const container = event.currentTarget;
        if (window.imFling.consumed(container)) {
            taps.delete(container);
            return;
        }
        const previous = taps.get(container);
        if (previous?.avatar !== avatar || event.timeStamp - previous.time > 350) {
            taps.set(container, { avatar, time: event.timeStamp });
            return;
        }
        taps.delete(container);
        const friend = current(window.imData.currentActiveFriend?.id);
        if (!enabled(friend) || messages(friend.id) !== container) return;
        feedback(avatar);
        const target = avatar.matches('.is-user, .user-header .chat-header-avatar') ? 'user' : 'char';
        touch(friend, 'user', { target }).catch(() => false).then(ok => { if (!ok) window.showToast('拍一拍保存失败'); });
    }
    function bind(friend, container) {
        const active = enabled(friend);
        if (active === container.classList.contains('pat-enabled')) return;
        container.classList.toggle('pat-enabled', active);
        container[active ? 'addEventListener' : 'removeEventListener']('click', onTap, true);
        taps.delete(container);
    }
    function parse(action, allowed) {
        if (!allowed || !['self', 'user'].includes(action.target)) return null;
        if (action.type === 'pat_update' && typeof action.verb !== 'string' && typeof action.suffix !== 'string') return null;
        return { kind: 'pat', action };
    }
    return { setup, append, parse, bind, describe, prompt, enabled, execute };
})();
