(() => {
    const byId = (id) => document.getElementById('lock-settings-' + id);
    const lock = window.u2StartupLock;
    const view = byId('view');
    const entry = byId('entry');
    const header = view.querySelector('.lock-settings-header');
    const content = view.querySelector('.lock-settings-content');
    const preview = view.querySelector('.lock-settings-preview');
    const delay = byId('delay');
    const notifications = byId('notifications');
    const codeState = byId('code-state');
    const wallpaper = byId('wallpaper');
    const imageRow = byId('image-row');
    const file = byId('file');
    const chooseFile = byId('choose-file');
    const openLink = byId('open-link');
    const passcodeModal = byId('passcode-modal');
    const passcodeForm = passcodeModal.querySelector('form');
    const enter = byId('enter-code');
    const confirm = byId('confirm-code');
    const mismatch = passcodeForm.querySelector('.lock-settings-error');
    const store = passcodeForm.querySelector('button[type="submit"]');
    const changeCode = byId('change-code');
    const linkModal = byId('link-modal');
    const linkForm = linkModal.querySelector('form');
    const link = byId('url');
    const linkPreview = linkForm.querySelector('.lock-settings-link-preview');
    const previewLabel = linkPreview.querySelector('span');
    const use = linkForm.querySelector('button[type="submit"]');
    let previewTimer;
    let pendingImage;
    let loadedUrl = '';

    function sync() {
        const settings = lock.getSettings();
        delay.value = String(settings.delay);
        notifications.value = settings.notifications;
        wallpaper.value = settings.wallpaper;
        imageRow.hidden = settings.wallpaper !== 'custom';
        codeState.textContent = lock.hasPasscode() ? 'Set' : 'Not Set';
    }

    function saveSettings(changes) {
        if (lock.setSettings(changes)) return true;
        showToast('Could not save lock screen settings.');
        sync();
        return false;
    }

    new ResizeObserver(([size]) => {
        if (size.contentRect.width) {
            preview.style.setProperty('--lock-preview-scale', size.contentRect.width / 393);
        }
    }).observe(preview);

    entry.addEventListener('click', (event) => {
        event.stopPropagation();
        sync();
        content.scrollTop = 0;
        lock.setPreview(preview);
        openView(view);
    });
    byId('back').addEventListener('click', () => closeView(view));
    view.addEventListener('u2:view-closing', () => {
        for (const modal of [passcodeModal, linkModal]) {
            if (modal.classList.contains('active')) closeView(modal);
        }
        lock.setPreview(null);
    });
    delay.addEventListener('change', () => saveSettings({ delay: Number(delay.value) }));
    notifications.addEventListener('change', () => saveSettings({ notifications: notifications.value }));
    wallpaper.addEventListener('change', () => {
        if (saveSettings({ wallpaper: wallpaper.value })) sync();
    });
    byId('now').addEventListener('click', lock.lockNow);

    function bindModal(modal, trigger, reset) {
        const close = modal.querySelector('.shopping-modal-close');
        trigger.addEventListener('click', () => {
            reset();
            header.inert = content.inert = true;
            openView(modal);
            close.focus({ preventScroll: true });
        });
        close.addEventListener('click', () => closeView(modal));
        modal.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            event.stopPropagation();
            closeView(modal);
        });
        modal.addEventListener('u2:view-closing', () => {
            reset();
            header.inert = content.inert = false;
            requestAnimationFrame(() => {
                if (view.classList.contains('active') && lock.released) {
                    trigger.focus({ preventScroll: true });
                }
            });
        });
    }

    function validatePasscode() {
        const first = enter.value;
        const second = confirm.value;
        const complete = first.length === 6 && second.length === 6;
        mismatch.hidden = !complete || first === second;
        store.disabled = !complete || first !== second;
    }

    for (const field of [enter, confirm]) {
        field.addEventListener('input', () => {
            field.value = field.value.replace(/\D/g, '').slice(0, 6);
            validatePasscode();
        });
    }
    bindModal(passcodeModal, changeCode, () => {
        passcodeForm.reset();
        validatePasscode();
    });
    passcodeForm.addEventListener('submit', (event) => {
        event.preventDefault();
        validatePasscode();
        if (store.disabled) return;
        if (!lock.setPasscode(enter.value)) {
            showToast('Could not save the passcode.');
            return;
        }
        closeView(passcodeModal);
        sync();
    });

    function clearLinkPreview() {
        clearTimeout(previewTimer);
        if (pendingImage) {
            pendingImage.onload = pendingImage.onerror = null;
            pendingImage.remove();
            pendingImage.removeAttribute('src');
            pendingImage = null;
        }
        loadedUrl = '';
        use.disabled = true;
        previewLabel.hidden = false;
        previewLabel.textContent = 'Preview';
    }

    link.addEventListener('input', () => {
        clearLinkPreview();
        let url;
        try {
            url = new URL(link.value.trim());
        } catch (_) {
            return;
        }
        if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return;
        previewTimer = setTimeout(() => {
            const image = pendingImage = new Image();
            image.alt = '';
            image.onload = () => {
                loadedUrl = url.href;
                previewLabel.hidden = true;
                linkPreview.append(image);
                use.disabled = false;
            };
            image.onerror = () => { previewLabel.textContent = 'Could not load image'; };
            image.src = url.href;
        }, 250);
    });
    bindModal(linkModal, openLink, () => {
        linkForm.reset();
        clearLinkPreview();
    });
    linkForm.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!loadedUrl || wallpaper.value !== 'custom') return;
        if (saveSettings({ url: loadedUrl, usePhoto: false })) closeView(linkModal);
    });

    chooseFile.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
        const photo = file.files[0];
        file.value = '';
        if (!photo || wallpaper.value !== 'custom') return;
        chooseFile.disabled = openLink.disabled = wallpaper.disabled = true;
        const url = URL.createObjectURL(photo);
        try {
            await new Promise((resolve, reject) => {
                const image = new Image();
                image.onload = resolve;
                image.onerror = reject;
                image.src = url;
            });
            if (!await lock.setPhoto(photo)) throw new Error('Could not save wallpaper');
        } catch (_) {
            showToast('Could not use this photo as wallpaper.');
        } finally {
            URL.revokeObjectURL(url);
            chooseFile.disabled = openLink.disabled = wallpaper.disabled = false;
            sync();
        }
    });
})();
