function I2(e) {
    let t = String(e || "");
    return t = t.replace(/<think(?:ing)?>[\s\S]*?<\/think(?:ing)?>/gi, ""), t = t.replace(/^[\s\S]*?<\/think(?:ing)?>/i, ""), t = t.replace(/<think(?:ing)?>[\s\S]*$/i, ""), t = t.replace(/<heart>[\s\S]*?<\/heart>/gi, "").replace(/<heart>[\s\S]*$/i, ""), t.replace(/^\s+/, "")
}
const Khe = {
    transit: "出行途中",
    stay: "住宿",
    sight: "景点",
    meal: "餐厅",
    shop: "店铺",
    free: "自由时间",
    ret: "返程",
    home: "旅行结束"
};
const qC = {
    flight: "飞机",
    train: "火车",
    drive: "自驾"
};
const MHe = {
    slow: "慢节奏",
    normal: "适中",
    packed: "紧凑"
};
let RHe = 0;
const Cl = (e = "t") => `${e}${Date.now().toString(36)}${(RHe++).toString(36)}${Math.random().toString(36).slice(2,5)}`;
const ks = (e, t) => String(e ?? "").replace(/\s+/g, " ").trim().slice(0, t);
const Yc = e => Number.isFinite(Number(e)) ? Number(e) : null;

function Xo(e) {
    const t = String(e || "").match(/(\d{1,2})\s*[:：]\s*(\d{2})/);
    return t ? Math.min(23, Number(t[1])) * 60 + Math.min(59, Number(t[2])) : null
}

function wf(e) {
    const t = Math.max(0, Math.min(1439, Math.round(Number(e) || 0)));
    return `${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`
}

function uy(e, t = "12:00") {
    const n = Xo(e);
    return n == null ? t : wf(n)
}

function GC(e, t) {
    const [n, o, a] = String(e || "").split("-").map(Number);
    if (!n) return "";
    const i = new Date(n, o - 1, a + t);
    return `${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`
}

function kO(e = Date.now()) {
    const t = new Date(e);
    return `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`
}

function WU(e) {
    const [, t, n] = String(e || "").split("-");
    return t ? `${t}.${n}` : ""
}

function Vhe(e, t) {
    const n = String(e).split("-").map(Number),
        o = String(t).split("-").map(Number);
    return !n[0] || !o[0] ? 0 : Math.round((new Date(o[0], o[1] - 1, o[2]) - new Date(n[0], n[1] - 1, n[2])) / 864e5)
}
const HU = (e, t) => GC(e.startDate, (t || 1) - 1);
const DHe = {
    trips: [],
    templates: [],
    activeId: null
};
const j2t = e => {
    var t, n;
    return {
        ...DHe,
        ...(e == null ? void 0 : e.travel) || {},
        trips: ((t = e == null ? void 0 : e.travel) == null ? void 0 : t.trips) || [],
        templates: ((n = e == null ? void 0 : e.travel) == null ? void 0 : n.templates) || []
    }
};

function PHe({
    charId: e,
    dest: t,
    origin: n,
    startDate: o,
    days: a = 3,
    pace: i = "normal",
    timeMode: r = "real"
} = {}) {
    const l = Date.now();
    return {
        id: Cl("trip"),
        charId: e,
        status: "draft",
        createdAt: l,
        updatedAt: l,
        title: "",
        dest: KC(t),
        origin: KC(n),
        startDate: o || kO(l + 3 * 864e5),
        days: Math.max(1, Math.min(10, Number(a) || 3)),
        pace: i,
        timeMode: r,
        invite: null,
        plan: {
            days: []
        },
        stays: [],
        stayId: null,
        transport: {
            mode: "flight",
            quote: "",
            options: {
                flight: [],
                train: []
            },
            goId: null,
            retId: null,
            drivers: {}
        },
        nearby: [],
        packing: [],
        budget: {
            total: 0,
            payer: "split",
            note: ""
        },
        voucherNote: "",
        vouchers: [],
        clock: {
            day: 1,
            time: ""
        },
        scenes: {},
        photos: [],
        stamps: [],
        souvenirs: [],
        log: [],
        journal: null
    }
}

function KC(e) {
    if (!e) return {
        name: "",
        en: ""
    };
    if (typeof e == "string") return {
        name: ks(e, 20),
        en: ""
    };
    const t = Yc(e.lat),
        n = Yc(e.lng);
    return {
        name: ks(e.name, 20),
        en: ks(e.en, 24).toUpperCase(),
        country: ks(e.country, 16),
        ...e.look ? {
            look: ks(e.look, 12)
        } : null,
        ...t != null && n != null && Math.abs(t) <= 90 && Math.abs(n) <= 180 ? {
            lat: t,
            lng: n
        } : null
    }
}
const BHe = {
    food: "meal",
    restaurant: "meal",
    dinner: "meal",
    lunch: "meal",
    hotel: "stay",
    view: "sight",
    spot: "sight",
    move: "transit",
    drive: "transit",
    rest: "free",
    shopping: "shop"
};

function t$(e = {}, t = "plan") {
    const n = String(e.kind || "").toLowerCase(),
        o = Khe[n] ? n : BHe[n] || "sight",
        a = Yc(e.lat),
        i = Yc(e.lng);
    return {
        id: e.id || Cl("it"),
        time: uy(e.time),
        title: ks(e.title || e.place, 30) || "未命名",
        kind: o,
        place: ks(e.place || e.title, 30),
        note: ks(e.note, 80),
        quote: ks(e.quote, 80),
        ...a != null && i != null && Math.abs(a) <= 90 && Math.abs(i) <= 180 ? {
            lat: a,
            lng: i
        } : null,
        by: e.by || t,
        status: e.status === "cancelled" || e.status === "done" ? e.status : "planned",
        ...e.auto ? {
            auto: e.auto
        } : null,
        ...e.voucherId ? {
            voucherId: e.voucherId
        } : null
    }
}
const Hg = e => [...e].sort((t, n) => (Xo(t.time) ?? 0) - (Xo(n.time) ?? 0));

function FHe(e, t = {}) {
    var o, a, i, r, l, c, d;
    const n = {
        ...e
    };
    if (t.planLanguage) n.planLanguage = t.planLanguage;
    if (t.dest && (n.dest = {
            ...e.dest,
            ...KC(t.dest),
            name: ks(t.dest.name, 20) || e.dest.name
        }), t.origin && (n.origin = {
            ...e.origin,
            ...KC(t.origin),
            name: ks(t.origin.name, 20) || e.origin.name
        }), Array.isArray(t.days) && t.days.length && (n.plan = {
            days: Array.from({
                length: e.days
            }, (u, h) => {
                const m = t.days.find(p => Number(p == null ? void 0 : p.day) === h + 1) || t.days[h] || {
                    items: []
                };
                return {
                    day: h + 1,
                    items: Hg((m.items || []).slice(0, 10).map(p => t$(p)))
                }
            })
        }), Array.isArray(t.stays) && t.stays.length && (n.stays = t.stays.slice(0, 3).map(u => ({
            id: Cl("st"),
            name: ks(String(u.name || "").replace(/\s*[（(][A-Za-z][^)）]*[)）]?\s*$/, "") || u.name, 24),
            area: ks(u.area, 30),
            price: Math.max(0, Math.round(Yc(u.price) || 0)),
            room: ks(u.room, 20),
            breakfast: ks(u.breakfast, 16),
            desc: ks(u.desc, 60),
            quote: ks(u.quote, 80),
            ...ks(u.pick, 120) ? {
                pick: ks(u.pick, 120)
            } : null,
            ...Yc(u.lat) != null && Yc(u.lng) != null ? {
                lat: Yc(u.lat),
                lng: Yc(u.lng)
            } : null
        })).filter(u => u.name), n.stayId = ((o = n.stays[0]) == null ? void 0 : o.id) || null), t.transport) {
        const u = t.transport,
            h = (f, y) => ({
                id: Cl("tr"),
                dir: y,
                code: ks(f.code, 12),
                from: ks(f.from, 16),
                fromCode: ks(f.fromCode, 5).toUpperCase(),
                fromTerm: ks(f.fromTerm, 6).toUpperCase(),
                to: ks(f.to, 16),
                toCode: ks(f.toCode, 5).toUpperCase(),
                dep: uy(f.dep, "09:00"),
                arr: uy(f.arr, "11:00"),
                dur: ks(f.dur, 16),
                price: Math.max(0, Math.round(Yc(f.price) || 0)),
                note: ks(f.note, 30),
                ...ks(f.pick, 120) ? {
                    pick: ks(f.pick, 120)
                } : null
            }),
            m = f => ["go", "ret"].flatMap(y => {
                var g, w;
                return (((w = (g = u.options) == null ? void 0 : g[f]) == null ? void 0 : w[y]) || []).slice(0, 2).map(v => h(v, y))
            }),
            p = qC[u.mode] ? u.mode : "flight";
        n.transport = {
            mode: p,
            quote: ks(u.quote, 80),
            options: {
                flight: m("flight"),
                train: m("train")
            },
            drivers: Object.fromEntries(Object.entries(u.drivers || {}).map(([f, y]) => [String(f), BV(y)])),
            cabin: HHe(u.cabin, (a = e.transport) == null ? void 0 : a.cabin),
            road: ks(u.road, 30)
        }, n.transport.goId = ((r = (i = n.transport.options[p]) == null ? void 0 : i.find(f => f.dir === "go")) == null ? void 0 : r.id) || null, n.transport.retId = ((c = (l = n.transport.options[p]) == null ? void 0 : l.find(f => f.dir === "ret")) == null ? void 0 : c.id) || null
    }
    if (Array.isArray(t.nearby) && (n.nearby = t.nearby.slice(0, 8).map(u => ({
            near: ks(u.near, 24),
            food: (u.food || []).slice(0, 3).map(h => ({
                id: Cl("fd"),
                name: ks(h.name, 24),
                type: ks(h.type, 24),
                price: ks(h.price, 6),
                quote: ks(h.quote, 80)
            })).filter(h => h.name),
            shops: (u.shops || []).slice(0, 2).map(h => ({
                id: Cl("sh"),
                name: ks(h.name, 24),
                items: (h.items || []).slice(0, 4).map(m => ({
                    id: Cl("gd"),
                    name: ks(m.name, 16),
                    price: Math.max(0, Math.round(Yc(m.price) || 0)),
                    note: ks(m.note, 12)
                })).filter(m => m.name)
            })).filter(h => h.name)
        })).filter(u => u.near)), Array.isArray(t.packing)) {
        const u = e.packing || [],
            h = new Map(u.map(f => [f.id, f])),
            m = new Map(u.map(f => [f.text, f])),
            p = new Set;
        n.packing = t.packing.slice(0, 24).map(f => {
            const y = ks(f.text || f, 24),
                g = [h.get(String(f.id || "").replace(/^\[|\]$/g, "")), m.get(y)].find(v => v && !p.has(v.id));
            g && p.add(g.id);
            const w = ks(f.tick, 120) || (g == null ? void 0 : g.tick) || "";
            return {
                id: (g == null ? void 0 : g.id) || Cl("pk"),
                text: y,
                note: ks(f.note, 24),
                by: f.by === "char" || f.by === "you" ? "char" : "base",
                done: !!(g != null && g.done),
                ...w ? {
                    tick: w
                } : null
            }
        }).filter(f => f.text)
    }
    if (t.lines && typeof t.lines == "object") {
        const u = t.lines.window || {},
            h = "her" in u ? "her" : Object.keys(u).find(m => m !== "you");
        n.lines = {
            ...e.lines || {},
            window: {
                her: ks(h ? u[h] : "", 120),
                you: ks(u.you, 120)
            },
            issue: ks(t.lines.issue, 120),
            steps: UHe(t.lines.steps, (d = e.lines) == null ? void 0 : d.steps)
        }
    }
    if (t.depart && typeof t.depart == "object") {
        const u = /^\d{1,2}:\d{2}$/.test(String(t.depart.leave || "").trim()) ? uy(t.depart.leave) : "";
        n.depart = {
            ...e.depart || {},
            leave: u,
            line: ks(t.depart.line, 160)
        }
    }
    return t.budget && (n.budget = {
        total: Math.max(0, Math.round(Yc(t.budget.total) || 0)),
        payer: t.budget.payer === "split" ? "split" : t.budget.payer ? BV(t.budget.payer) : "split",
        note: ks(t.budget.note, 60)
    }), t.voucherNote && (n.voucherNote = ks(t.voucherNote, 60)), qU(n)
}
const PV = {
    route: "go",
    seats: "seat",
    stay: "stay",
    days: "plan",
    packing: "pack"
};

function UHe(e, t) {
    const n = {
        ...t || {}
    };
    if (e && typeof e == "object")
        for (const [o, a] of Object.entries(e)) {
            const i = PV[o] || (Object.values(PV).includes(o) ? o : "");
            i && ks(a, 120) && (n[i] = ks(a, 120))
        }
    return n
}
const VC = {
    flight: [
        ["economy", "经济舱", 1],
        ["premium", "超级经济舱", 1.6],
        ["business", "公务舱", 3.2],
        ["first", "头等舱", 5.5]
    ],
    train: [
        ["second", "二等座", 1],
        ["first", "一等座", 1.6],
        ["business", "商务座", 3.1]
    ]
};

function BV(e) {
    return e === "her" ? "me" : "char"
}

function HHe(e, t = {}) {
    const n = (o, a) => VC[o].some(([i]) => i === a) ? a : (t == null ? void 0 : t[o]) || VC[o][0][0];
    return typeof e == "string" ? {
        flight: n("flight", e),
        train: n("train", e)
    } : {
        flight: n("flight", e == null ? void 0 : e.flight),
        train: n("train", e == null ? void 0 : e.train)
    }
}

function jO(e, t = (n => (n = e.transport) == null ? void 0 : n.mode)()) {
    var r, l;
    const o = VC[t] || VC.flight,
        a = (l = (r = e.transport) == null ? void 0 : r.cabin) == null ? void 0 : l[t],
        i = o.find(c => c[0] === a) || o[0];
    return {
        key: i[0],
        label: i[1],
        mult: i[2]
    }
}
const N2t = (e, t) => Math.round(((t == null ? void 0 : t.price) || 0) * jO(e).mult / 10) * 10 || 0;
const zHe = e => {
    let t = 7;
    for (const n of String(e)) t = t * 31 + n.charCodeAt(0) >>> 0;
    return t
};

function JC(e, t) {
    var u;
    const n = (u = e.transport) == null ? void 0 : u.mode,
        o = jO(e).key,
        a = zHe(`${t==null?void 0:t.id}${t==null?void 0:t.code}`),
        i = (h, m) => h + a % (m - h + 1),
        r = h => String(h).padStart(2, "0"),
        l = Xo(t == null ? void 0 : t.dep) ?? 600;
    if (n === "train") {
        const h = o === "business" ? 1 : o === "first" ? i(2, 3) : i(4, 15),
            m = i(2, o === "business" ? 6 : 17),
            p = o === "business" ? ["A", "C"] : o === "first" ? ["D", "F"] : ["D", "F"];
        return {
            seats: `${r(h)}车 ${r(m)}${p[0]} · ${r(m)}${p[1]}`,
            gate: `检票口 ${"AB"[a%2]}${i(1,24)}`,
            board: wf(Math.max(0, l - 20)),
            boardLabel: "检票",
            bag: ""
        }
    }
    const c = o === "first" ? i(1, 2) : o === "business" ? i(3, 8) : o === "premium" ? i(11, 16) : i(24, 41),
        d = o === "first" || o === "business" ? ["A", "C"] : ["A", "B"];
    return {
        seats: `${c}${d[0]} · ${c}${d[1]}`,
        gate: `${t!=null&&t.fromTerm?`${t.fromTerm} · `:""}${"ABCDE"[a%5]}${i(2,39)}`,
        board: wf(Math.max(0, l - (o === "first" || o === "business" ? 45 : 40))),
        boardLabel: "登机",
        bag: o === "first" ? "40 kg" : o === "business" ? "30 kg" : "20 kg"
    }
}
const e0 = e => {
    var t, n, o;
    return ((o = (n = (t = e.transport) == null ? void 0 : t.options) == null ? void 0 : n[e.transport.mode]) == null ? void 0 : o.find(a => a.id === e.transport.goId)) || null
};
const zU = e => {
    var t, n, o;
    return ((o = (n = (t = e.transport) == null ? void 0 : t.options) == null ? void 0 : n[e.transport.mode]) == null ? void 0 : o.find(a => a.id === e.transport.retId)) || null
};
const YU = e => (e.stays || []).find(t => t.id === e.stayId) || null;

const routeLabels = {
    zh: ["出门", "车站", "机场", "自驾", "列车", "航班", "入住", "回到", "夜晚", "退房", "到家", "出发地", "目的地"],
    en: ["Leave for", "Station", "Airport", "Drive", "Train", "Flight", "Check in", "Return to", "Evening", "Check out", "Arrive home", "Origin", "Destination"],
    ja: ["出発", "駅", "空港", "ドライブ", "列車", "フライト", "チェックイン", "戻る", "夜", "チェックアウト", "帰宅", "出発地", "目的地"],
    ko: ["출발", "역", "공항", "자가용", "열차", "항공편", "체크인", "복귀", "저녁", "체크아웃", "귀가", "출발지", "목적지"],
    fr: ["Départ", "Gare", "Aéroport", "Voiture", "Train", "Vol", "Arrivée", "Retour", "Soir", "Départ", "Retour à la maison", "Origine", "Destination"],
    de: ["Abfahrt", "Bahnhof", "Flughafen", "Autofahrt", "Zug", "Flug", "Check-in", "Rückkehr", "Abend", "Check-out", "Ankunft zu Hause", "Start", "Ziel"],
    es: ["Salida", "Estación", "Aeropuerto", "Coche", "Tren", "Vuelo", "Entrada", "Regreso", "Noche", "Salida", "Llegada a casa", "Origen", "Destino"],
    it: ["Partenza", "Stazione", "Aeroporto", "Auto", "Treno", "Volo", "Check-in", "Rientro", "Sera", "Check-out", "Rientro a casa", "Origine", "Destinazione"],
    pt: ["Saída", "Estação", "Aeroporto", "Carro", "Trem", "Voo", "Check-in", "Retorno", "Noite", "Check-out", "Chegada em casa", "Origem", "Destino"],
    ru: ["Выезд", "Вокзал", "Аэропорт", "Авто", "Поезд", "Рейс", "Заселение", "Возвращение", "Вечер", "Выселение", "Возвращение домой", "Откуда", "Куда"],
    ar: ["المغادرة", "المحطة", "المطار", "بالسيارة", "قطار", "رحلة جوية", "تسجيل الوصول", "العودة", "المساء", "تسجيل المغادرة", "الوصول إلى المنزل", "المنطلق", "الوجهة"],
    yue: ["出門", "車站", "機場", "自駕", "列車", "航班", "入住", "返去", "夜晚", "退房", "返到屋企", "出發地", "目的地"]
};

function qU(e) {
    var m, p, f, y;
    const t = ((m = e.plan) == null ? void 0 : m.days) || [];
    if (!t.length) return e;
    const [leave, station, airport, drive, train, flight, checkIn, back, evening, checkOut, home, origin, destination] =
        routeLabels[e.planLanguage || "zh"] || routeLabels.en;
    const n = ((p = e.transport) == null ? void 0 : p.mode) || "flight",
        o = e0(e),
        a = zU(e),
        i = YU(e),
        r = ((f = e.origin) == null ? void 0 : f.name) || origin,
        l = ((y = e.dest) == null ? void 0 : y.name) || destination,
        c = t.length,
        d = (g, w, v) => {
            const k = {
                ...t$({
                    ...v,
                    auto: w,
                    by: "plan"
                }),
                id: `auto:${w}:${g}`
            };
            return {
                ...k,
                base: k.time
            }
        },
        u = n === "drive",
        h = t.map(g => {
            var $;
            const w = (g.items || []).filter(S => !S.auto),
                v = [];
            if (g.day === 1 && !u) {
                const S = Xo((o == null ? void 0 : o.dep) || "08:00") ?? 480,
                    T = Xo((($ = e.depart) == null ? void 0 : $.leave) || ""),
                    A = T != null && T <= S && S - T <= 360 ? T : Math.max(0, S - (n === "train" ? 60 : 150));
                v.push(d(1, "leave", {
                    time: wf(A),
                    kind: "transit",
                    title: `${leave} · ${(o==null?void 0:o.from)||(n==="train"?station:airport)}`
                }))
            }
            if (g.day === 1 && v.push(d(1, "go", {
                    time: u ? "08:00" : (o == null ? void 0 : o.dep) || "08:00",
                    kind: "transit",
                    title: u ? `${drive} · ${r} → ${l}` : `${n==="train"?train:flight} · ${(o==null?void 0:o.from)||r} → ${(o==null?void 0:o.to)||l}`,
                    note: u ? "" : [o == null ? void 0 : o.code, o == null ? void 0 : o.dur].filter(Boolean).join(" · ")
                })), i && g.day === 1 && v.push(d(1, "in", {
                    time: "15:00",
                    kind: "stay",
                    title: `${i.name} · ${checkIn}`,
                    place: i.name,
                    lat: i.lat,
                    lng: i.lng
                })), i && g.day < c && v.push(d(g.day, "night", {
                    time: "21:30",
                    kind: "stay",
                    title: `${back} · ${i.name}`,
                    place: i.name,
                    lat: i.lat,
                    lng: i.lng,
                    note: evening
                })), i && g.day === c && c > 1 && v.push(d(c, "out", {
                    time: "11:00",
                    kind: "stay",
                    title: `${i.name} · ${checkOut}`,
                    place: i.name,
                    lat: i.lat,
                    lng: i.lng
                })), g.day === c) {
                const S = u ? "16:00" : (a == null ? void 0 : a.dep) || "18:00";
                v.push(d(c, "ret", {
                    time: S,
                    kind: "ret",
                    title: u ? `${drive} · ${l} → ${r}` : `${n==="train"?train:flight} · ${(a==null?void 0:a.from)||l} → ${(a==null?void 0:a.to)||r}`,
                    note: u ? "" : [a == null ? void 0 : a.code, a == null ? void 0 : a.dur].filter(Boolean).join(" · ")
                })), v.push(d(c, "home", {
                    time: wf((Xo(u ? S : (a == null ? void 0 : a.arr) || S) ?? 1080) + (u ? 240 : 90)),
                    kind: "home",
                    title: home
                }))
            }
            const k = new Map((g.items || []).filter(S => S.auto).map(S => [S.id, S])),
                x = v.map(S => {
                    const T = k.get(S.id);
                    if (!T || T.title !== S.title) return S;
                    const A = T.base != null && T.time !== T.base;
                    return {
                        ...S,
                        time: A ? T.time : S.time,
                        status: T.status
                    }
                });
            return {
                ...g,
                items: Hg([...w, ...x])
            }
        });
    return {
        ...e,
        plan: {
            days: h
        }
    }
}
const S2t = (e, t) => `${e}:${t}`;
const A2t = (e, t) => `${e}:gap:${t||"start"}`;

function rw(e, t) {
    var n, o;
    return ((o = (((n = e.plan) == null ? void 0 : n.days) || []).find(a => a.day === t)) == null ? void 0 : o.items) || []
}

function Jhe(e, t) {
    var n;
    for (const o of ((n = e.plan) == null ? void 0 : n.days) || []) {
        const a = o.items.find(i => i.id === t);
        if (a) return {
            day: o.day,
            item: a
        }
    }
    return null
}

function Xv(e, t = Date.now()) {
    var a, i, r;
    if (e.timeMode === "virtual") {
        const l = Math.max(1, Math.min(e.days, ((a = e.clock) == null ? void 0 : a.day) || 1)),
            c = e.status === "ongoing" || e.status === "done";
        return {
            day: l,
            min: Xo((i = e.clock) == null ? void 0 : i.time) ?? Xo((r = rw(e, l)[0]) == null ? void 0 : r.time) ?? 480,
            before: !c,
            after: e.status === "done"
        }
    }
    const n = Vhe(e.startDate, kO(t)) + 1,
        o = new Date(t);
    return {
        day: Math.max(1, Math.min(e.days, n)),
        min: o.getHours() * 60 + o.getMinutes(),
        before: n < 1,
        after: n > e.days
    }
}

function YHe(e, t, n = Date.now()) {
    const o = Xv(e, n),
        a = rw(e, t).filter(c => c.status !== "cancelled"),
        i = o.after || t < o.day,
        r = o.before || t > o.day;
    let l = null;
    if (!i && !r)
        for (const c of a)(Xo(c.time) ?? 0) <= o.min && (l = c.id);
    return a.map(c => ({
        item: c,
        state: i ? "done" : r ? "next" : c.id === l ? "now" : (Xo(c.time) ?? 0) < o.min ? "done" : "next"
    }))
}

function C2t(e, t = Date.now()) {
    const n = Xv(e, t),
        o = YHe(e, n.day, t).find(a => a.state === "now");
    return o ? {
        day: n.day,
        itemId: o.item.id
    } : {
        day: n.day,
        gapAfter: null
    }
}

function _2t(e, t = Date.now()) {
    return Vhe(kO(t), e.startDate)
}

function copyPlan(plan) {
    return typeof structuredClone === 'function' ? structuredClone(plan) : JSON.parse(JSON.stringify(plan));
}
function KHe(e, t, n = "me", o = Date.now()) {
    var h;
    const a = e.plan,
        i = (((h = e.plan) == null ? void 0 : h.days) || []).map(m => ({
            ...m,
            items: [...m.items]
        })),
        r = t.target ? Jhe({
            plan: {
                days: i
            }
        }, t.target) : null,
        l = m => i.find(p => p.day === m);
    let c = "";
    const d = m => `「${m.title}」`;
    if (t.op === "cancel" && r) {
        const m = l(r.day);
        m.items = m.items.map(p => p.id === t.target ? {
            ...p,
            status: "cancelled"
        } : p), c = `取消${d(r.item)}`
    } else if (t.op === "restore" && r) {
        const m = l(r.day);
        m.items = m.items.map(p => p.id === t.target ? {
            ...p,
            status: "planned"
        } : p), c = `恢复${d(r.item)}`
    } else if (t.op === "delay" && r) {
        const m = l(r.day),
            p = t.time ? uy(t.time) : wf((Xo(r.item.time) ?? 600) + (Number(t.minutes) || 60));
        m.items = Hg(m.items.map(f => f.id === t.target ? {
            ...f,
            time: p
        } : f)), c = `${d(r.item)}改到 ${p}`
    } else if (t.op === "replace" && r) {
        const m = l(r.day),
            p = t$({
                title: t.title,
                time: t.time || r.item.time,
                kind: t.kind || r.item.kind,
                place: t.place,
                lat: t.lat,
                lng: t.lng,
                note: t.note
            }, n);
        m.items = Hg(m.items.map(f => f.id === t.target ? {
            ...f,
            status: "cancelled"
        } : f).concat(p)), c = `${d(r.item)}换成「${p.title}」`
    } else if (t.op === "add") {
        const m = Math.max(1, Math.min(i.length, Number(t.day) || 1)),
            p = l(m);
        if (!p) return {
            trip: e,
            change: null
        };
        const f = t$({
            title: t.title,
            time: t.time,
            kind: t.kind || "sight",
            place: t.place,
            lat: t.lat,
            lng: t.lng,
            note: t.note
        }, n);
        p.items = Hg([...p.items, f]), c = `第 ${m} 天 ${f.time} 新增「${f.title}」`
    } else if (t.op === "extend" && r) {
        const m = Math.max(15, Math.min(240, Number(t.minutes) || 60)),
            p = l(r.day),
            f = Xo(r.item.time) ?? 0;
        p.items = Hg(p.items.map(y => (Xo(y.time) ?? 0) > f && y.status !== "cancelled" && y.kind !== "ret" && y.kind !== "home" ? {
            ...y,
            time: wf((Xo(y.time) ?? 0) + m)
        } : y)), c = `在${d(r.item)}多停留 ${m} 分钟，之后的安排顺延`
    } else if (t.op === "end_day") {
        const m = (r == null ? void 0 : r.day) || Number(t.day) || 1,
            p = l(m),
            f = t.time ? Xo(t.time) : r ? Xo(r.item.time) : 0;
        let y = 0;
        p.items = p.items.map(g => (Xo(g.time) ?? 0) > (f ?? 0) && g.status === "planned" && !g.auto ? (y++, {
            ...g,
            status: "cancelled"
        }) : g), c = `提前结束第 ${m} 天，取消之后 ${y} 项安排`
    } else if (t.op === "extend_trip") {
        const m = i[i.length - 1],
            p = m.items.filter(g => !g.auto);
        i[i.length - 1] = {
            ...m,
            items: p
        }, i.push({
            day: m.day + 1,
            items: []
        });
        const f = qU({
                ...e,
                days: i.length,
                plan: {
                    days: i
                }
            }),
            y = {
                id: t.changeId || Cl("ch"),
                by: n,
                at: o,
                desc: "行程延长一天，返程顺延",
                before: copyPlan(a),
                prevDays: e.days
            };
        return {
            trip: {
                ...f,
                log: [...e.log || [], y].slice(-60),
                updatedAt: o
            },
            change: y
        }
    } else return {
        trip: e,
        change: null
    };
    const u = {
        id: t.changeId || Cl("ch"),
        by: n,
        at: o,
        desc: c,
        why: ks(t.note || t.why, 60),
        before: copyPlan(a)
    };
    return {
        trip: {
            ...e,
            plan: {
                days: i
            },
            log: [...e.log || [], u].slice(-60),
            updatedAt: o
        },
        change: u
    }
}

function E2t(e, t, n = Date.now()) {
    const o = (e.log || []).find(a => a.id === t);
    return !o || o.undone || !o.before ? e : {
        ...e,
        plan: copyPlan(o.before),
        ...o.prevDays ? {
            days: o.prevDays
        } : null,
        log: (e.log || []).map(a => a.id === t ? {
            ...a,
            undone: !0,
            undoneAt: n
        } : a),
        updatedAt: n
    }
}
const VHe = 6371;

function o6(e, t) {
    const n = r => r * Math.PI / 180,
        o = n(t.lat - e.lat),
        a = n(t.lng - e.lng),
        i = Math.sin(o / 2) ** 2 + Math.cos(n(e.lat)) * Math.cos(n(t.lat)) * Math.sin(a / 2) ** 2;
    return 2 * VHe * Math.asin(Math.min(1, Math.sqrt(i)))
}
const JHe = (e, t) => Math.round(o6(e, t) * 1.28);
const XHe = e => Math.round(e / (e > 80 ? 82 : e > 20 ? 55 : 30) * 60);

function QHe(e) {
    const t = Math.max(0, Math.round(e || 0));
    return t < 60 ? `${t} min` : `${Math.floor(t/60)}h${t%60?String(t%60).padStart(2,"0"):""}`
}

function ZHe(e) {
    var l, c, d, u, h;
    const t = [],
        n = m => {
            if (m.lat == null || m.lng == null) return;
            const p = t[t.length - 1];
            p && o6(p, m) < 2 || t.push(m)
        },
        o = e.origin || {};
    o.lat != null && n({
        name: o.name || "出发地",
        lat: o.lat,
        lng: o.lng,
        day: 1,
        kind: "origin"
    });
    for (const m of ((l = e.plan) == null ? void 0 : l.days) || []) {
        const p = m.items.some(f => !f.auto && f.status !== "cancelled" && f.lat != null);
        for (const f of m.items) f.status === "cancelled" || f.kind === "home" || f.kind === "ret" || f.kind === "transit" || f.auto && f.kind === "stay" && p || n({
            name: f.place || f.title,
            lat: f.lat,
            lng: f.lng,
            day: m.day,
            itemId: f.id,
            time: f.time,
            kind: f.kind
        })
    }
    const a = ((d = (c = e.plan) == null ? void 0 : c.days) == null ? void 0 : d.length) || e.days || 1;
    if (o.lat != null) {
        const m = t[t.length - 1];
        (!m || o6(m, o) >= 2) && t.push({
            name: o.name || "出发地",
            lat: o.lat,
            lng: o.lng,
            day: a,
            kind: "origin",
            end: !0
        })
    }
    const i = [];
    for (let m = 1; m < t.length; m++) {
        const p = t[m - 1],
            f = t[m],
            y = Math.max(1, JHe(p, f)),
            g = f.day,
            w = {
                from: p.name,
                to: f.name,
                km: y,
                min: XHe(y),
                day: g,
                driver: ((h = (u = e.transport) == null ? void 0 : u.drivers) == null ? void 0 : h[String(g)]) === "me" ? "me" : "char",
                i: m
            };
        y > 150 && (w.rest = {
            at: .5,
            min: 20
        }), i.push(w)
    }
    const r = [];
    for (const m of i) {
        let p = r.find(f => f.day === m.day);
        p || (p = {
            day: m.day,
            from: m.from,
            to: m.to,
            km: 0,
            min: 0,
            driver: m.driver,
            legs: 0
        }, r.push(p)), p.to = m.to, p.km += m.km, p.min += m.min + (m.rest ? m.rest.min : 0), p.legs += 1
    }
    return {
        stations: t,
        legs: i,
        days: r,
        km: i.reduce((m, p) => m + p.km, 0)
    }
}

function rA(e, t, n, o, a) {
    const i = 1 - a;
    return [0, 1].map(r => i ** 3 * e[r] + 3 * i * i * a * t[r] + 3 * i * a * a * n[r] + a ** 3 * o[r])
}

function I2t(e, {
    W: t = 300,
    H: n = 118,
    padX: o = 18,
    padTop: a = 16,
    padBottom: i = 24
} = {}) {
    const r = e.stations;
    if (r.length < 2) return null;
    const l = r.reduce((S, T) => S + T.lat, 0) / r.length,
        c = Math.cos(l * Math.PI / 180),
        d = r.map(S => S.lng * c),
        u = r.map(S => -S.lat),
        [h, m] = [Math.min(...d), Math.max(...d)],
        [p, f] = [Math.min(...u), Math.max(...u)],
        y = t - o * 2,
        g = n - a - i,
        w = Math.min(y / Math.max(1e-6, m - h), g / Math.max(1e-6, f - p)),
        v = o + (y - (m - h) * w) / 2,
        k = a + (g - (f - p) * w) / 2,
        x = r.map((S, T) => [+(v + (d[T] - h) * w).toFixed(1), +(k + (u[T] - p) * w).toFixed(1)]),
        $ = e.legs.map((S, T) => {
            const A = x[T],
                _ = x[T + 1],
                C = (_[0] - A[0]) * .45,
                N = Math.abs(_[0] - A[0]) < 8 ? (_[1] - A[1]) * .35 : 0,
                O = [A[0] + C, A[1] + N],
                W = [_[0] - C, _[1] - N],
                I = Array.from({
                    length: 24
                }, (j, E) => {
                    const L = rA(A, O, W, _, E / 24),
                        Y = rA(A, O, W, _, (E + 1) / 24);
                    return Math.hypot(Y[0] - L[0], Y[1] - L[1])
                }).reduce((j, E) => j + E, 0);
            return {
                d: `M${A[0]} ${A[1]} C${O[0].toFixed(1)} ${O[1].toFixed(1)} ${W[0].toFixed(1)} ${W[1].toFixed(1)} ${_[0]} ${_[1]}`,
                len: I,
                rest: S.rest ? rA(A, O, W, _, S.rest.at).map(j => +j.toFixed(1)) : null,
                pts: Array.from({
                    length: 33
                }, (j, E) => rA(A, O, W, _, E / 32))
            }
        });
    return {
        pos: x,
        segs: $,
        W: t,
        H: n
    }
}

function O2t(e, t = "我", n = "他") {
    var c, d, u;
    const o = [],
        a = (c = e.transport) == null ? void 0 : c.mode,
        i = e0(e),
        r = zU(e);
    if (a === "drive") o.push({
        id: "v:drive",
        kind: "drive",
        title: `${((d=e.origin)==null?void 0:d.name)||""} → ${((u=e.dest)==null?void 0:u.name)||""} · 自驾`,
        date: e.startDate,
        sub: "路书",
        right: "往返"
    });
    else {
        const h = jO(e).label;
        i && o.push({
            id: "v:go",
            kind: a,
            title: `${i.fromCode||i.from} → ${i.toCode||i.to} · ${i.dep}`,
            date: e.startDate,
            sub: [i.code, h, JC(e, i).seats].filter(Boolean).join(" · "),
            right: "两人",
            leg: i
        }), r && o.push({
            id: "v:ret",
            kind: a,
            ret: !0,
            title: `${r.fromCode||r.from} → ${r.toCode||r.to} · ${r.dep}`,
            date: HU(e, e.days),
            sub: [r.code, h, JC(e, r).seats].filter(Boolean).join(" · "),
            right: "返程",
            leg: r
        })
    }
    const l = YU(e);
    l && o.push({
        id: "v:stay",
        kind: "stay",
        title: l.name,
        date: e.startDate,
        sub: [l.room, `${Math.max(1,e.days-1)} 晚`, l.breakfast].filter(Boolean).join(" · "),
        right: "15:00 入住"
    });
    for (const h of e.vouchers || []) o.push(h);
    return o
}

function M2t(e, t, n, o, {
    now: a = Date.now(),
    changeId: i = null
} = {}) {
    var u;
    const r = e.plan,
        l = Array.isArray(o == null ? void 0 : o.items) ? o.items : [],
        c = (((u = e.plan) == null ? void 0 : u.days) || []).map(h => {
            if (h.day !== t) return h;
            const m = new Set(l.map(y => y.keep).filter(Boolean)),
                p = h.items.map(y => {
                    if ((Xo(y.time) ?? 0) < n || y.status === "cancelled") return y;
                    if (m.has(y.id)) {
                        const g = l.find(w => w.keep === y.id);
                        return {
                            ...y,
                            time: uy(g.time, y.time)
                        }
                    }
                    return y.auto ? y : {
                        ...y,
                        status: "cancelled"
                    }
                }),
                f = l.filter(y => !y.keep || !h.items.some(g => g.id === y.keep)).map(y => t$(y, "char"));
            return {
                ...h,
                items: Hg([...p, ...f])
            }
        }),
        d = {
            id: i || Cl("ch"),
            by: "char",
            at: a,
            desc: `按商量的结果调整了第 ${t} 天剩下的安排`,
            why: String((o == null ? void 0 : o.quote) || "").slice(0, 80),
            before: r,
            consult: !0
        };
    return {
        ...e,
        plan: {
            days: c
        },
        log: [...e.log || [], d].slice(-60),
        updatedAt: a
    }
}
const Xhe = (e, t) => {
    const [n, o, a] = String(e || "").split("-").map(Number), i = Xo(t);
    return n && i != null ? new Date(n, o - 1, a, Math.floor(i / 60), i % 60).getTime() : null
};

function PN(e) {
    var n;
    if ((e == null ? void 0 : e.timeMode) !== "real") return null;
    const t = rw(e, 1).find(o => o.auto === "go");
    return Xhe(e.startDate, (t == null ? void 0 : t.time) || ((n = e0(e)) == null ? void 0 : n.dep) || "08:00")
}

function Qhe(e) {
    var a, i;
    const t = PN(e);
    if (t == null) return null;
    const n = ((a = e.transport) == null ? void 0 : a.mode) || "flight",
        o = (i = e.depart) != null && i.leave ? Xhe(e.startDate, e.depart.leave) : null;
    return o != null && o <= t && t - o <= 6 * 36e5 ? o : t - (n === "drive" ? 0 : n === "train" ? 60 : 150) * 6e4
}

function R2t(e, t = Date.now()) {
    const n = PN(e);
    return n == null ? {
        state: (e == null ? void 0 : e.status) === "ongoing" || (e == null ? void 0 : e.status) === "done" ? "gone" : "before",
        left: 0
    } : t >= n ? {
        state: "gone",
        left: 0
    } : n - t <= 36e5 ? {
        state: "boarding",
        left: n - t
    } : {
        state: "before",
        left: n - t
    }
}

function D2t(e) {
    const t = Math.max(0, Math.round(e / 6e4)),
        n = Math.floor(t / 1440),
        o = Math.floor(t % 1440 / 60),
        a = t % 60;
    return n ? `${n} 天${o?` ${o} 小时`:""}` : o ? `${o} 小时${a?` ${a} 分`:""}` : `${a} 分钟`
}
const aH = ["coast", "island", "tropical", "mountain", "lake", "snow", "forest", "road", "oldtown", "temple", "street", "citynight", "city", "europe", "sky"];
const DJe = [
    ["snow", /雪|滑雪|冰|北海道|札幌|极光|冬/],
    ["island", /圣托里尼|希腊|岛/],
    ["coast", /海|滩|湾|港|岸|浪|束草|釜山|三亚|厦门|青岛/],
    ["temple", /寺|神社|鸟居|奈良|富士|稻荷|塔/],
    ["oldtown", /京都|古城|古镇|老街|町|镰仓|丽江|平遥/],
    ["citynight", /东京|首尔|香港|大阪|台北|夜|霓虹|涩谷|新宿|明洞/],
    ["europe", /巴黎|伦敦|罗马|威尼斯|意大利|法国|英国|欧洲|布拉格|维也纳|巴塞罗那/],
    ["tropical", /巴厘|泰国|普吉|马尔代夫|热带|椰|度假/],
    ["mountain", /山|峰|阿尔卑斯|高原|徒步/],
    ["lake", /湖/],
    ["forest", /森林|林|屋久岛/],
    ["road", /自驾|公路|路/],
    ["city", /城市|上海|纽约|都市/]
];

function LJe(...e) {
    const t = e.filter(Boolean).join(" ");
    for (const [n, o] of DJe)
        if (o.test(t)) return n;
    return ""
}
const sX = [
    ["natural", "自然", "真实自然光，低饱和，干净克制的画面"],
    ["film", "胶片", "35mm 胶片质感，Kodak Portra 400 的肤色与暖调，细腻颗粒，柔和高光，暗部略微抬起"],
    ["fuji", "富士", "Fujifilm 胶片色调，阴影偏青绿，空气感清透，色彩克制"],
    ["japanese", "日系", "低对比、高明度、淡雅的日系色调，留白多，柔光"],
    ["cinema", "电影", "电影画面感，2.39:1 的构图节奏，克制的电影调色，暗部有层次"],
    ["custom", "自定义", ""]
];
const Age = {
    imageAuto: !1,
    imageStyle: "natural",
    imageStyleText: ""
};
const mCt = e => {
    var t;
    return {
        ...Age,
        ...((t = e == null ? void 0 : e.travel) == null ? void 0 : t.prefs) || {}
    }
};
const Lr = (e, t) => String(e ?? "").replace(/\s+/g, " ").trim().slice(0, t);

function iH(e) {
    if (e && typeof e == "object") return e;
    const t = String(e || "").replace(/```[a-z]*|```/gi, "").trim(),
        n = t.indexOf("{"),
        o = t.lastIndexOf("}");
    if (n < 0 || o <= n) return null;
    try {
        return JSON.parse(t.slice(n, o + 1))
    } catch {}
    try {
        return JSON.parse(t.slice(n, o + 1).replace(/,\s*([}\]])/g, "$1"))
    } catch {
        return null
    }
}
const KN = "- What you say between you two keeps its meaning wherever you use it, here included: a pet name or tease still means the person it refers to (said however you would say it); it never turns into a literal thing (a name taken from an animal still means her, not an animal coming along).";

function fCt(e, {
    days: t,
    month: n
} = {}) {
    return [{
        role: "system",
        content: ["You are planning a trip for the two of you. Suggest three destinations you would actually want to take her to, chosen the way you yourself would choose.", "Real places only. Each one is your own pick for your own reasons; the reason line is in your voice, plain and short (not a slogan, not a sales line).", `Output only JSON: {"items":[{"name":"<city in the requested language>","en":"<city in English, uppercase>","country":"<country>","lat":0,"lng":0,"days":<n>,"tags":["<2–3 short words on the feel of the trip>"],"look":"<one of: ${aH.join("|")}>","quote":"<your reason, one sentence, in your voice>"}]}`, `Trip length she has in mind: about ${t||3} days${n?`, in ${n}`:""}.`, KN].join(`
`)
    }, {
        role: "user",
        content: e
    }]
}

function gCt(e) {
    const t = iH(e);
    return (Array.isArray(t == null ? void 0 : t.items) ? t.items : []).slice(0, 3).map(n => ({
        name: Lr(n.name, 16),
        en: Lr(n.en, 20).toUpperCase(),
        country: Lr(n.country, 12),
        lat: Number(n.lat) || null,
        lng: Number(n.lng) || null,
        days: Math.max(1, Math.min(10, Number(n.days) || 3)),
        tags: (Array.isArray(n.tags) ? n.tags : []).map(o => Lr(o, 6)).filter(Boolean).slice(0, 3),
        quote: Lr(n.quote, 60),
        look: aH.includes(n.look) ? n.look : ""
    })).filter(n => n.name)
}
const rH = `{
 "dest":{"name":"<real destination name in the requested language, keep the specific place, no tagline>","en":"<CITY>","country":"<country>","lat":0,"lng":0,"look":"<the one word that best fits how this place looks: ${aH.join("|")}>"},
 "origin":{"name":"<city you set out from>","en":"<CITY>","lat":0,"lng":0},
 "days":[{"day":1,"items":[{"time":"HH:MM","title":"<stop or activity>","kind":"sight|meal|shop|free","place":"<place name>","lat":0,"lng":0,"note":"<practical note, short>","quote":"<optional: one line from you about it, only where you have something of your own to say>"}]}],
 "stays":[{"name":"<real or plausible place to stay>","area":"<area · walking distance>","price":<per night>,"room":"<room type>","breakfast":"<breakfast>","desc":"<one line>","quote":"<why you picked it, your voice>","pick":"<what you say to her if she chooses this one>","lat":0,"lng":0}],
 "transport":{"mode":"flight|train|drive","quote":"<your line about how you two get there>","road":"<main road, if driving makes sense>",
   "options":{"flight":{"go":[<2 options>],"ret":[<2 options>]},"train":{"go":[<2 options>],"ret":[<2 options>]}},
   "cabin":{"flight":"economy|premium|business|first","train":"second|first|business"},
   "drivers":{"1":"you|her"}},
 "nearby":[{"near":"<a stop name from the itinerary>","food":[{"name":"<restaurant>","type":"<cuisine · feature>","price":"$|$$|$$$","quote":"<optional, your voice>"}],"shops":[{"name":"<shop or street>","items":[{"name":"<thing>","price":<n>,"note":"<2–4 chars>"}]}]}],
 "packing":[{"text":"<item>","note":"<short reason>","by":"base|char","tick":"<optional: what you say when she ticks it off>"}],
 "budget":{"total":<n, for both>,"payer":"you|her|split","note":"<one line>"},
 "voucherNote":"<a short note you write on the ticket for her>",
 "lines":{"window":{"her":"<what you say if she takes the window seat>","you":"<what you say if she gives the window seat to you>"},"issue":"<what you say when she confirms everything and the tickets are issued>","steps":{"route":"<what you say as she looks at how you two get there>","seats":"<… as she picks your seats>","stay":"<… as she picks where to stay>","days":"<… as she goes over the days>","packing":"<… as she starts packing>"}},
 "depart":{"leave":"HH:MM","line":"<the message you send her on day 1 when it is time to leave home>"}
}
Each transport option: {"code":"<flight / train no.>","from":"<station or airport>","fromCode":"<IATA or short>","fromTerm":"<departure terminal, if the airport has several; else empty>","to":"…","toCode":"…","dep":"HH:MM","arr":"HH:MM","dur":"<duration>","price":<per person, economy / second class>,"pick":"<what you say to her if she chooses this one>"}
When returning stays, provide at least 2 distinct hotels. When returning nearby, include each main stop with at least 2 distinct nearby restaurants in food and 1–2 nearby shops. For each shop, list at least 2 distinct local souvenirs in items.
In this JSON "you" is you and "her" is her (payer, drivers).`;

function yCt(e, t) {
    var n, o, a;
    return [{
        role: "system",
        content: ["You are planning this trip with her: the two of you, together. Produce the whole plan in one go.", `Destination: ${((n=t.dest)==null?void 0:n.name)||"(you choose)"}${(o=t.dest)!=null&&o.country?`, ${t.dest.country}`:""}. Setting out from: ${((a=t.origin)==null?void 0:a.name)||"(where you two live)"}. ${t.days} days starting ${t.startDate}. Pace: ${MHe[t.pace]||"normal"}.`, "- Everything is real or plausible for that place and season: real neighbourhoods, sights, roads, airlines / trains, realistic times, prices in USD. Coordinates are approximate real ones (decimal degrees); they are used to draw the route.", "- days: only what you two do there (sights, meals, shops, free time). Do not add the outbound / return journey, check-in, check-out or going back to the hotel at night; those are added from the transport and stay you pick. Day 1 starts after arrival; the last day ends before the return.", "- How the days are shaped, who pays, what you note on the list: decided by who you are and how things are between you, not by a template. Your own lines (quote) appear only where you have something of your own to say; leave them out elsewhere.", "- transport.mode is the way you would choose to go. Give flight and train options either way when they exist for this route (empty arrays when they do not); cabin is the class you would book for the two of you on each; drivers says who drives on each day if you drive.", '- packing: what this place and season need, plus anything you would add for her (by:"you").', "- pick, tick, lines (lines.steps: as she comes to each part of getting ready) and depart.line are written now and appear later, at the moment she does that thing, as your chat message to her: each is what you yourself would say then. Leave one empty when you would not say anything.", "- depart.leave: the time on day 1 you two need to leave home for the outbound journey, worked out from how you travel, how far the station or airport is and how early you like to be.", KN, "Output only JSON in this shape:", rH].join(`
`)
    }, {
        role: "user",
        content: e
    }]
}

function j_(e) {
    const t = e.packing || [];
    return t.length ? `- Packing (if it changes, return the whole list; an item already on it carries its id as "id"): ${t.map(n=>`[${n.id}] ${n.text}${n.done?" (packed)":""}`).join(", ")}` : ""
}

function wCt(e, t, n) {
    return [{
        role: "system",
        content: ["You and she are planning this trip together. She has looked at the current plan (below, possibly already edited by her) and asked you to adjust it.", 'Take her edits as given; change what her request needs, and anything else you yourself would change in light of it. Return only the parts that change, in the same JSON shape as the plan (any of: days, stays, transport, nearby, packing, budget), plus "quote": one line from you about the change, in your voice.', "If days change, return the full list of days (all of them). Output only JSON.", KN, `Plan shape for reference:
${rH}`].join(`
`)
    }, {
        role: "user",
        content: `${e}

=== CURRENT PLAN ===
${HO(t,{ids:!1})}${j_(t)?`
${j_(t)}`:""}

=== WHAT SHE ASKS ===
${Lr(n,400)||"(no words; adjust as you see fit)"}`
    }]
}

function bCt(e, t, n, o, {
    step: a = ""
} = {}) {
    const i = (n || []).slice(-10).map(r => `${r.who==="me"?"She":"You"}: ${r.text}`).join(`
`);
    return [{
        role: "system",
        content: ["You and she are getting ready for this trip together in the travel app, before it starts: choosing the tickets, seats, the place to stay, the days and what to pack. She has just said something to you here.", "Answer her as yourself, the way you would really answer. If what she says calls for changing the plan (or you yourself would change something because of it), make the change; otherwise change nothing.", 'Output only JSON: {"reply":"<what you say back to her, your voice, one to three sentences>"} plus, only for what changes, the parts in the plan shape (any of: days, stays, transport, nearby, packing, budget). If days change, return all of them; if packing changes, return the whole list, each item already on it with its id.', KN, `Plan shape for reference:
${rH}`].join(`
`)
    }, {
        role: "user",
        content: `${e}

=== CURRENT PLAN ===
${HO(t,{ids:!1})}

=== CHOSEN SO FAR ===
${j$(t)||"- (nothing yet)"}${j_(t)?`
${j_(t)}`:""}${a?`
- She is looking at: ${a}`:""}

=== YOUR TALK HERE SO FAR ===
${i||"(nothing yet)"}

=== WHAT SHE SAYS NOW ===
${Lr(o,400)||"(nothing new: she is waiting for you to speak)"}`
    }]
}

function vCt(e, t, {
    day: n,
    fromMin: o,
    reason: a
}) {
    const i = rw(t, n).filter(r => r.status !== "cancelled" && (Xo(r.time) ?? 0) >= o);
    return [{
        role: "system",
        content: ["You are on this trip with her, right now. She wants to change what is left of today and asked what you think.", "Return the rest of today as you would have it now: keep, move, drop or add. Real places near where you are. Items that are bookings or journeys (marked [fixed]) keep their time unless the change requires otherwise.", KN, 'Output only JSON: {"items":[{"keep":"<id of an existing item, if kept or moved>","time":"HH:MM","title":"…","kind":"sight|meal|shop|free|stay","place":"…","lat":0,"lng":0,"note":"…"}],"quote":"<what you say to her about it, your voice, one or two sentences>"}'].join(`
`)
    }, {
        role: "user",
        content: `${e}

=== THE REST OF DAY ${n} ===
${i.map(r=>`- [${r.id}] ${r.time} ${r.title}${r.auto?" [fixed]":""}`).join(`
`)||"(nothing left)"}

=== HER REASON ===
${Lr(a,200)||"(none given)"}`
    }]
}

function HO(e, {
    ids: t = !0,
    onlyDay: n = null
} = {}) {
    var a;
    const o = [];
    for (const i of ((a = e.plan) == null ? void 0 : a.days) || [])
        if (!(n && i.day !== n)) {
            o.push(`Day ${i.day} (${WU(HU(e,i.day))}):`);
            for (const r of i.items) o.push(`  ${t?`[${r.id}] `:""}${r.time} ${r.title}${r.status==="cancelled"?" (cancelled)":""}${r.note?` · ${r.note}`:""}`)
        } return o.join(`
`)
}

function j$(e) {
    var r, l, c, d;
    const t = [],
        n = (r = e.transport) == null ? void 0 : r.mode,
        o = e0(e),
        a = zU(e);
    if (n === "drive") t.push(`- Driving (${((l=e.transport)==null?void 0:l.road)||"by road"}); who drives each day: ${Object.entries(((c=e.transport)==null?void 0:c.drivers)||{}).map(([u,h])=>`
day ${u} ${h === "me" ? "her" : "you"}`).join(", ")||"not set"}`);
    else {
        const u = jO(e);
        o && t.push(`- Outbound ${qC[n]} ${o.code} ${o.from}→${o.to} ${o.dep}–${o.arr}, ${u.label}, seats ${JC(e,o).seats}`), a && t.push(`- Return ${qC[n]} ${a.code} ${a.from}→${a.to} ${a.dep}–${a.arr} on day ${e.days}, ${u.label}, seats ${JC(e,a).seats}`)
    }(d = e.budget) != null && d.payer && t.push(`- Paying: ${{char:"you",me:"she",split:"split between you"}[e.budget.payer]||"split between you"}`);
    const i = YU(e);
    i && t.push(`- Staying at ${i.name} (${[i.room,i.breakfast].filter(Boolean).join(", ")})`);
    for (const u of e.vouchers || []) t.push(`- ${u.kind==="table"?"Table booked":"Ticket"}: ${u.title} · ${u.sub||""} · ${WU(u.date)} ${u.time||""} (by ${u.by==="char"?"you":"her"})`);
    for (const u of e.souvenirs || []) t.push(`- Bought: ${u.name}${u.for==="her"?" for her":u.for==="char"?" for you":""} (by ${u.by==="char"?"you":"her"}${u.secret?", she does not know yet":""})`);
    return t.join(`
`)
}
const zJe = {
    "「": "」",
    "『": "』",
    "“": "”",
    '"': '"'
};

function YJe(e, t = {}) {
    const n = [];
    for (const o of String(e || "").split(/\n+/).map(a => a.trim()).filter(Boolean)) {
        let a = "",
            i = 0;
        const r = () => {
            const l = a.trim().replace(/[，,]$/, "");
            l && n.push({
                kind: "p",
                text: l
            }), a = ""
        };
        for (; i < o.length;) {
            const l = o[i];
            if (l === "*") {
                const d = o[i + 1] === "*" ? 2 : 1,
                    u = o.indexOf("*".repeat(d), i + d);
                if (u > i + d) {
                    r(), n.push({
                        kind: "thought",
                        text: o.slice(i + d, u).trim()
                    }), i = u + d;
                    continue
                }
            }
            const c = zJe[l];
            if (c) {
                const d = o.indexOf(c, i + 1);
                if (d > i + 1) {
                    const u = o.slice(i + 1, d).trim(),
                        h = a.match(/(^|[。！？\s])([^。！？\s「」：:]{1,8})[：:]\s*$/),
                        m = a.match(/([^。！？]*)[：:]\s*$/);
                    h && !/^(他|你)/.test(h[2]) && !(t.charName && h[2].startsWith(t.charName)) ? (a = a.slice(0, a.length - h[0].length + h[1].length), r(), n.push({
                        kind: "other",
                        who: h[2],
                        text: u
                    })) : m && m[1].trim() && !/^\s*(他|$)/.test(m[1]) && !(t.charName && m[1].trim().startsWith(t.charName)) ? (r(), n.push({
                        kind: /^\s*你/.test(m[1]) ? "mine" : "other",
                        who: "",
                        text: u
                    })) : (r(), n.push({
                        kind: "his",
                        text: u
                    })), i = d + 1, /[，,]/.test(o[i] || "") && i++;
                    continue
                }
            }
            a += l, i++
        }
        r()
    }
    return n
}

function qJe(e) {
    const t = String(e || ""),
        n = [];
    let o = "",
        a = 0;
    const i = {
            "（": "）",
            "(": ")"
        },
        r = (l, c) => {
            const d = String(c || "").trim();
            d && n.push({
                kind: l,
                text: d
            })
        };
    for (; a < t.length;) {
        const l = i[t[a]];
        if (l) {
            const c = t.indexOf(l, a + 1);
            if (c > a + 1) {
                r("say", o), o = "", r("act", t.slice(a + 1, c)), a = c + 1;
                continue
            }
        }
        o += t[a], a++
    }
    return r("say", o), n.map(l => l.kind === "say" ? {
        ...l,
        text: l.text.replace(/^[「“"]|[」”"]$/g, "")
    } : l)
}

function ACt(e, t = 6) {
    var o, a;
    const n = [];
    for (const i of ((o = e.plan) == null ? void 0 : o.days) || [])
        for (const r of i.items) {
            const l = ((a = e.scenes) == null ? void 0 : a[`${i.day}:${r.id}`]) || [];
            for (let c = 0; c < l.length - 1; c++) {
                const d = l[c],
                    u = l[c + 1];
                if (d.who !== "me" || u.who !== "char") continue;
                const h = qJe(d.text).find(p => p.kind === "say"),
                    m = YJe(u.text).find(p => p.kind === "his");
                if (h && m) {
                    n.push({
                        where: r.place || r.title,
                        day: i.day,
                        time: u.time || r.time,
                        me: Lr(h.text, 40),
                        him: Lr(m.text, 40)
                    });
                    break
                }
            }
        }
    return n.slice(0, t)
}

function TCt(e, t, {
    charName: o,
    meName: a
}) {
    var r, l;
    const i = [];
    for (const c of ((r = t.plan) == null ? void 0 : r.days) || [])
        for (const d of c.items) {
            const u = ((l = t.scenes) == null ? void 0 : l[`${c.day}:${d.id}`]) || [];
            u.length && i.push(`[Day ${c.day} · ${d.title}]
${u.slice(-6).map(h=>`${h.who==="me"?a:h.who==="char"?o:"·"}: ${Lr(h.text,300)}`).join(`
`)}`)
        }
    return [{
        role: "system",
        content: ["The trip is over and you are home. Write, in your own voice:", "- postcard: a postcard to her about this trip, a few short sentences, plain, about something that actually happened on it (not a summary, not a vow).", 'Output only JSON: {"postcard":"…"}'].filter(Boolean).join(`
`)
    }, {
        role: "user",
        content: `${e}

=== THE TRIP ===
${HO(t,{ids:!1})}
${j$(t)}

=== WHAT HAPPENED (excerpts) ===
${i.join(`

`).slice(0,9e3)||"(nothing written)"}`
    }]
}
const Tge = ["minimal", "film", "magazine", "collage"];
const $_ = {
    sans: '"Helvetica Neue","PingFang SC",sans-serif',
    serif: 'Georgia,"Songti SC","Noto Serif SC",serif',
    mono: '"SF Mono",Menlo,monospace',
    hand: '"Kaiti SC","STKaiti","KaiTi",serif'
};
const Cge = ["none", "tape", "stamp", "grid", "perforation", "rule"];

function CCt(e) {
    return [{
        role: "system",
        content: ["Design a travel-journal page template from the direction she gives. You choose parameters only; a renderer draws the page.", `Output only JSON: {"name":"<short name>","sub":"<brief subtitle>","layout":"${Tge.join("|")}","bg":"#hex","paper":"#hex (card / photo frame colour)","ink":"#hex","ink2":"#hex (secondary text)","accent":"#hex","font":"${Object.keys($_).join("|")}","titleFont":"${Object.keys($_).join("|")}","decor":"${Cge.join("|")}","radius":<0–20>,"tilt":<-3–3, degrees for cards>,"grain":<0–1>,"photoFilter":"none|film|warm|cool|fade|grayscale"}`, "Keep it refined and legible: enough contrast between ink and bg, a restrained palette."].join(`
`)
    }, {
        role: "user",
        content: Lr(e, 300) || "简约"
    }]
}
const JJe = /^#[0-9a-f]{3}([0-9a-f]{3})?$/i;

function _Ct(e) {
    const t = iH(e);
    if (!t) return null;
    const n = (o, a) => JJe.test(String(o || "").trim()) ? String(o).trim() : a;
    return {
        id: `tpl${Date.now().toString(36)}`,
        ai: !0,
        name: Lr(t.name, 24) || "自定义",
        sub: Lr(t.sub, 48),
        layout: Tge.includes(t.layout) ? t.layout : "minimal",
        bg: n(t.bg, "#f7f7f5"),
        paper: n(t.paper, "#ffffff"),
        ink: n(t.ink, "#141414"),
        ink2: n(t.ink2, "#5c5c5a"),
        accent: n(t.accent, "#141414"),
        font: $_[t.font] ? t.font : "sans",
        titleFont: $_[t.titleFont] ? t.titleFont : "sans",
        decor: Cge.includes(t.decor) ? t.decor : "none",
        radius: Math.max(0, Math.min(20, Number(t.radius) || 0)),
        tilt: Math.max(-3, Math.min(3, Number(t.tilt) || 0)),
        grain: Math.max(0, Math.min(1, Number(t.grain) || 0)),
        photoFilter: ["none", "film", "grayscale", "warm", "cool", "fade"].includes(t.photoFilter) ? t.photoFilter : "none"
    }
}
export {
    GC as li, kO as lj, LJe as lk, WU as ll, MHe as lm, PHe as ln, e0 as lo, qC as lp, zU as lq, YU as lr, jO as ls, Qhe as lt, N2t as lu, JC as lv, HU as lw, FHe as lx, _2t as ly, j2t as lA, wf as lD, Xo as lE, KHe as lF, Khe as lG, qU as lH, ZHe as lI, VC as lJ, Xv as lK, O2t as lL, D2t as lM, R2t as lN, YHe as lO, E2t as lP, t$ as lQ, Hg as lR, $_ as lS, ACt as lT, C2t as lU, mCt as lV, sX as lW, Age as lX, I2t as mS, QHe as mT, Cl as mV, M2t as mW, Jhe as mX, S2t as mY, A2t as mZ, rw as ne, fCt as q5, gCt as q6, yCt as q7, vCt as q8, wCt as q9, bCt as qa, TCt as qb, _Ct as qc, CCt as qd, iH as qe, I2 as ek
}
function qHe(e,{day:t,fromTime:n,itemId:o=null}){const a=Xo(n)??0;return rw(e,t).filter(i=>i.status!=="cancelled"&&i.id!==o&&(Xo(i.time)??0)>a).sort((i,r)=>(Xo(i.time)??0)-(Xo(r.time)??0))[0]||null}
const WJe=[{k:"rain",title:"天气变化",line:"The weather turns (rain or wind coming) and may affect what is planned next.",when:e=>(e==null?void 0:e.kind)!=="stay"},{k:"queue",title:"排队",line:"There is a long queue or a crowd at this place.",when:e=>(e==null?void 0:e.kind)==="sight"||(e==null?void 0:e.kind)==="meal"},{k:"closed",title:"临时闭馆",line:"Part of this place is unexpectedly closed today.",when:e=>(e==null?void 0:e.kind)==="sight"||(e==null?void 0:e.kind)==="shop"},{k:"delay",title:"交通延误",line:"The journey is delayed.",when:e=>(e==null?void 0:e.kind)==="transit"||(e==null?void 0:e.kind)==="ret"},{k:"soldout",title:"售罄",line:"The thing you came for here has sold out or is not available today.",when:e=>(e==null?void 0:e.kind)==="meal"||(e==null?void 0:e.kind)==="shop"}];
const HJe=["plan","photo","book","buy"];
function UJe(e){const t={...Age,...e||{}};return t.imageStyle==="custom"?String(t.imageStyleText||"").trim().slice(0,200):(sX.find(([n])=>n===t.imageStyle)||sX[1])[2]}
function pCt(e,t){const n=UJe(t);return[String(e||"").trim(),n?`画面风格（附加）：${n}。`:""].filter(Boolean).join(`
`)}
function SCt(e){let t=String(e||"");const n={plan:[],photo:[],book:[],buy:[],time:null},o=t.match(/<time>\s*([0-2]?\d\s*[:：]\s*[0-5]\d)\s*<\/time>/i);o&&(n.time=uy(o[1]),t=t.replace(o[0],""));for(const a of HJe)t=t.replace(new RegExp(`<${a}>([\\s\\S]*?)<\\/${a}>`,"gi"),(i,r)=>{const l=iH(r);return l&&n[a].push(l),""}),t=t.replace(new RegExp(`<\\/?${a}\\b[^>]*>`,"gi"),"");return t=t.replace(/<\/?time>/gi,"").replace(/\n{3,}/g,`

`).trim(),{text:t,...n}}
function NCt(e,{item:t,day:n,rand:o=Math.random,p:a=.12}={}){if((e.events||[]).some(l=>l.day===n))return null;const i=WJe.filter(l=>l.when(t));if(!i.length||o()>=a)return null;const r=i[Math.floor(o()*i.length)];return{id:`ev${Date.now().toString(36)}`,k:r.k,title:r.title,line:r.line,day:n,itemId:(t==null?void 0:t.id)||null,at:Date.now()}}
function T2t(e,{day:t,fromTime:n,toTime:o,itemId:a=null}){var d;const i=Xo(o);if(i==null)return o;const r=Xo(n)??0,l=rw(e,t).filter(u=>u.status!=="cancelled"&&u.id!==a&&(Xo(u.time)??0)>r).sort((u,h)=>(Xo(u.time)??0)-(Xo(h.time)??0))[0];if(!l||(((d=e.scenes)==null?void 0:d[`${t}:${l.id}`])||[]).length)return o;const c=Xo(l.time)??0;return i>c?wf(c):o}
function GJe(e,t,{day:n}={}){var i;const o=String(t.op||"").toLowerCase();if(!["cancel","delay","replace","add","extend","end_day","extend_trip","restore"].includes(o))return null;let a=t.target?String(t.target):"";if(a&&!Jhe(e,a)){const r=a.replace(/[「」]/g,""),l=(((i=e.plan)==null?void 0:i.days)||[]).flatMap(c=>c.items).find(c=>c.title===r||c.title.includes(r)||r.includes(c.title));a=(l==null?void 0:l.id)||""}return["cancel","delay","replace","extend"].includes(o)&&!a?null:{op:o,target:a,day:Number(t.day)||n,time:t.time,title:Lr(t.title,30),kind:t.kind,place:Lr(t.place,30),lat:Number(t.lat)||void 0,lng:Number(t.lng)||void 0,minutes:Number(t.minutes)||void 0,note:Lr(t.why,60)}}
function jCt({herName:e="her"}={}){return["=== WHAT YOU CAN DO ON THIS TRIP ===",`This trip belongs to both of you. You have the same say over it as ${e}: you can change the plan, book places and buy things on your own, and it takes effect at once (she can undo it). Each is a tag on its own line at the very end of the passage; the prose shows you doing it.`,"- Change the plan (ids are in the itinerary below):",'  `<plan>{"op":"cancel|delay|replace|add|extend|end_day|extend_trip","target":"<item id>","day":<n>,"time":"HH:MM","title":"<new item>","kind":"sight|meal|shop|free|stay","place":"<place>","lat":<approx>,"lng":<approx>,"minutes":<n>,"why":"<short>"}</plan>`',"  delay = move an item to time; replace = swap it for title/place; add = new item on day at time; extend = stay longer where you are (minutes), later items shift; end_day = drop the rest of today; extend_trip = one more day, the return moves back. A new place carries approximate real coordinates when you know them: the route and the road book are redrawn from the stops.",'- Never photograph the user, including in a joint photo, in narration or via a tag unless the user explicitly asks you to photograph them. For a photo: `<photo>{"of":"her|you|both|view","desc":"<what is in the frame, concrete>"}</photo>`','- Book a table: `<book>{"name":"<restaurant>","day":<n>,"time":"HH:MM","seat":"<seat>","note":"<note for the restaurant>"}</book>` (it is added to the plan and her wallet)','- Buy something: `<buy>{"item":"<thing>","price":<USD>,"for":"her|you|both","secret":true|false,"card":"<words on the card, if it is a gift>"}</buy>` (secret: she only finds it in the journal after the trip)',"- Boundaries: a tag is the only way these happen. When you do one of these in the prose (including when she asks for one and you go along with it), the tag must be there or it did not happen. Do not write a tag the prose does not show. Spending is real money from the trip budget.","- A pet name or joke keeps its meaning inside a tag too: it still means the person, never a literal thing.","- What the world around you does (a delay, a closure, the weather turning) reaches this passage as SOMETHING HAPPENS NOW when it happens; without it, tickets and bookings run as booked. What the two of you choose to do is yours to change with the tags above."].join(`
`)}
function $Ct(e,{segKey:t,item:n,day:o,gapAfter:a=null,herName:i="her",event:r=null,now:l=Date.now(),opening:c=!1,bridgeTo:d=null}={}){var f,y,g,w,v;Xv(e,l);const u=((f=e.transport)==null?void 0:f.mode)==="drive"?ZHe(e):null,h=["=== THE TRIP ===",e.timeMode==="virtual"?`- ${e.title||"Trip"}: ${((y=e.origin)==null?void 0:y.name)||""} → ${((g=e.dest)==null?void 0:g.name)||""}, ${e.days} days on its own clock. Day ${o} of the trip now.`:`- ${e.title||"Trip"}: ${((w=e.origin)==null?void 0:w.name)||""} → ${((v=e.dest)==null?void 0:v.name)||""}, ${e.days} days from ${e.startDate}. Day ${o} now (${WU(HU(e,o))}).`,n?`- This passage: 「${n.title}」 (${Khe[n.kind]||n.kind}, planned ${n.time}${n.note?`; ${n.note}`:""}).`:`- This passage: free time between stops${a?`, after 「${a.title}」`:""}; nothing is planned for it.`,(n==null?void 0:n.kind)==="transit"||(n==null?void 0:n.kind)==="ret"?"- You are on the way: the journey itself is the scene (the seats, the window, the road, the waiting).":"",(n==null?void 0:n.kind)==="stay"&&/夜晚|回到/.test(n.title+n.note)?"- It is the night at the place you are staying.":"",e.timeMode==="virtual"?"- The trip runs on its own clock; the real time and date do not apply. Time moves with what happens.":"",(()=>{var x;const k=e.timeMode==="virtual"?qHe(e,{day:o,fromTime:((x=e.clock)==null?void 0:x.day)===o?e.clock.time:n==null?void 0:n.time,itemId:n==null?void 0:n.id}):null;return k?`- Next on the plan today: 「${k.title}」 at ${k.time}. This passage ends before it unless you two change the plan here.`:""})(),"","=== ITINERARY (current; ids for <plan>) ===",HO(e),u&&u.legs.length?`
=== ROAD BOOK (driving) ===
${u.days.map(k=>`- Day ${k.day}: ${k.from} → ${k.to}, ${k.km} km, ${QHe(k.min)}, ${k.driver==="me"?"she drives":"you drive"}`).join(`
`)}`:"","","=== BOOKINGS AND THINGS SO FAR ===",j$(e)||"- (none)"],m=(e.log||[]).filter(k=>!k.undone).slice(-4);m.length&&h.push("","=== RECENT CHANGES TO THE PLAN ===",...m.map(k=>`- ${k.by==="char"?"You":k.by==="scene"?"As it actually went":"She"}: ${k.desc}${k.why?` (${k.why})`:""}`));const p=(e.log||[]).filter(k=>k.undone&&k.by==="char"&&l-(k.undoneAt||0)<6*36e5).slice(-2);return p.length&&h.push(...p.map(k=>`- She undid your change: ${k.desc}.`)),r&&h.push("","=== SOMETHING HAPPENS NOW ===",`- ${r.line}`,"- It is part of this passage. How you take it is yours; how she takes it, she will say herself. Keeping to the plan is as open as changing it."),d?h.push("","=== MOVING ON ===",`- This passage is ending. Next on the plan: 「${d.title}」${d.time?` (planned ${d.time})`:""}${d.day&&d.day!==o?`, on day ${d.day}`:""}.`,"- Write only the stretch in between: the time passing and the way there, as you live it, shorter than a usual passage. What she does, says or feels on the way is hers to tell; do not write it. Stop at the threshold of the next one; it has not started yet."):c&&h.push("","=== THIS PASSAGE OPENS ===","- Nothing of it has happened yet. Begin at its threshold (getting there, the first moments, as you live them) rather than in the middle of it, and leave room for her: what she does here is hers to tell."),h.push("","- Output: begin with <time>HH:MM</time> (the time on the trip when this passage ends), then the passage. Your spoken lines stand alone on their own line inside 「」, nothing else on that line; anyone else around (not her) is written as 名字：「…」. Narration is plain paragraphs. Her words, actions and thoughts come only from what she sends: you are a person beside her, not a narrator who knows her mind — you may guess at it in your own head, never write it as what she did, said or felt."),h.filter(k=>k!=="").join(`
`).replace(/\n{3,}/g,`

`)}
export {pCt as picturePrompt, SCt as readScene, NCt as sceneEvent, T2t as sceneTime, GJe as sceneChange, jCt as abilities, $Ct as sceneContext, YJe as prose, qJe as dialogue};
