(() => {
    // Keep the tablet scroll boundary independent of text input.
    const isTablet = !/iPhone|iPod/.test(navigator.userAgent) && (
        /iPad/.test(navigator.userAgent) ||
        (/Mac/.test(navigator.userAgent + navigator.platform) && navigator.maxTouchPoints > 1)
    );
    document.documentElement.classList.toggle('app-ipad-layout', isTablet);

    const viewport = window.visualViewport;
    if (!viewport || window.u2NativeBridge?.isNativeAndroid?.()) return;

    // Browsers that resize the layout already fit the page. Only constrain
    // the active surface when an overlay actually covers part of it.
    const inputTypes = new Set(['text', 'search', 'number', 'tel', 'email', 'url', 'password']);
    function activeSurface() {
        if (document.hidden || viewport.height <= 0 || Math.abs(viewport.scale - 1) >= 0.02) return null;
        const field = document.activeElement;
        if (!field || field.disabled || field.readOnly) return null;
        if (!field.isContentEditable && field.tagName !== 'TEXTAREA' &&
            !(field.tagName === 'INPUT' && inputTypes.has(field.type))) return null;
        // Ignore small changes from browser chrome.
        if (document.documentElement.clientHeight - viewport.height <= 96) return null;
        return field.closest(
            '#u2-login-screen, #app > :is(.app-view, .settings-view, .edit-view, .bottom-sheet-overlay)'
        );
    }

    let surface = null;
    let frame = 0;
    function sync() {
        frame = 0;
        const next = activeSurface();
        if (surface && surface !== next) {
            surface.classList.remove('fit-visible-area');
            surface.style.removeProperty('--visible-height');
            surface.style.removeProperty('--visible-top');
        }
        surface = next;
        if (!surface) return;
        const top = surface.id === 'u2-login-screen' ? viewport.offsetTop : viewport.pageTop;
        surface.style.setProperty('--visible-height', Math.round(viewport.height) + 'px');
        surface.style.setProperty('--visible-top', Math.max(0, Math.round(top || 0)) + 'px');
        surface.classList.add('fit-visible-area');
    }

    function schedule() {
        if (!frame) frame = requestAnimationFrame(sync);
    }
    document.addEventListener('focusin', schedule);
    document.addEventListener('focusout', schedule);
    document.addEventListener('visibilitychange', schedule);
    viewport.addEventListener('resize', schedule);
    viewport.addEventListener('scroll', schedule);
    window.addEventListener('pageshow', schedule);
})();
