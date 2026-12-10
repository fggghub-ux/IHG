(() => {
    const languages = { en: 'English', zh: 'Chinese', ko: 'Korean', ru: 'Russian' };
    const widgetNames = { weather: 'Weather', messages: 'Messages', battery: 'Battery', focus: 'Focus', music: 'Music' };
    const clockWidgets = ['weather', 'messages', 'battery'];
    const focusLabels = { en: 'Do Not Disturb', zh: '勿扰模式', ko: '방해금지 모드', ru: 'Не беспокоить' };
    const text = {
        en: ['Severe Weat…', '5° Cloudy', 'H:5° L:-1°', 'Messages', 'All caught up', 'iPhone'],
        zh: ['恶劣天气', '5° 多云', '最高5° 最低-1°', '未读消息', '已全部读完', '电量'],
        ko: ['기상 특보', '5° 흐림', '최고 5° 최저 -1°', '메시지', '모두 읽음', '배터리'],
        ru: ['Непогода', '5° Облачно', 'Макс. 5° Мин. −1°', 'Сообщения', 'Всё прочитано', 'Заряд'],
    };
    const dateFormats = {
        en: new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
        zh: new Intl.DateTimeFormat('zh-CN', { weekday: 'short' }),
        ko: new Intl.DateTimeFormat('ko-KR', { weekday: 'long', month: 'long', day: 'numeric' }),
        ru: new Intl.DateTimeFormat('ru-RU', { weekday: 'short', month: 'long', day: 'numeric' }),
    };
    const lunar = new Intl.DateTimeFormat('zh-CN-u-ca-chinese', {
        year: 'numeric', month: 'long', day: 'numeric',
    });
    const numerals = '一二三四五六七八九十';
    const icon = {
        weather: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 2.5a2 2 0 0 1 1.73 1l8.5 14.7a2 2 0 0 1-1.73 3H3.5a2 2 0 0 1-1.73-3l8.5-14.7A2 2 0 0 1 12 2.5ZM11 9v5h2V9h-2Zm0 7v2h2v-2h-2Z"/></svg>',
        messages: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.8C6 2.8 1.3 6.4 1.3 11c0 2.7 1.6 5.1 4.2 6.6-.2 1.2-.7 2.2-1.7 3.5 2.3-.3 4.1-1.1 5.5-2.3.9.2 1.8.3 2.7.3 5.9 0 10.7-3.6 10.7-8.1S17.9 2.8 12 2.8Z"/></svg>',
        battery: '<svg viewBox="0 0 26 16" aria-hidden="true"><rect width="22" height="13" y="1.5" rx="3" fill="currentColor" opacity=".42"/><rect x="2" y="3.5" width="0" height="9" rx="1.5" fill="currentColor" data-lock-battery-fill/><rect x="23" y="5.1" width="2" height="5.8" rx="1" fill="currentColor" opacity=".42"/></svg>',
        focus: '<svg viewBox="2 2 20 20" aria-hidden="true"><path fill="currentColor" d="M20.35 15.15a9.5 9.5 0 0 1-11.5-11.5c0-.34.03-.67.1-1a10 10 0 1 0 12.4 12.4c-.33.07-.66.1-1 .1z"/></svg>',
    };
    let batteryLevel = null;
    let batteryRequest;

    function normalize(value) {
        value = value || {};
        const widgets = Array.isArray(value.widgets) ? value.widgets : [];
        const left = clockWidgets.includes(widgets[0]) ? widgets[0] : null;
        return {
            language: Object.prototype.hasOwnProperty.call(languages, value.language) ? value.language : 'en',
            dateText: typeof value.dateText === 'string' ? value.dateText.slice(0, 24).trim() : '',
            clockSize: Number.isFinite(value.clockSize) ? Math.max(75, Math.min(110, value.clockSize)) : 100,
            widgets: [left, clockWidgets.includes(widgets[1]) && widgets[1] !== left ? widgets[1] : null],
            focus: value.focus !== false,
            music: value.music !== false,
        };
    }

    function dateFor(date, language) {
        if (language !== 'zh') return dateFormats[language].format(date).replace(',', '');
        const parts = Object.fromEntries(lunar.formatToParts(date).map(({ type, value }) => [type, value]));
        const gregorian = (date.getMonth() + 1) + '月' + date.getDate() + '日' + dateFormats.zh.format(date);
        const day = Number(parts.day);
        if (!parts.yearName || !parts.month || !day) return gregorian;
        const digit = numerals[(day - 1) % 10];
        const lunarDay = day <= 10 ? '初' + digit
            : day === 20 ? '二十' : day === 30 ? '三十'
                : (day < 20 ? '十' : '廿') + digit;
        const month = parts.month.replace('十一月', '冬月').replace('十二月', '腊月');
        return gregorian + ' · ' + parts.yearName + '年' + month + lunarDay;
    }

    function requestBattery() {
        if (!batteryRequest) {
            batteryRequest = Promise.resolve().then(async () => {
                const battery = await navigator.getBattery?.().catch(() => null);
                function update(level) {
                    if (!Number.isFinite(level) || level < 0 || level > 1) return;
                    batteryLevel = Math.round(level * 100);
                    window.dispatchEvent(new Event('u2:lock-battery-change'));
                }
                if (battery) {
                    update(battery.level);
                    battery.addEventListener('levelchange', () => update(battery.level));
                    return;
                }
                const device = window.Capacitor?.Plugins?.Device;
                if (device?.getBatteryInfo) {
                    const refresh = async () => update((await device.getBatteryInfo()).batteryLevel);
                    await refresh();
                    document.addEventListener('visibilitychange', () => {
                        if (!document.hidden) refresh().catch(() => {});
                    });
                }
            }).catch(() => {});
        }
    }

    function widget(id, language, sample = false) {
        const labels = text[language];
        const content = document.createElement('div');
        content.className = 'startup-lock-widget startup-lock-' + id;
        if (id === 'weather') {
            content.innerHTML = '<strong class="startup-lock-widget-title">' + icon.weather + '<span>' + labels[0] +
                '</span></strong><span>' + labels[1] + '</span>' + (sample ? '' : '<small>' + labels[2] + '</small>');
        } else if (id === 'messages') {
            content.innerHTML = '<strong class="startup-lock-widget-title">' + icon.messages +
                '<span data-lock-message-count>0</span></strong><span>' + labels[3] +
                '</span>' + (sample ? '' : '<small data-lock-message-empty>' + labels[4] + '</small>');
        } else if (id === 'battery') {
            content.innerHTML = '<strong class="startup-lock-widget-title">' + icon.battery +
                '<span data-lock-battery-level>—</span></strong><span>' + labels[5] +
                '</span>' + (sample ? '' : '<span class="startup-lock-battery-track"><i></i></span>');
        } else if (id === 'focus') {
            content.innerHTML = '<strong class="startup-lock-widget-title">' + icon.focus +
                '</strong><span data-lock-focus-text>' + focusLabels[language] + '</span>';
        }
        if (sample) updateData(content, 0, 90);
        return content;
    }

    function updateData(root, messageCount = window.u2LockNotifications?.count() ?? 0, level = batteryLevel) {
        root.querySelectorAll('[data-lock-message-count]').forEach((node) => { node.textContent = messageCount; });
        root.querySelectorAll('[data-lock-message-empty]').forEach((node) => { node.hidden = messageCount > 0; });
        root.querySelectorAll('[data-lock-battery-level]').forEach((node) => {
            node.textContent = level === null ? '—' : level + '%';
        });
        root.querySelectorAll('[data-lock-battery-fill]').forEach((node) => {
            node.setAttribute('width', level === null ? 0 : level * .18);
        });
        root.querySelectorAll('.startup-lock-battery-track').forEach((node) => {
            node.hidden = level === null;
            node.style.setProperty('--lock-battery-level', (level ?? 0) + '%');
        });
    }

    function paint(screen, layout, now, editing = false) {
        const date = screen.querySelector('.startup-lock-date');
        date.lang = layout.language;
        date.querySelector('[data-lock-date-value]').textContent = dateFor(now, layout.language);
        const suffix = date.querySelector('[data-lock-date-text]');
        suffix.textContent = layout.dateText;
        suffix.hidden = !layout.dateText;
        const time = screen.querySelector('.startup-lock-time');
        time.textContent = now.toTimeString().slice(0, 5);
        time.style.setProperty('--lock-time-scale', layout.clockSize / 100);
        const row = screen.querySelector('.startup-lock-widgets');
        const hasWidgets = layout.widgets.some(Boolean);
        row.hidden = !editing && !hasWidgets;
        row.closest('.startup-lock-wake').classList.toggle('has-clock-widgets', hasWidgets);
        const slots = row.querySelectorAll('[data-lock-slot]');
        slots.forEach((slot, idx) => {
            const id = layout.widgets[idx];
            const key = id ? id + ':' + layout.language : '';
            if (slot.dataset.widget === key) return;
            slot.dataset.widget = key;
            slot.replaceChildren(...(id ? [widget(id, layout.language)] : []));
        });
        if (layout.widgets.includes('battery')) requestBattery();
        const focus = screen.querySelector('.startup-lock-focus');
        focus.hidden = !layout.focus;
        focus.querySelector('[data-lock-focus-text]').textContent = focusLabels[layout.language];
        screen.querySelector('.startup-lock-music').hidden = !layout.music ||
            (!editing && !screen.querySelector('.startup-lock-notifications').hidden);
        updateData(row);
    }

    window.u2LockLayout = { languages, widgetNames, clockWidgets, focusLabels, normalize, dateFor, paint, widget, updateData };
})();
