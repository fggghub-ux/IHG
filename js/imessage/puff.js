window.imPuff = (() => {
    const enabled = f => f?.type === 'char' && f.puff?.enabled === true;
    const defaults = { userOn: '捏个user丸', userOff: 'user瘪叽叽', charOn: '捏个char丸', charOff: 'char瘪叽叽' };
    const sections = () => ['user', 'char'].map(side => {
        const title = side === 'user' ? 'TA 捏你时' : '你捏 TA 时';
        return `<section class="puff-fields"><h3>${title}</h3>${['On','Off'].map(state => {
            const key = side + state;
            const label = state === 'On' ? '鼓起时' : '瘪回时';
            return `<label class="im-emoji-field"><input name="${key}" aria-label="${title}${label}" placeholder="${defaults[key]}" maxlength="12"></label>`;
        }).join('')}</section>`;
    }).join('');

    function prompt(friend) {
        const state = side => friend.puff.starts?.[side] ? '鼓起' : '正常';
        return `「捏一捏」是一种头像互动方式。捏一下头像会使其像河豚一样鼓起来，再捏一下则会撒气瘪回原样。这一行为可能表达撒娇、赌气、调皮、想引起注意、寻求安慰或亲昵等情绪，具体含义请结合当下语境理解。

你可以根据自身性格、情绪与聊天语境，主动捏一捏 User 或自己的头像。当 User 捏了你或自己的头像时，你也可以自然地对此作出回应。

当前头像状态：User ${state('user')}，你${state('char')}。在 chat_json 数组中用 {"type":"puff","target":"user"} 捏 User，用 {"type":"puff","target":"self"} 捏自己。可单独使用或搭配消息，提示文本由 User 设置。`;
    }
    function describe(friend, message) {
        if (!enabled(friend) || !message.payload) return '';
        const {actor, target, on} = message.payload;
        const who = side => side === 'user' ? 'User' : '你';
        return `[捏一捏：${who(actor)}捏了${actor === target ? '自己' : who(target)}的头像，头像${on ? '鼓起来了' : '瘪回去了'}。提示：${message.content}]`;
    }
    function parse(action, allowed) {
        if (!allowed || !['user','self'].includes(action.target)) return null;
        return { kind: 'puff', action: { target: action.target } };
    }

    const selectors = {
        user: '.im-message-avatar.is-user, .user-header .chat-header-avatar',
        char: '.im-message-avatar.is-assistant, .ai-header .chat-header-avatar'
    };
    const rowOf = avatar => avatar.closest('.chat-row');
    function latest(container, side) {
        if (!container) return null;
        const avatars = container.querySelectorAll(selectors[side]);
        for (let i = avatars.length - 1; i >= 0; i--) {
            const avatar = avatars[i];
            if (!rowOf(avatar) || avatar.matches('.has-prev > [data-position="first"], .has-next > [data-position="last"]')) continue;
            return avatar;
        }
        return null;
    }

    // Keep the first affected message independent of the deletable notice.
    function decorate(row, friend, message) {
        const side = message.role === 'user' ? 'user' : 'char';
        const start = friend.puff.starts?.[side];
        if (!start || !row.querySelector(selectors[side])) return;
        if (String(message.id) === start.id || Number(message.timestamp) > start.time ||
            (Number(message.timestamp) === start.time && message.__messageOrder > start.order)) {
            row.dataset.puffed = side;
        }
    }

    function animate(avatar, on) {
        if (!avatar || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (on) {
            const frames = [{ scale: '1' }];
            for (let i = 1; i <= 4; i++) {
                const scale = 1.96 - .96 * Math.pow(1 - i / 4, 1.6);
                frames.push({ offset: (i - .6) / 4, scale: `${scale * 1.07} ${scale * .93}` },
                    { offset: i / 4, scale: String(scale) });
            }
            avatar.animate(frames, {duration: 920});
        } else {
            avatar.animate([
                {scale:'1.96'}, {offset:.08,scale:'2.16 1.76',rotate:'-5deg'},
                {offset:.17,scale:'1.72 2.12',rotate:'5deg',translate:'3px -4px'},
                {offset:.28,scale:'1.22',rotate:'-14deg',translate:'-9px -12px'},
                {offset:.39,scale:'.67',rotate:'12deg',translate:'7px -20px'},
                {offset:.48,scale:'.27',rotate:'-8deg',translate:'-3px -26px'},
                {offset:.55,scale:'0',translate:'1px -30px',opacity:0},
                {offset:.56,scale:'0',translate:'none',opacity:0,easing:'cubic-bezier(.34,1.56,.5,1)'},
                {scale:'1',opacity:1}
            ], {duration:1120});
        }
    }

    const pending = new Set();
    async function toggle(friend, actor, target, run) {
        if (!enabled(friend)) return false;
        const lock = friend.id + ':' + target;
        if (pending.has(lock)) return false;
        const container = document.getElementById('chat-interface-' + friend.id)?.querySelector('.ins-chat-messages');
        const avatar = latest(container, target);
        const row = avatar && rowOf(avatar);
        const previous = friend.puff.starts?.[target];
        const on = !previous;
        const role = target === 'user' ? 'user' : 'assistant';
        const anchor = row ? window.imChat.getRenderedMessage(row, friend) || row.dataset :
            friend.messages?.findLast(m => m.role === role && !m.hidden && m.type !== 'system_notice');
        const start = on ? { id: String(row?.dataset.messageId || anchor?.id || ''),
            time: Number(anchor?.timestamp) || Date.now(), order: anchor?.__messageOrder ?? -1 } : null;
        const key = target + (on ? 'On' : 'Off');
        const text = friend.puff[key] || defaults[key];
        const save = value => window.imApp.commitScopedFriendChange(friend, f => {
            if (enabled(f)) f.puff.starts = { ...f.puff.starts, [target]: value };
        }, { metaOnly: true, silent: true, syncSettings: true });
        pending.add(lock);
        try {
            if (!await save(start) || !enabled(friend)) return false;
            if (!await window.imPat.append(friend, 'puff', { actor, target, on }, text, run)) {
                await save(previous);
                return false;
            }
            if (container && enabled(friend)) {
                if (on && row) row.dataset.puffed = target;
                if (!on) container.querySelectorAll(`[data-puffed="${target}"]`).forEach(r => delete r.dataset.puffed);
                animate(avatar, on);
            }
            return true;
        } finally {
            pending.delete(lock);
        }
    }

    const bindings = new WeakMap();
    function bind(friend, container) {
        const active = enabled(friend);
        const binding = bindings.get(container);
        if (!active && !binding) return;
        if (binding && active && binding.id === friend.id) return;
        if (binding) {
            binding.stop();
            bindings.delete(container);
            container.classList.remove('puff-enabled');
            container.querySelectorAll('[data-puffed]').forEach(row => delete row.dataset.puffed);
        }
        if (!active) return;
        container.classList.add('puff-enabled');
        const controller = new AbortController();
        const listen = (type, fn) => container.addEventListener(type, fn, {signal:controller.signal, capture:true});
        let press, suppress;
        function cancel() {
            clearTimeout(press?.timer);
            press = null;
        }
        listen('pointerdown', e => {
            cancel();
            suppress = null;
            if (e.button !== 0 || !e.isPrimary) return;
            const avatar = e.target.closest('.im-message-avatar, .chat-header-avatar');
            if (!avatar) return;
            const target = avatar.matches(selectors.user) ? 'user' : 'char';
            if (latest(container, target) !== avatar) return;
            if (e.isTrusted && e.pointerType === 'mouse') avatar.setPointerCapture(e.pointerId);
            press = {x:e.clientX, y:e.clientY, timer:setTimeout(() => {
                const live = window.imData.currentActiveFriend;
                if (live?.id !== friend.id || !enabled(live) || !avatar.isConnected || latest(container,target) !== avatar) return;
                window.imFling.cancelPress(container);
                suppress = avatar;
                toggle(live, 'user', target).catch(() => false).then(ok => {
                    if (!ok) window.showToast('捏一捏保存失败');
                });
            },400)};
        });
        listen('pointermove', e => {
            if (press && Math.hypot(e.clientX-press.x,e.clientY-press.y) > 8) cancel();
        });
        for (const type of ['pointerup','pointercancel','scroll']) listen(type,cancel);
        listen('contextmenu', e => { if (e.target.closest('.im-message-avatar, .chat-header-avatar')) e.preventDefault(); });
        listen('click', e => {
            if (suppress?.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); }
            suppress = null;
        });
        bindings.set(container, {id:friend.id, stop() { cancel(); controller.abort(); }});
    }
    return { key: 'puff', title: '捏一捏', enabled, sections, prompt, describe, parse, bind, decorate,
        execute: (friend, action, run) => toggle(friend, 'char', action.target === 'self' ? 'char' : 'user', run) };
})();
