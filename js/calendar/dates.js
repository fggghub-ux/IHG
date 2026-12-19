export function occurrences(events, calendars, day) {
    const visible = new Set(calendars.filter(cal => cal.on).map(cal => cal.id));
    const midnight = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    const tomorrow = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    const result = [];
    for (const event of events) {
        if (!visible.has(event.calId)) continue;
        if (event.repeat === 'none') {
            if (event.start < tomorrow && (event.end > midnight ||
                event.end === +midnight && event.start === event.end)) result.push(event);
            continue;
        }
        const origin = new Date(event.start);
        if (origin >= tomorrow) continue;
        if (event.repeat === 'week' && origin.getDay() !== day.getDay()) continue;
        if (['month','year'].includes(event.repeat) && origin.getDate() !== day.getDate()) continue;
        if (event.repeat === 'year' && origin.getMonth() !== day.getMonth()) continue;
        const start = new Date(midnight).setHours(origin.getHours(), origin.getMinutes());
        result.push({...event, start, end:start + (event.end - event.start)});
    }
    return result.sort((a,b) => Number(b.allDay) - Number(a.allDay) || a.start - b.start);
}
