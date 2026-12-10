(() => {
    const lock = window.u2StartupLock;
    const layout = window.u2LockLayout;
    const view = document.getElementById('lock-editor');
    const stage = view.querySelector('.lock-editor-stage');
    const top = view.querySelector('.lock-editor-top');
    const add = view.querySelector('.lock-editor-add');
    const tray = view.querySelector('.lock-editor-tray');
    const cards = view.querySelector('.lock-editor-cards');
    const mask = view.querySelector('.lock-editor-sheet-mask');
    const dateInput = mask.querySelector('input[type="text"]');
    const sizeInput = mask.querySelector('input[type="range"]');
    const languages = mask.querySelector('.lock-editor-languages');
    const entry = document.getElementById('lock-settings-edit');
    const settingsView = document.getElementById('lock-settings-view');
    let draft;
    let screen;
    let targetSlot = null;
    let sheetTrigger;
    let drag;
    let ignoreDragClick = false;

    function button(label, action, className, accessibleLabel) {
        const element = document.createElement('button');
        element.type = 'button';
        element.textContent = label;
        element.dataset.lockAction = action;
        if (className) element.className = className;
        if (accessibleLabel) element.setAttribute('aria-label', accessibleLabel);
        return element;
    }

    for (const [code, name] of Object.entries(layout.languages)) {
        const option = button('', 'language');
        option.dataset.language = code;
        option.append(document.createElement('span'), Object.assign(document.createElement('small'), { textContent: name }));
        languages.append(option);
    }

    const samples = new Map();
    for (const [id, name] of Object.entries(layout.widgetNames)) {
        const option = button('', 'widget', 'lock-editor-card');
        option.dataset.widgetId = id;
        const tile = document.createElement('span');
        tile.className = 'lock-editor-tile';
        if (id === 'music') {
            tile.innerHTML = '<span class="lock-editor-music-sample"><i class="lock-editor-music-art"></i>' +
                '<span class="lock-editor-music-track"><i></i></span><span class="lock-editor-music-keys">' +
                '<i></i><i></i><i></i></span></span>';
        } else {
            tile.append(layout.widget(id, 'en', true));
        }
        tile.setAttribute('aria-hidden', 'true');
        const title = Object.assign(document.createElement('strong'), { textContent: name });
        const state = document.createElement('small');
        option.append(tile, title, state);
        cards.append(option);
        samples.set(id, state);
    }
    const focusSample = cards.querySelector('[data-lock-focus-text]');

    function setTray(open, slot = null) {
        targetSlot = slot;
        tray.hidden = !open;
        add.hidden = open;
    }

    function setSheet(panel, trigger) {
        const wasOpen = !mask.hidden;
        mask.hidden = !panel;
        mask.dataset.panel = panel || '';
        for (const sheet of mask.querySelectorAll('[data-lock-sheet]')) {
            sheet.hidden = sheet.dataset.lockSheet !== panel;
        }
        stage.inert = top.inert = tray.inert = add.inert = Boolean(panel);
        if (panel) {
            sheetTrigger = trigger;
            if (panel === 'date') {
                dateInput.value = draft.dateText;
                const now = new Date();
                for (const option of languages.children) {
                    option.firstElementChild.textContent = layout.dateFor(now, option.dataset.language);
                }
            } else {
                sizeInput.value = draft.clockSize;
            }
            mask.querySelector('[data-lock-sheet="' + panel + '"] button')?.focus({ preventScroll: true });
        } else if (wasOpen) {
            if (mask.contains(document.activeElement)) document.activeElement.blur();
            sheetTrigger?.focus({ preventScroll: true });
            sheetTrigger = null;
        }
    }

    function setControl(host, action, id, slot) {
        host.querySelector(':scope > .lock-editor-minus, :scope > .lock-editor-plus')?.remove();
        if (!id && slot === undefined) return;
        const name = id ? 'Remove ' + layout.widgetNames[id] : 'Add widget to ' + (slot === 0 ? 'left' : 'right');
        const control = button(id ? '−' : '+', action, id ? 'lock-editor-minus' : 'lock-editor-plus', name);
        if (slot !== undefined) control.dataset.slot = slot;
        if (id) control.dataset.widgetId = id;
        host.prepend(control);
    }

    function render() {
        screen = lock.setEditor(stage, draft);
        focusSample.textContent = layout.focusLabels[draft.language];
        for (const [selector, action] of [['.startup-lock-date', 'date'], ['.startup-lock-time', 'font']]) {
            const control = screen.querySelector(selector);
            control.setAttribute('role', 'button');
            control.tabIndex = 0;
            control.dataset.lockAction = action;
        }
        screen.querySelectorAll('[data-lock-slot]').forEach((slot, index) => {
            const id = draft.widgets[index];
            setControl(slot, id ? 'remove' : 'choose-slot', id, index);
        });
        for (const id of ['focus', 'music']) {
            setControl(screen.querySelector('.startup-lock-' + id), 'remove', draft[id] ? id : null);
        }
        for (const [id, state] of samples) {
            const added = draft.widgets.includes(id) || draft[id] === true;
            state.textContent = added ? 'Added' : 'Below';
            state.parentElement.setAttribute('aria-pressed', String(added));
        }
        for (const option of languages.children) {
            option.setAttribute('aria-pressed', String(option.dataset.language === draft.language));
        }
    }

    function place(id, slot) {
        if (layout.clockWidgets.includes(id)) {
            const current = draft.widgets.indexOf(id);
            if (slot === null) {
                if (current >= 0) return;
                const empty = draft.widgets.indexOf(null);
                slot = empty === -1 ? 1 : empty;
            }
            if (current >= 0 && current !== slot) draft.widgets[current] = draft.widgets[slot];
            draft.widgets[slot] = id;
        } else {
            draft[id] = true;
        }
        targetSlot = null;
        render();
    }

    function close() {
        if (view.classList.contains('active')) closeView(view);
    }

    entry.addEventListener('click', () => {
        draft = lock.getSettings().layout;
        setTray(true);
        setSheet(null);
        cards.scrollLeft = 0;
        render();
        settingsView.inert = true;
        openView(view);
        top.querySelector('button').focus({ preventScroll: true });
    });

    settingsView.addEventListener('u2:view-closing', close);

    view.addEventListener('u2:view-closing', () => {
        setSheet(null);
        settingsView.inert = false;
        lock.setEditor(null);
        stage.replaceChildren();
        screen = null;
        draft = null;
        drag = null;
        requestAnimationFrame(() => {
            if (lock.released && settingsView.classList.contains('active')) entry.focus({ preventScroll: true });
        });
    });

    view.addEventListener('click', (event) => {
        if (event.target === mask) return setSheet(null);
        const control = event.target.closest('[data-lock-action]');
        if (!control || !draft) return;
        const { lockAction, widgetId, slot, language } = control.dataset;
        switch (lockAction) {
            case 'cancel':
                close();
                break;
            case 'save':
                if (lock.setSettings({ layout: layout.normalize(draft) })) close();
                else window.showToast?.('Could not save lock screen settings.');
                break;
            case 'add':
                setTray(true);
                break;
            case 'close-widgets':
                setTray(false);
                add.focus({ preventScroll: true });
                break;
            case 'choose-slot':
                setTray(true, Number(slot));
                break;
            case 'remove':
                if (slot === undefined) draft[widgetId] = false;
                else draft.widgets[Number(slot)] = null;
                render();
                break;
            case 'widget':
                if (ignoreDragClick) break;
                place(widgetId, targetSlot);
                break;
            case 'date':
            case 'font':
                setTray(false);
                setSheet(lockAction, control);
                break;
            case 'close-sheet':
                setSheet(null);
                break;
            case 'language':
                draft.language = language;
                render();
                break;
        }
    });

    view.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.stopPropagation();
            if (!mask.hidden) setSheet(null);
            else if (!tray.hidden) setTray(false);
            else close();
        } else if (event.target.matches('[role="button"][data-lock-action]') && ['Enter', ' '].includes(event.key)) {
            event.preventDefault();
            event.target.click();
        }
    });

    dateInput.addEventListener('input', () => {
        draft.dateText = dateInput.value.trim();
        lock.setEditor(stage, draft);
    });

    sizeInput.addEventListener('input', () => {
        draft.clockSize = Number(sizeInput.value);
        lock.setEditor(stage, draft);
    });

    view.addEventListener('pointerdown', (event) => {
        if (!event.isPrimary || event.button !== 0 || !draft) return;
        const slot = event.target.closest('[data-lock-slot]');
        const card = event.target.closest('.lock-editor-card');
        const id = slot ? draft.widgets[Number(slot.dataset.lockSlot)] : card?.dataset.widgetId;
        if (!layout.clockWidgets.includes(id) || event.target.closest('.lock-editor-minus')) return;
        drag = { id, pointer: event.pointerId, x: event.clientX, y: event.clientY };
    });

    view.addEventListener('pointercancel', () => { drag = null; });
    view.addEventListener('pointerup', (event) => {
        if (drag?.pointer !== event.pointerId) return;
        const { id, x, y } = drag;
        drag = null;
        if (Math.hypot(event.clientX - x, event.clientY - y) < 10) return;
        const target = document.elementFromPoint(event.clientX, event.clientY);
        const slot = target?.closest('[data-lock-slot]');
        if (slot) {
            ignoreDragClick = true;
            setTimeout(() => { ignoreDragClick = false; }, 0);
            place(id, Number(slot.dataset.lockSlot));
        }
    });
})();
