(function () {
    const root = document.documentElement;
    if (window.u2NativeBridge?.isNativeAndroid?.()) return;
    const isIPad = !/iPhone|iPod/.test(navigator.userAgent) && (
        /iPad/.test(navigator.userAgent) ||
        (/Mac/.test(navigator.userAgent + navigator.platform) && navigator.maxTouchPoints > 1)
    );
    root.classList.toggle('app-ipad-layout', isIPad);
    const viewport = window.visualViewport;
    const inputTypes = new Set(['text', 'password', 'search', 'number', 'tel', 'url', 'email']);
    const isEditable = field => field && !field.disabled && !field.readOnly && (
        field.isContentEditable || field.tagName === 'TEXTAREA' ||
        (field.tagName === 'INPUT' && inputTypes.has(field.type))
    );

    // Keep the full-screen background and hit target intact. Only the active
    // conversation or sheet reserves space below its contents.
    let frame = 0;
    let owner = null;
    let previousHeight = 0;
    let previousWidth = window.innerWidth;
    function update() {
        frame = 0;
        const field = document.activeElement;
        const height = Math.round(viewport?.height || window.innerHeight);
        const covered = window.innerHeight - height;
        const sameWidth = Math.abs(previousWidth - window.innerWidth) < 48;
        previousWidth = window.innerWidth;
        const usable = !document.hidden && height > 0 && Math.abs((viewport?.scale || 1) - 1) < 0.02;
        const focused = isEditable(field);
        let next = null;
        if (usable && covered > (owner && sameWidth ? 72 : 100)) {
            if (focused) {
                next = field.closest('.active-chat-interface, #offline-chat-view, .bottom-sheet-overlay');
                if (!next && !isIPad && field.closest('#app')) next = root;
            } else if (sameWidth && owner?.isConnected && owner.matches('.active, .active-chat-interface')) {
                // Keep the composer in place during the closing animation.
                next = owner;
            }
        }
        if (next === owner && (!next || height === previousHeight)) return;
        if (owner && owner !== next) {
            owner.classList.remove('app-keyboard-open');
            owner.style.removeProperty('--app-viewport-height');
        }
        owner = next;
        previousHeight = height;
        if (!owner) return;
        const messages = owner.querySelector(':scope > .ins-chat-messages');
        const pinned = messages && messages.scrollHeight - messages.clientHeight - messages.scrollTop < 32;
        owner.style.setProperty('--app-viewport-height', height + 'px');
        owner.classList.add('app-keyboard-open');
        if (pinned) messages.scrollTop = messages.scrollHeight;
    }
    function schedule() {
        if (!frame) frame = requestAnimationFrame(update);
    }
    if (!isIPad) {
        window.appViewport = { managed: true, refresh: schedule };
        root.classList.add('app-viewport-managed');
    }
    viewport?.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    window.addEventListener('pageshow', schedule);
    document.addEventListener('visibilitychange', schedule);
    document.addEventListener('focusin', schedule, true);
    document.addEventListener('focusout', schedule, true);
    schedule();
})();
