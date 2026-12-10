(() => {
    const wake = document.querySelector('#startup-lock .startup-lock-wake');
    const lock = window.u2StartupLock;
    const list = wake.querySelector('.startup-lock-notice-list');
    let account;
    let previewWake;
    let drag;

    function currentAccount() {
        const session = window.u2Auth?.getSession?.();
        return document.body.classList.contains('u2-login-locked')
            ? ''
            : String(session?.username || '').trim().toLowerCase();
    }

    function relativeTime(timestamp, now) {
        const minutes = Math.max(0, Math.round((now - timestamp) / 60000));
        if (minutes < 1) return 'now';
        if (minutes < 60) return minutes + 'm ago';
        const hours = Math.round(minutes / 60);
        if (hours < 24) return hours + 'h ago';
        const date = new Date(timestamp);
        return (date.getMonth() + 1) + '/' + date.getDate();
    }

    function updateTimes(now = Date.now()) {
        for (const screen of [wake, previewWake]) {
            screen?.querySelectorAll('.startup-lock-notice-time').forEach((time) => {
                time.textContent = relativeTime(Number(time.dataset.timestamp), now);
            });
        }
    }

    function element(tag, className, text) {
        const node = document.createElement(tag);
        node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    async function addAvatar(container, note) {
        let source = note.avatarUrl;
        if (note.avatarAssetId) {
            try {
                source = await window.appStorage?.getAssetUrl(note.avatarAssetId) || source;
            } catch (_) {}
        }
        if (typeof source !== 'string' || !/^(?:https?:|blob:|data:image\/|\.?\/|assets\/)/i.test(source)) return;
        const image = new Image();
        image.alt = '';
        image.draggable = false;
        image.addEventListener('error', () => image.remove(), { once: true });
        image.src = source;
        container.append(image);
    }

    function card(note) {
        const row = element('article', 'startup-lock-notice-card');
        row.dataset.messageId = note.id;
        row.setAttribute('role', 'listitem');
        const name = note.name;
        const avatar = element('span', 'startup-lock-notice-avatar', Array.from(name)[0] || '?');
        avatar.setAttribute('aria-hidden', 'true');
        void addAvatar(avatar, note);
        const copy = element('div', 'startup-lock-notice-copy');
        const meta = element('div', 'startup-lock-notice-meta');
        const time = element('time', 'startup-lock-notice-time');
        time.dataset.timestamp = note.timestamp;
        time.dateTime = new Date(note.timestamp).toISOString();
        meta.append(element('strong', 'startup-lock-notice-name', name), time);
        copy.append(meta, element('p', 'startup-lock-notice-text', note.text));
        row.append(avatar, copy);
        return row;
    }

    function visibleNotes(settings) {
        return account?.name === currentAccount() && settings.notifications === 'show' ? account.items : [];
    }

    function render({ anchorBottom = false } = {}) {
        const settings = lock.getSettings();
        const notes = visibleNotes(settings);
        for (const screen of [wake, previewWake]) {
            if (!screen?.isConnected) continue;
            const panel = screen.querySelector('.startup-lock-notifications');
            const rows = panel.querySelector('.startup-lock-notice-list');
            const distanceFromBottom = anchorBottom ? 0 : Math.max(0, rows.scrollHeight - rows.clientHeight - rows.scrollTop);
            panel.hidden = notes.length === 0;
            screen.classList.toggle('has-lock-notifications', notes.length > 0);
            screen.querySelector('.startup-lock-music').hidden = !settings.layout.music || notes.length > 0;
            rows.replaceChildren(...notes.map(card));
            rows.scrollTop = rows.scrollHeight - rows.clientHeight - distanceFromBottom;
        }
        updateTimes();
        lock.refreshLayoutData();
    }

    function persist(state) {
        const snapshot = state.items.slice();
        state.writes = state.writes.then(() => window.appStorage.setMeta(state.key, snapshot))
            .catch((error) => console.warn('[Lock Screen] Could not store notifications', error));
    }

    function activate() {
        const name = currentAccount();
        if (!name || account?.name === name) {
            render();
            return;
        }
        const state = account = {
            name,
            key: 'lockScreenMessages:' + name,
            items: [],
            writes: Promise.resolve(),
        };
        state.ready = Promise.resolve().then(() => window.appStorage.getMeta(state.key)).then((saved) => {
            if (Array.isArray(saved)) state.items = saved;
            if (state === account) render();
        }).catch((error) => console.warn('[Lock Screen] Could not load notifications', error));
        render();
    }

    function queueReply(friend, message) {
        if (lock.getSettings().notifications !== 'show' || friend?.type !== 'char' ||
            message?.role !== 'assistant' || (message.type && message.type !== 'text') ||
            message.deliveryStatus === 'blocked') return;
        const name = currentAccount();
        const text = typeof message.content === 'string' ? message.content.trim() : '';
        if (!name || !text || !message.id) return;
        if (account?.name !== name) activate();
        const state = account;
        const note = {
            id: String(message.id),
            name: friend.nickname || friend.realName || 'Char',
            text,
            timestamp: Number(message.timestamp) || Date.now(),
            avatarUrl: friend.avatarUrl || '',
            avatarAssetId: friend.avatarAssetId || '',
        };
        void state.ready.then(() => {
            if (state !== account || currentAccount() !== name || state.items.some((item) => item.id === note.id)) return;
            state.items.unshift(note);
            persist(state);
            render();
        });
    }

    function resetDrag() {
        if (!drag) return;
        drag.row.style.removeProperty('transform');
        drag.row.style.removeProperty('opacity');
        drag = null;
    }

    list.addEventListener('pointerdown', (event) => {
        const row = event.target.closest('.startup-lock-notice-card');
        if (!row || !event.isPrimary || event.button !== 0) return;
        drag = { row, id: event.pointerId, x: event.clientX, y: event.clientY, sideways: false };
    });

    list.addEventListener('pointermove', (event) => {
        if (drag?.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.sideways) {
            if (Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) return resetDrag();
            if (dx >= -8 || -dx < Math.abs(dy) * 1.2) return;
            drag.sideways = true;
            list.setPointerCapture(event.pointerId);
        }
        drag.row.style.transform = 'translateX(' + Math.min(0, dx) + 'px)';
        drag.row.style.opacity = String(Math.max(.25, 1 + dx / drag.row.offsetWidth));
    });

    list.addEventListener('pointerup', (event) => {
        if (drag?.id !== event.pointerId) return;
        const dx = drag.x - event.clientX;
        const dy = Math.abs(drag.y - event.clientY);
        const dismiss = dx > Math.max(40, drag.row.offsetWidth * .14, dy * 1.2);
        const id = drag.row.dataset.messageId;
        resetDrag();
        if (!dismiss || !account) return;
        account.items = account.items.filter((note) => note.id !== id);
        persist(account);
        render();
    });
    list.addEventListener('pointercancel', resetDrag);
    list.addEventListener('lostpointercapture', (event) => {
        if (event.target === list) resetDrag();
    });

    window.addEventListener('u2:main-interface-ready', activate);
    window.u2LockNotifications = {
        queueReply,
        count: () => visibleNotes(lock.getSettings()).length,
        render,
        updateTimes,
        setPreview(screen) {
            previewWake = screen?.querySelector('.startup-lock-wake');
            render({ anchorBottom: true });
        },
    };
})();
