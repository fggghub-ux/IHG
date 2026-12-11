(function () {
    'use strict';

    const dateFormat = new Intl.DateTimeFormat('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
    });
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

    window.createCphoneLock = function (root, { prepareDesktop, showSwitcher, hideSwitcher }) {
        const wake = root.querySelector('.cphone-lock-wake');
        const code = root.querySelector('.cphone-lock-code');
        const date = wake.querySelector('.cphone-lock-date');
        const time = wake.querySelector('.cphone-lock-time');
        const cover = wake.querySelector('.cphone-lock-music-art');
        const exit = wake.querySelector('.cphone-home-indicator');
        const title = code.querySelector('.cphone-lock-code-head h1');
        const dots = code.querySelector('.cphone-lock-dots');
        const batteryLevel = wake.querySelector('[data-cphone-battery-level]');
        const batteryFill = wake.querySelector('[data-cphone-battery-fill]');
        const batteryTrack = wake.querySelector('.cphone-lock-battery-track');
        let stage = 'closed';
        let clockTimer;
        let screenTimer;
        let inputTimer;
        let batteryRequest;
        let refreshNativeBattery;
        let gesture;
        let digits = '';
        let session = 0;

        function updateClock() {
            const now = new Date();
            date.textContent = dateFormat.format(now).replace(',', '');
            time.textContent = now.toTimeString().slice(0, 5);
            clockTimer = setTimeout(updateClock, 60000 - (now.getTime() % 60000));
        }

        function updateBattery(level) {
            if (!Number.isFinite(level) || level < 0 || level > 1) return;
            const percent = Math.round(level * 100);
            batteryLevel.textContent = percent + '%';
            batteryFill.setAttribute('width', String(18 * level));
            batteryTrack.style.setProperty('--cphone-lock-battery-level', percent + '%');
            batteryTrack.hidden = false;
        }

        function requestBattery() {
            batteryRequest ??= Promise.resolve().then(async () => {
                const battery = await navigator.getBattery?.().catch(() => null);
                if (battery) {
                    const update = () => updateBattery(battery.level);
                    update();
                    battery.addEventListener('levelchange', update);
                    return;
                }
                const device = window.Capacitor?.Plugins?.Device;
                if (device?.getBatteryInfo) {
                    refreshNativeBattery = async () => updateBattery((await device.getBatteryInfo()).batteryLevel);
                    await refreshNativeBattery();
                }
            }).catch(() => {});
        }

        function paintDigits() {
            [...dots.children].forEach((dot, index) => {
                dot.classList.toggle('is-filled', index < digits.length);
            });
        }

        function clearDigits() {
            clearTimeout(inputTimer);
            digits = '';
            dots.classList.remove('is-shaking');
            paintDigits();
        }

        function switchAfter(duration, change) {
            if (reducedMotion.matches) change();
            else screenTimer = setTimeout(change, duration);
        }

        function openKeypad() {
            if (stage !== 'lock' || wake.inert) return;
            stage = 'swiping';
            wake.classList.add('is-swiping');
            switchAfter(320, () => {
                wake.hidden = true;
                code.hidden = false;
                stage = 'code';
                title.focus({ preventScroll: true });
            });
        }

        function closeKeypad() {
            if (stage !== 'code') return;
            stage = 'returning';
            code.classList.add('is-leaving');
            switchAfter(200, () => {
                clearDigits();
                code.hidden = true;
                code.classList.remove('is-leaving');
                wake.classList.remove('is-swiping');
                wake.classList.add('is-returning');
                wake.hidden = false;
                stage = 'lock';
                root.focus({ preventScroll: true });
            });
        }

        function enterDigit(digit) {
            if (stage !== 'code' || digits.length === 6) return;
            digits += digit;
            paintDigits();
            if (digits.length === 6) {
                dots.classList.add('is-shaking');
                inputTimer = setTimeout(clearDigits, reducedMotion.matches ? 120 : 420);
            }
        }

        function animateDesktop(desktop) {
            if (reducedMotion.matches) return;
            desktop.querySelector('.cphone-calendar, .cphone-empty-home')?.animate?.(
                [{ opacity: 0 }, { opacity: 1 }],
                { duration: 280, easing: 'ease' },
            );
            desktop.querySelectorAll('.cphone-home-grid > *, .cphone-home-dock > *').forEach((item, index) => {
                item.animate?.(
                    [{ opacity: 0, transform: 'scale(1.22)' }, { opacity: 1, transform: 'none' }],
                    { duration: 550, delay: index * 16, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'backwards' },
                );
            });
        }

        async function unlock() {
            if (stage !== 'lock' || wake.inert) return;
            stage = 'unlocking';
            const currentSession = session;
            let openDesktop;
            try {
                openDesktop = await prepareDesktop();
            } catch (error) {
                console.warn('[Cphone] Failed to open desktop', error);
            }
            if (currentSession !== session) return;
            if (!openDesktop) {
                stage = 'lock';
                window.showToast?.('无法打开 Cphone');
                return;
            }
            wake.classList.add('is-unlocking');
            switchAfter(260, () => {
                const desktop = openDesktop();
                window.closeView(root);
                animateDesktop(desktop);
                desktop.focus({ preventScroll: true });
            });
        }

        function dismiss() {
            if (stage !== 'lock' && stage !== 'unlocking') return;
            window.closeView(root);
        }

        wake.addEventListener('pointerdown', (event) => {
            if (stage !== 'lock' || !event.isPrimary || event.button !== 0) return;
            gesture = { id: event.pointerId, x: event.clientX, y: event.clientY };
            if (!event.target.closest('button')) wake.setPointerCapture(event.pointerId);
        });
        wake.addEventListener('pointerup', (event) => {
            if (gesture?.id !== event.pointerId) return;
            const distance = gesture.y - event.clientY;
            const horizontal = Math.abs(gesture.x - event.clientX);
            gesture = null;
            if (distance > 40 && distance > horizontal) openKeypad();
        });
        wake.addEventListener('lostpointercapture', () => { gesture = null; });
        wake.addEventListener('pointercancel', () => { gesture = null; });
        exit.addEventListener('click', dismiss);
        cover.addEventListener('click', () => {
            if (stage === 'lock') showSwitcher();
        });
        wake.querySelector('.cphone-lock-weather').addEventListener('click', () => void unlock());
        code.querySelectorAll('[data-digit]').forEach((key) => {
            key.addEventListener('click', () => enterDigit(key.dataset.digit));
        });
        code.querySelectorAll('.cphone-lock-cancel, .cphone-home-indicator').forEach((button) => {
            button.addEventListener('click', closeKeypad);
        });
        root.addEventListener('keydown', (event) => {
            if (stage !== 'code' || event.ctrlKey || event.metaKey || event.altKey) return;
            if (/^\d$/.test(event.key)) enterDigit(event.key);
            else if (event.key === 'Backspace') {
                if (digits.length < 6) {
                    digits = digits.slice(0, -1);
                    paintDigits();
                }
            } else if (event.key === 'Escape') closeKeypad();
            else return;
            event.preventDefault();
            event.stopPropagation();
        });
        root.addEventListener('u2:view-closing', () => {
            session += 1;
            stage = 'closed';
            clearTimeout(clockTimer);
            clearTimeout(screenTimer);
            clearTimeout(inputTimer);
            gesture = null;
            hideSwitcher();
            root.inert = true;
        });

        return {
            wake,
            cover,
            open() {
                session += 1;
                clearDigits();
                wake.classList.remove('is-swiping', 'is-unlocking', 'is-returning');
                code.classList.remove('is-leaving');
                wake.inert = false;
                wake.hidden = false;
                code.hidden = true;
                stage = 'lock';
                root.inert = false;
                updateClock();
                if (refreshNativeBattery) refreshNativeBattery().catch(() => {});
                else requestBattery();
                window.openView(root);
                root.focus({ preventScroll: true });
            },
        };
    };
})();
