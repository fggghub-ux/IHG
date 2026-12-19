(() => {
    const view = document.getElementById('calendar-view');
    const icon = document.getElementById('app-icon-calendar');
    const read = () => window.appStorage.readDomain('calendar', {});
    let lastDay, root, release, opening, checking = false;

    function drawIcon(target, date = new Date()) {
        target.style.background = "transparent";
        target.style.border = 'none';
        target.innerHTML = `<svg data-calendar="" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%" style="display:block;pointer-events:none;border-radius:inherit" aria-hidden="true">
            <defs><linearGradient id="day-${target.id || 'preview'}" x2="0" y2="1">
                <stop stop-color="#fff"/><stop offset="1" stop-color="#e9e9ea"/>
            </linearGradient></defs>
            <rect width="100" height="100" fill="url(#day-${target.id || 'preview'})"/>
            <g text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif">
                <text x="50" y="30" fill="#ff303b" font-size="19" font-weight="600">周${'日一二三四五六'[date.getDay()]}</text>
                <text x="50" y="83" fill="#242424" font-size="62" font-weight="300" letter-spacing="-2">${date.getDate()}</text>
            </g></svg>`;
    }
    function refreshDate() {
        const now = new Date();
        if (lastDay === now.toDateString()) return;
        lastDay = now.toDateString();
        document.querySelectorAll('#app-icon-calendar svg, .theme-icon-preview svg[data-calendar]').forEach(svg => drawIcon(svg.parentElement, now));
    }
    function close() {
        window.closeView(view);
        view.inert = true;
        view.setAttribute('aria-hidden','true');
    }
    view.addEventListener('u2:view-closing', () => {
        clearTimeout(release);
        release = setTimeout(() => {
            if (!view.classList.contains('active')) {
                root?.unmount();
                root = null;
            }
        }, 350);
    });
    async function open() {
        if (opening) return;
        opening = true;
        clearTimeout(release);
        try {
            const [ui] = await Promise.all([import('./calendar/view.js?v=1'), window.appStorage.ready]);
            const shadow = view.shadowRoot || view.attachShadow({mode:'open'});
            if (!shadow.firstChild) {
                const sheet = document.createElement('link');
                sheet.rel = 'stylesheet';
                sheet.href = 'css/calendar.css?v=1';
                const ready = new Promise((resolve,reject) => {
                    sheet.onload = resolve;
                    sheet.onerror = () => { shadow.replaceChildren(); reject(new Error('Calendar styles unavailable')); };
                });
                shadow.append(sheet, document.createElement('div'));
                await ready;
            }
            view.inert = false;
            view.setAttribute('aria-hidden','false');
            window.openView(view);
            root ||= ui.mount(shadow.lastChild, close);
        } catch (err) {
            console.error(err);
            window.showToast('日历加载失败，请重试');
        } finally {
            opening = false;
        }
    }
    window.calendarApp = {open, close, drawIcon};
    drawIcon(icon);

    async function checkAlerts() {
        refreshDate();
        const notifications = window.u2SystemNotifications;
        if (checking || !notifications?.getSettings().enabled) return;
        checking = true;
        try {
            await window.appStorage.ready;
            const {schedule, fired = {}} = read();
            if (!schedule?.events?.some(event => event.alert >= 0 && typeof event.alert === 'number')) return;
            const {occurrences} = await import('./calendar/dates.js');
            const now = Date.now(), due = new Map();
            for (const offset of [-1, 0, 1]) {
                const day = new Date(now);
                day.setDate(day.getDate() + offset);
                for (const event of occurrences(schedule.events, schedule.cals, day)) {
                    if (event.done || !Number.isFinite(event.alert) || event.alert < 0) continue;
                    const start = new Date(event.start);
                    if (event.allDay) start.setHours(9,0,0,0);
                    const elapsed = now - (start.getTime() - event.alert * 60000);
                    const key = event.id + '@' + event.start;
                    if (!fired[key] && elapsed >= 0 && elapsed < 600000) due.set(key, event);
                }
            }
            if (!due.size || !notifications.getSettings().enabled) return;
            const avatar = icon.querySelector('img')?.src || 'data:image/svg+xml;charset=utf-8,' +
                encodeURIComponent(icon.querySelector('svg')?.outerHTML || '').replaceAll("'",'%27');
            for (const [key, event] of due) {
                const title = event.kind === 'reminder' ? '提醒事项' : '日程提醒';
                const time = event.allDay ? '' : new Date(event.start).toLocaleTimeString('zh-CN', {hour:'2-digit', minute:'2-digit'});
                if (notifications.notifyCalendar(title, [event.title,time].join(' ').trim(), 'calendar-' + key, avatar)) fired[key] = now;
            }
            for (const key in fired) if (now - fired[key] > 7 * 86400000) delete fired[key];
            await window.appStorage.commitDomain('calendar', state => ({...state, fired}));
        } catch (error) {
            console.warn('Calendar reminder failed', error);
        } finally {
            checking = false;
        }
    }
    window.addEventListener('u2:system-notification-settings-changed', checkAlerts);
    window.addEventListener('pageshow', checkAlerts);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkAlerts(); });
    setInterval(checkAlerts, 30000);
})();
