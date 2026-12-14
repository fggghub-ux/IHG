import {
    r as w,
    j as e,
    R as We,
    a as Ms
} from "./react.js";
import {
    lw as te,
    lA as Oe,
    lV as cs,
    lW as Qe,
    ll as rs,
    mS as Fs,
    mT as Ps,
    lK as Bs,
    lO as Ws,
    lG as Ae,
    mV as _,
    mW as Ls,
    lD as Se,
    lF as ce,
    mX as De,
    mY as Hs,
    mZ as zs,
    lE as oe,
    ek as Zs,
    lP as tt,
    ne as Je
} from "./model.js";
import {
    genConsult as ct
} from "./generate.js";
import {
    nameOf as xe,
    useTravel as Os,
    toastHook as Te,
    useTask as $e,
    ImageView as Le,
    Actions as As,
    upload
} from "./host.js";

function J() {
    const {
        state: s,
        patch: t
    } = Os(), l = Oe(s), r = w.useCallback(c => t(d => {
        const y = Oe(d);
        return {
            travel: {
                ...y,
                ...c(y)
            }
        }
    }), [t]), o = w.useCallback((c, d) => r(y => ({
        trips: y.trips.map(f => f.id === c ? {
            ...f,
            ...typeof d == "function" ? d(f) : d,
            updatedAt: Date.now()
        } : f)
    })), [r]);
    return {
        state: s,
        tv: l,
        update: r,
        putTrip: o,
        patch: t
    }
}
const ee = s => function({
        size: a = 20
    }) {
        return e.jsx("svg", {
            width: a,
            height: a,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.5",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: s
        })
    },
    ut = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("path", {
            d: "M10.5 13.5 3 11l1.5-1.5 7 1 4.5-4.5c.8-.8 2.2-.8 2.9-.1.7.7.7 2.1-.1 2.9L14.3 13.3l1 7-1.5 1.5-2.5-7.5"
        }), e.jsx("path", {
            d: "M6 17.5 3.5 20.5"
        })]
    })),
    vt = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("circle", {
            cx: "6",
            cy: "5.5",
            r: "2"
        }), e.jsx("circle", {
            cx: "18",
            cy: "18.5",
            r: "2"
        }), e.jsx("path", {
            d: "M8 5.5h7.5a3.5 3.5 0 0 1 0 7h-7a3.5 3.5 0 0 0 0 7H16"
        })]
    })),
    xt = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("rect", {
            x: "3.5",
            y: "3.5",
            width: "17",
            height: "17",
            rx: "5"
        }), e.jsx("path", {
            d: "M12 8.5v7M8.5 12h7"
        })]
    })),
    pt = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("path", {
            d: "M5 4.5h11.5a2 2 0 0 1 2 2v13H7a2 2 0 0 1-2-2z"
        }), e.jsx("path", {
            d: "M5 17.5a2 2 0 0 1 2-2h11.5"
        }), e.jsx("path", {
            d: "M9 8.5h5.5"
        })]
    })),
    ft = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("rect", {
            x: "5",
            y: "3.5",
            width: "14",
            height: "17",
            rx: "2.5"
        }), e.jsx("circle", {
            cx: "12",
            cy: "11",
            r: "3"
        }), e.jsx("path", {
            d: "M9.5 16.5h5"
        })]
    })),
    Pe = ee(e.jsx("path", {
        d: "M14.5 5.5 8 12l6.5 6.5"
    })),
    jt = ee(e.jsxs(e.Fragment, {
        children: [e.jsx("circle", {
            cx: "6",
            cy: "12",
            r: ".6",
            fill: "currentColor"
        }), e.jsx("circle", {
            cx: "12",
            cy: "12",
            r: ".6",
            fill: "currentColor"
        }), e.jsx("circle", {
            cx: "18",
            cy: "12",
            r: ".6",
            fill: "currentColor"
        })]
    })),
    yt = ee(e.jsx("path", {
        d: "M12 18.5v-13M6.5 11 12 5.5 17.5 11"
    }));

function Wt({
    tab: s,
    onTab: t
}) {
    const a = [
        ["home", "旅行", ut],
        ["plan", "行程", vt],
        ["new", "发起", xt],
        ["journal", "手账", pt],
        ["passport", "护照", ft]
    ];
    return e.jsx("nav", {
        className: "tv-tab",
        children: a.map(([l, r, o]) => e.jsxs("button", {
            className: s === l ? "on" : "",
            onClick: () => t(l),
            children: [e.jsx(o, {}), r]
        }, l))
    })
}

function gt({
    src: s,
    className: t = "",
    style: a
}) {
    return e.jsx("span", {
        className: `tv-ph ${t}`,
        style: {
            display: "block",
            ...a
        },
        children: s ? e.jsx(Le, {
            src: s,
            alt: ""
        }) : null
    })
}

function bt({
    char: s,
    me: t,
    label: a
}) {
    const l = (s == null ? void 0 : s.avatar) || (t == null ? void 0 : t.avatar),
        r = a || (s ? (xe(s) || "·").slice(0, 1) : "我");
    return e.jsx("span", {
        className: "tv-av",
        children: l ? e.jsx(Le, {
            src: l,
            alt: ""
        }) : r
    })
}

function Nt({
    en: s,
    name: t,
    date: a,
    empty: l = !1,
    size: r = 62
}) {
    const o = l ? e.jsxs("span", {
        className: "tv-stamp empty",
        children: [e.jsx("span", {
            children: "NEXT"
        }), e.jsx("b", {
            children: "?"
        })]
    }) : e.jsxs("span", {
        className: "tv-stamp",
        children: [e.jsx("span", {
            children: (s || t || "").slice(0, 9)
        }), e.jsx("b", {
            className: "tn",
            children: rs(a)
        }), s && t ? e.jsx("small", {
            children: t.slice(0, 4)
        }) : null]
    });
    return r === 62 ? o : e.jsx("span", {
        style: {
            width: r,
            height: r,
            flex: "none",
            display: "inline-block"
        },
        children: e.jsx("span", {
            style: {
                display: "inline-block",
                transform: `scale(${r/62})`,
                transformOrigin: "0 0"
            },
            children: o
        })
    })
}

function Lt({
    rb: s,
    doneLegs: t = 0
}) {
    const a = Fs(s);
    if (!a) return e.jsx("div", {
        className: "tv-empty",
        style: {
            padding: "28px 0"
        },
        children: "行程站点缺少位置信息，暂时无法绘制路线。"
    });
    const l = [],
        r = (o, c, d) => {
            const y = Math.max(1, [...d].length) * 8,
                f = 9,
                v = [{
                    x: o[0],
                    y: o[1] + 15,
                    a: "middle"
                }, {
                    x: o[0],
                    y: o[1] - 9,
                    a: "middle"
                }, {
                    x: o[0] + 8,
                    y: o[1] + 3,
                    a: "start"
                }, {
                    x: o[0] - 8,
                    y: o[1] + 3,
                    a: "end"
                }];
            for (const x of v) {
                const j = x.a === "middle" ? x.x - y / 2 : x.a === "start" ? x.x : x.x - y,
                    i = [j, x.y - f + 1, j + y, x.y + 1];
                if (i[0] < 0 || i[2] > a.W || i[1] < 0 || i[3] > a.H) continue;
                const m = a.pos.some((h, T) => T !== c && h[0] > i[0] - 5 && h[0] < i[2] + 5 && h[1] > i[1] - 5 && h[1] < i[3] + 5),
                    p = l.some(h => !(i[2] < h[0] || i[0] > h[2] || i[3] < h[1] || i[1] > h[3])),
                    D = a.segs.some(h => h.pts.some(T => T[0] > i[0] - 1.5 && T[0] < i[2] + 1.5 && T[1] > i[1] - 1.5 && T[1] < i[3] + 1.5));
                if (!m && !p && !D) return l.push(i), x
            }
            for (const x of v) {
                const j = x.a === "middle" ? x.x - y / 2 : x.a === "start" ? x.x : x.x - y,
                    i = [j, x.y - f + 1, j + y, x.y + 1];
                if (!(i[0] < 0 || i[2] > a.W || i[1] < 0 || i[3] > a.H) && !a.pos.some((m, p) => p !== c && m[0] > i[0] - 5 && m[0] < i[2] + 5 && m[1] > i[1] - 5 && m[1] < i[3] + 5) && !l.some(m => !(i[2] < m[0] || i[0] > m[2] || i[3] < m[1] || i[1] > m[3]))) return l.push(i), x
            }
            return null
        };
    return e.jsxs("svg", {
        viewBox: `0 0 ${a.W} ${a.H}`,
        width: "100%",
        fill: "none",
        style: {
            display: "block",
            height: "auto"
        },
        children: [a.segs.map((o, c) => {
            if (c < t) return e.jsx("path", {
                d: o.d,
                stroke: "#141414",
                strokeWidth: "1.6",
                strokeLinecap: "round",
                fill: "none"
            }, c);
            const d = Math.max(1, Math.round(o.len / 7.5));
            return e.jsx("path", {
                d: o.d,
                pathLength: d * 7.5,
                stroke: "#141414",
                strokeWidth: "1.6",
                fill: "none",
                strokeDasharray: "4 3.5",
                strokeDashoffset: "-1.75"
            }, c)
        }), a.segs.map((o, c) => o.rest ? e.jsxs("g", {
            children: [e.jsx("circle", {
                cx: o.rest[0],
                cy: o.rest[1],
                r: "4.2",
                fill: "#fff"
            }), e.jsx("circle", {
                cx: o.rest[0],
                cy: o.rest[1],
                r: "3.2",
                fill: "#bdbdb9"
            })]
        }, `r${c}`) : null), a.pos.map((o, c) => {
            if (s.stations[c].end && Math.hypot(o[0] - a.pos[0][0], o[1] - a.pos[0][1]) < 1) return null;
            const f = c === 0 || c <= t;
            return e.jsx("circle", {
                cx: o[0],
                cy: o[1],
                r: "4.5",
                fill: f ? "#141414" : "#fff",
                stroke: "#141414",
                strokeWidth: "1.6"
            }, `s${c}`)
        }), a.pos.map((o, c) => {
            const d = s.stations[c];
            if (d.end && Math.hypot(o[0] - a.pos[0][0], o[1] - a.pos[0][1]) < 1) return null;
            const y = String(d.name).slice(0, 6),
                f = r(o, c, y);
            return f ? e.jsx("text", {
                x: f.x,
                y: f.y,
                fontSize: "8",
                fill: "#5c5c5a",
                textAnchor: f.a,
                children: y
            }, `t${c}`) : null
        })]
    })
}

function Ht({
    rb: s,
    charName: t,
    meName: a
}) {
    return e.jsx(e.Fragment, {
        children: s.days.map(l => e.jsxs(We.Fragment, {
            children: [e.jsxs("div", {
                className: "tv-leg",
                children: [e.jsx("i", {
                    className: "dot"
                }), e.jsxs("div", {
                    children: [e.jsxs("b", {
                        children: ["Day ", l.day, " · ", l.from, " → ", l.to]
                    }), e.jsxs("div", {
                        className: "tv-s",
                        children: [l.driver === "me" ? a : t, "驾驶", l.legs > 1 ? ` · ${l.legs} 段` : ""]
                    })]
                }), e.jsxs("span", {
                    className: "tv-s tn",
                    children: [l.km, " km · ", Ps(l.min)]
                })]
            }), s.legs.filter(r => r.day === l.day && r.rest).map(r => e.jsxs("div", {
                className: "tv-leg",
                children: [e.jsx("i", {
                    className: "dot rest"
                }), e.jsxs("div", {
                    children: ["休息站", e.jsxs("div", {
                        className: "tv-s",
                        children: [r.from, " — ", r.to, " 中途"]
                    })]
                }), e.jsxs("span", {
                    className: "tv-s tn",
                    children: ["+", r.rest.min, " min"]
                })]
            }, `r${r.i}`))]
        }, l.day))
    })
}

function zt({
    v: s,
    onClick: t
}) {
    const a = s.kind === "flight" || s.kind === "train" || s.kind === "drive",
        l = {
            flight: "Flight",
            train: "Train",
            drive: "Road book",
            stay: "Stay",
            table: "Table",
            ticket: "Ticket",
            gift: "Souvenir"
        } [s.kind] || "Ticket";
    return e.jsxs("button", {
        className: `tv-voucher tv-press${a?" dark":""}`,
        onClick: t,
        style: {
            display: "block",
            width: "100%",
            textAlign: "left"
        },
        children: [e.jsxs("div", {
            className: "vh",
            children: [e.jsxs("div", {
                style: {
                    minWidth: 0
                },
                children: [e.jsx("div", {
                    className: "tv-k",
                    children: s.ret ? "Return" : l
                }), e.jsx("b", {
                    className: "tn",
                    children: s.title
                })]
            }), e.jsx("span", {
                className: "tv-s tn",
                style: {
                    flex: "none",
                    opacity: a ? .7 : 1
                },
                children: rs(s.date)
            })]
        }), e.jsxs("div", {
            className: "vb",
            children: [e.jsx("span", {
                className: "tn",
                children: s.sub
            }), e.jsx("span", {
                children: s.right || (s.by === "char" ? "他预订" : "")
            })]
        })]
    })
}

function xs({
    children: s
}) {
    const [t, a] = w.useState(null), l = w.useCallback(r => {
        r && a(r.closest(".tv"))
    }, []);
    return t ? Ms.createPortal(s, t) : e.jsx("span", {
        ref: l,
        hidden: !0
    })
}

function re({
    open: s,
    onClose: t,
    children: a
}) {
    return s ? e.jsxs(xs, {
        children: [e.jsx("div", {
            className: "tv-scrim",
            onClick: t
        }), e.jsxs("div", {
            className: "tv-sheet",
            role: "dialog",
            children: [e.jsx("div", {
                className: "grab"
            }), a]
        })]
    }) : null
}

function ke({
    on: s,
    onChange: t
}) {
    return e.jsx("button", {
        className: `tv-sw${s?" on":""}`,
        onClick: () => t(!s),
        "aria-pressed": s
    })
}

function ps({
    cat: s = "dest",
    k: t,
    look: a = "",
    place: l = "",
    img: r = null,
    shift: o = 0,
    base: c = 0,
    desc: d = "",
    label: y = "",
    editable: f = !1,
    auto: v = !1,
    onChange: x,
    className: j = "",
    style: i
}) {

    const [D, h] = w.useState(false);
    return e.jsxs("span", {
        className: "tv-ph tv-img " + j,
        style: {
            display: "block",
            ...i
        },
        children: [
            r && e.jsx(Le, {
                src: r,
                alt: ""
            }),
            f && e.jsx("button", {
                className: "tv-img-btn",
                onClick: P => {
                    P.stopPropagation(), h(true)
                },
                "aria-label": "更换图片",
                children: e.jsxs("svg", {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.8",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: [e.jsx("path", {
                        d: "M20 11a8 8 0 0 0-14.3-4.9L4 8"
                    }), e.jsx("path", {
                        d: "M4 4v4h4"
                    }), e.jsx("path", {
                        d: "M4 13a8 8 0 0 0 14.3 4.9L20 16"
                    }), e.jsx("path", {
                        d: "M20 20v-4h-4"
                    })]
                })
            }), f && e.jsx(As, {

                open: D,
                onClose: () => h(false),
                title: "IMAGE",
                actions: [{
                    label: "生成图片",
                    onClick: () => window.showToast("尚未接入旅行生图")
                }, {
                    label: "上传图片",
                    onClick: () => upload(img => x?.({
                        img
                    }))
                }]
            })
        ]
    })
}

function _t(s) {
    const {
        putTrip: t
    } = J();
    return w.useCallback((a, l = "") => {
        const r = String(a || "").trim();
        if (!(!r || !(s != null && s.id))) {
            t(s.id, o => ({
                talk: [...o.talk || [], {
                    at: Date.now(),
                    text: r.slice(0, 160),
                    why: String(l).slice(0, 40),
                    act: !0,
                    ...o.prepStep && !["ongoing", "done"].includes(o.status) ? {
                        step: o.prepStep
                    } : null
                }].slice(-40)
            }));
            try {
                window.dispatchEvent(new CustomEvent("travel:say", {
                    detail: {
                        tripId: s.id,
                        text: r
                    }
                }))
            } catch {}
        }
    }, [s == null ? void 0 : s.id, t])
}

function Kt({
    trip: s,
    char: t
}) {
    const [a, l] = w.useState(null);
    return w.useEffect(() => {
        let r = 0;
        const o = c => {
            var d;
            ((d = c.detail) == null ? void 0 : d.tripId) === s.id && (l({
                text: c.detail.text,
                at: Date.now()
            }), clearTimeout(r), r = setTimeout(() => l(null), Math.min(9e3, 3200 + String(c.detail.text).length * 90)))
        };
        return window.addEventListener("travel:say", o), () => {
            window.removeEventListener("travel:say", o), clearTimeout(r)
        }
    }, [s.id]), a ? e.jsx(xs, {
        children: e.jsxs("button", {
            className: "tv-say",
            onClick: () => l(null),
            children: [e.jsx(bt, {
                char: t
            }), e.jsxs("span", {
                children: [e.jsx("span", {
                    className: "tv-k",
                    children: xe(t)
                }), e.jsx("span", {
                    className: "tv-say-t",
                    children: a.text
                })]
            })]
        }, a.at)
    }) : null
}
const kt = [
    ["delay", "推迟"],
    ["replace", "替换"],
    ["cancel", "取消"],
    ["add", "新增一项"],
    ["extend", "延长停留"],
    ["end_day", "提前结束今天"]
];

function wt({
    open: s,
    trip: t,
    char: a,
    day: l,
    onClose: r,
    onChanged: o
}) {
    const {
        state: c,
        putTrip: d
    } = J(), y = Te(), f = xe(a), v = Bs(t), x = l === v.day && !v.before ? v.min : 0, j = Ws(t, l).filter(S => S.state !== "done").map(S => S.item), [i, m] = w.useState(null), [p, D] = w.useState("delay"), [h, T] = w.useState(""), [g, F] = w.useState(""), [N, b] = w.useState(60), [I, P] = w.useState(!1), [R, Y] = w.useState(""), ne = $e(`travel-consult-${t.id}`);
    w.useEffect(() => {
        var S;
        s && (m(((S = j[0]) == null ? void 0 : S.id) || null), T(""), F(""), Y(""))
    }, [s]);
    const pe = I || (!(p !== "add" && p !== "end_day") || i) && (p !== "replace" && p !== "add" ? !0 : h.trim()),
        G = () => {
            if (I) {
                r(), ne.run(async K => {
                    const ae = await ct(c, a, t, {
                            day: l,
                            fromMin: x,
                            reason: R
                        }, K),
                        me = _("ch");
                    return d(t.id, Ie => Ls(Ie, l, x, ae, {
                        changeId: me
                    })), o == null || o({
                        id: me,
                        by: "char",
                        desc: `按商量的结果调整了第 ${l} 天剩下的安排`,
                        quote: ae == null ? void 0 : ae.quote
                    }), !0
                }, {
                    label: "商量行程",
                    done: () => ({
                        title: `旅行 · ${f}给出了调整方案`,
                        text: "点这里查看",
                        app: "travel",
                        target: {
                            tripId: t.id
                        }
                    })
                }).then(K => {
                    K != null && K.error && y(K.error.message || String(K.error), "error")
                });
                return
            }
            const S = j.find(K => K.id === i),
                X = {
                    op: p,
                    target: i,
                    day: l,
                    note: R.trim(),
                    ...p === "delay" ? g ? {
                        time: g
                    } : {
                        minutes: N
                    } : null,
                    ...p === "extend" ? {
                        minutes: N
                    } : null,
                    ...p === "replace" || p === "add" ? {
                        title: h.trim(),
                        place: h.trim(),
                        time: g || (p === "add" ? Se(Math.max(x + 30, 600)) : S == null ? void 0 : S.time),
                        kind: (S == null ? void 0 : S.kind) || "sight"
                    } : null,
                    ...p === "end_day" ? {
                        time: Se(x)
                    } : null
                },
                q = _("ch"),
                de = ce(t, {
                    ...X,
                    changeId: q
                }, "me").change;
            if (!de) {
                r();
                return
            }
            d(t.id, K => ce(K, {
                ...X,
                changeId: q
            }, "me").trip), o == null || o(de), r()
        };
    return e.jsxs(re, {
        open: s,
        onClose: r,
        children: [e.jsxs("div", {
            className: "tv-row",
            children: [e.jsx("h3", {
                children: "修改计划"
            }), e.jsxs("span", {
                className: "tv-s",
                children: ["第 ", l, " 天剩余 ", j.length, " 项"]
            })]
        }), e.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "2px 12px",
                boxShadow: "0 0 0 .5px var(--tv-line)"
            },
            children: [j.map(S => e.jsxs("button", {
                className: `tv-seg${i===S.id&&!I?" sel":""}`,
                onClick: () => m(S.id),
                children: [e.jsx("span", {
                    className: "tm tn",
                    children: S.time
                }), e.jsxs("div", {
                    children: [e.jsx("div", {
                        className: "ti",
                        children: S.title
                    }), e.jsxs("div", {
                        className: "ty",
                        children: [Ae[S.kind], S.voucherId ? " · 已预约" : ""]
                    })]
                }), e.jsx("span", {
                    className: `tv-radio${i===S.id&&!I?" on":""}`
                })]
            }, S.id)), !j.length && e.jsx("div", {
                className: "tv-s",
                style: {
                    padding: "12px 0"
                },
                children: "今天没有剩余的安排。"
            })]
        }), !I && e.jsxs(e.Fragment, {
            children: [e.jsx("div", {
                className: "tv-grid3",
                style: {
                    marginTop: 10
                },
                children: kt.map(([S, X]) => e.jsx("button", {
                    className: p === S ? "on" : "",
                    onClick: () => D(S),
                    children: X
                }, S))
            }), (p === "replace" || p === "add") && e.jsx("input", {
                className: "tv-input",
                style: {
                    marginTop: 10
                },
                value: h,
                onChange: S => T(S.target.value),
                placeholder: p === "add" ? "新增的地点或安排" : "替换为"
            }), (p === "delay" || p === "add" || p === "replace") && e.jsxs("div", {
                className: "tv-row",
                style: {
                    marginTop: 10
                },
                children: [e.jsx("span", {
                    className: "tv-s",
                    children: "时间"
                }), e.jsx("input", {
                    type: "time",
                    className: "tv-input",
                    style: {
                        width: 130
                    },
                    value: g,
                    onChange: S => F(S.target.value)
                })]
            }), (p === "extend" || p === "delay" && !g) && e.jsx("div", {
                className: "tv-seg2",
                style: {
                    marginTop: 10
                },
                children: [30, 60, 120].map(S => e.jsxs("button", {
                    className: N === S ? "on" : "",
                    onClick: () => b(S),
                    children: [S, " 分钟"]
                }, S))
            })]
        }), e.jsx("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "11px 14px",
                boxShadow: "0 0 0 .5px var(--tv-line)"
            },
            children: e.jsxs("div", {
                className: "tv-row",
                children: [e.jsxs("div", {
                    children: [e.jsxs("div", {
                        style: {
                            fontSize: 13,
                            fontWeight: 600
                        },
                        children: ["与", f, "商量"]
                    }), e.jsx("div", {
                        className: "tv-s",
                        style: {
                            marginTop: 2
                        },
                        children: "由他给出调整方案，直接生效，可撤销"
                    })]
                }), e.jsx(ke, {
                    on: I,
                    onChange: P
                })]
            })
        }), e.jsx("input", {
            className: "tv-input",
            style: {
                marginTop: 10
            },
            value: R,
            onChange: S => Y(S.target.value),
            placeholder: "原因（可选）"
        }), e.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 12
            },
            disabled: !pe || ne.busy,
            onClick: G,
            children: ne.busy ? e.jsxs(e.Fragment, {
                children: [e.jsx("span", {
                    className: "tv-spin"
                }), f, "正在考虑"]
            }) : I ? "发给他" : "确认修改"
        })]
    })
}

export {
    bt as A, jt as I, wt as P, Lt as R, Kt as S, ps as T, zt as V, _t as a, re as c, Ht as d, xs as e, Pe as f, ke as g, Nt as h, gt as j, Wt as k, J as u
}
