import {
    q5 as suggest,
    q6 as destinations,
    q7 as plan,
    q8 as consult,
    q9 as adjust,
    qa as talk,
    qb as journal,
    qc as template,
    qd as design,
    qe as parse,
    ek as clean
} from './model.js';

function worldBooks(ids, trigger) {
    const bound = new Set((ids || []).map(String));
    const entries = (window.getWorldBooks?.() || [])
        .filter(book => book && (book.isGlobal || bound.has(String(book.id))))
        .flatMap(book => book.entries || [])
        .map(entry => window.normalizeWorldBookEntry?.(entry) || entry)
        .filter(entry => entry && entry.enabled !== false &&
            (window.worldBookKeywordMatched?.(entry, trigger) ??
                (entry.triggerMode !== 'keyword' || (entry.keyword && trigger.includes(entry.keyword)))))
        .map(entry => window.formatWorldBookEntryForPrompt?.(entry) || entry.content);
    return [...entries, window.getBuiltinWorldBookContext?.(null, trigger)].filter(Boolean).join('\n\n');
}

async function request(state, char, task, signal, purpose) {
    const config = window.apiConfig;
    if (!config?.endpoint || !config.apiKey) throw Error('请在系统设置中配置 API');
    const actor = char || state.characters.find(c => c.id === state.travel.charId) || state.characters[0];
    const user = window.userState || state.me;
    const trigger = [actor?.name, actor?.persona, actor?.signature, ...task.map(m => m.content)].filter(Boolean).join(' ');
    const context = [
        '你是同行的 Char。按世界观、双方设定及本次旅行的实际安排完成任务。不要替 User 发言或决定。遵循任务的 JSON 结构。',
        'Char: ' + JSON.stringify({
            name: actor?.name,
            persona: actor?.persona,
            signature: actor?.signature
        }),
        'User: ' + JSON.stringify({
            name: user.name,
            persona: user.persona
        }),
        worldBooks(state.travel.boundWorldBookIds, trigger)
    ].filter(Boolean).join('\n');
    const response = await fetch(window.u2Api.resolveChatCompletionsEndpoint(config.endpoint), {
        method: 'POST',
        signal,
        u2ApiTrace: {
            service: 'text',
            source: 'Travel',
            purpose
        },
        headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + config.apiKey
        },
        body: JSON.stringify({
            model: config.model || 'gpt-3.5-turbo',
            temperature: parseFloat(config.temperature) || 0.8,
            messages: [{
                role: 'system',
                content: [context, ...task.filter(m => m.role === 'system').map(m => m.content)].join('\n\n')
            }, ...task.filter(m => m.role !== 'system')]
        })
    });
    if (!response.ok) throw window.u2Api.createHttpError?.(response, await window.u2Api.readApiError?.(response)) || Error('HTTP ' + response.status);
    const data = await response.json();
    signal?.throwIfAborted?.();
    const raw = clean(String(data.choices?.[0]?.message?.content || '')).trim();
    if (!raw) throw Error('接口返回了空内容（没有再调用）');
    let result = parse(raw);
    if (!result) try {
        result = JSON.parse(raw.slice(raw.indexOf('{'), raw.lastIndexOf('}') + 1))
    } catch {}
    if (!result || typeof result !== 'object') throw Error('返回的内容不是要求的格式，没能读出来（没有再调用）。返回开头是：' + raw.slice(0, 120));
    return result;
}
const origin = trip => trip?.origin?.name ? 'Where you two set out from: ' + trip.origin.name : '(the two of you)';
export async function genSuggest(state, char, options, signal) {
    const rows = destinations(await request(state, char, suggest(origin(), options), signal, '推荐目的地'));
    if (!rows.length) throw Error('没有得到推荐，请重试');
    return rows;
}
export const genPlan = (s, c, t, signal) => request(s, c, plan(origin(t), t), signal, '生成行程');
export const genAdjust = (s, c, t, n, signal) => request(s, c, adjust(origin(t), t, n), signal, '调整行程');
export const genConsult = (s, c, t, n, signal) => request(s, c, consult(origin(t), t, n), signal, '商量行程');
export const genPrepTalk = (s, c, t, n, o, a, signal) => request(s, c, talk(origin(t), t, n, o, a), signal, '行程对话');
export const genJournal = (s, c, t, options, signal) => request(s, c, journal(origin(t), t, {
    charName: c.name,
    meName: s.me.name
}), signal, '整理手账');
export async function genTemplate(state, direction, signal) {
    const result = template(await request(state, null, design(direction), signal, '手账模板'));
    if (!result) throw Error('模板生成失败，请重试');
    return {
        ...result,
        direction: String(direction || '').slice(0, 120)
    };
}
