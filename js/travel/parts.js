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
} from "./model.js?v=6";
import {
    genConsult as ct
} from "./generate.js?v=6";
import {
    nameOf as xe,
    useTravel as Os,
    toastHook as Te,
    useTask as $e,
    ImageView as Le,
    Actions as As,
    upload
} from "./host.js?v=20261226-avatar1";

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

function re({open, onClose, children}) {
    const [mounted, setMounted] = w.useState(open);
    const [active, setActive] = w.useState(false);
    w.useEffect(() => {
        if (!open) {
            setActive(false);
            if (!mounted) return;
            const timeout = setTimeout(() => setMounted(false), 360);
            return () => clearTimeout(timeout);
        }
        if (!mounted) {
            setMounted(true);
            return;
        }
        let frame = requestAnimationFrame(() => {
            frame = requestAnimationFrame(() => setActive(true));
        });
        return () => cancelAnimationFrame(frame);
    }, [open, mounted]);
    if (!mounted) return null;
    return e.jsx(xs, {
        children: e.jsx("div", {
            className: "bottom-sheet-overlay tv-scrim" + (active ? " active" : ""),
            onClick: event => {
                if (event.target === event.currentTarget) onClose();
            },
            children: e.jsxs("div", {
                className: "bottom-sheet tv-sheet",
                role: "dialog",
                children: [e.jsx("div", {className: "grab"}), children]
            })
        })
    });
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
    const {state}=J(), task=$e('picture-'+s+'-'+t+'-'+c), toast=Te();
    const generate=()=>task.run(async signal=>{const img=await picture(ds(d||y||l,cs(state)),signal);x?.({img})}).then(res=>{if(res.error)toast(res.error.message)});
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
            task.busy ? e.jsx("span",{className:"tv-img-busy",children:e.jsx("span",{className:"tv-spin"})}) : f && e.jsx("button", {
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
                    onClick: generate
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
            let repeated = false;
            t(s.id, o => {
                const preparing = !["ongoing", "done"].includes(o.status);
                const text = r.slice(0, 160), why = String(l).slice(0, 40);
                const key = JSON.stringify([why,text]);
                const seen = o.prepResponses || [];
                if (preparing && (seen.includes(key) || o.talk?.some(m => m.act && m.text === text && m.why === why))) {
                    repeated = true;
                    return {};
                }
                return {
                ...(preparing ? {prepResponses: [...seen,key]} : {}),
                talk: [...o.talk || [], {
                    at: Date.now(),
                    text, why,
                    act: !0,
                    ...o.prepStep && !["ongoing", "done"].includes(o.status) ? {
                        step: o.prepStep
                    } : null
                }].slice(-40)
                };
            });
            if (repeated) return;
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
            className: "tv-scene-notice",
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
            placeholder: "原因"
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

import {picturePrompt as ds,readScene as Ze,sceneEvent as Vs,sceneTime as et,sceneChange as st,abilities as Xs,sceneContext as Gs,prose as nt,dialogue as at} from './model.js?v=6';
import {generateScene} from './generate.js?v=6';
import {nameOf as Ne,userName as we,Confirm,picture,takePhoto,Photo as it} from './host.js?v=20261226-avatar1';
function Vt({
    trip: s,
    char: t,
    at: a,
    onClose: l,
    onMove: r
}) {
    var Ke, Ve, Ue, Ye, Ge;
    const {
        state: o,
        putTrip: c,
        update: updateTravel
    } = J();
    const f = Te(),
        v = a.day,
        x = a.itemId ? De(s, a.itemId) : null,
        j = (x == null ? void 0 : x.item) || null,
        i = a.gapAfter ? (Ke = De(s, a.gapAfter)) == null ? void 0 : Ke.item : null,
        m = j ? Hs(v, j.id) : zs(v, a.gapAfter),
        p = ((Ve = s.scenes) == null ? void 0 : Ve[m]) || [],
        [D, h] = w.useState(""),
        [T, g] = w.useState(null),
        [F, N] = w.useState(null),
        [b, I] = w.useState(null),
        P = w.useRef(null);
    w.useEffect(() => {
        const n = P.current;
        n && (n.style.height = "auto", n.style.height = `${Math.min(n.scrollHeight,120)}px`)
    }, [D]);
    const R = $e(`travel-scene-${s.id}`),
        Y = R.busy,
        ne = w.useRef(null),
        Z = xe(t),
        pe = we(o.me) === "我" ? "我" : we(o.me),
        G = j ? j.title : i ? `${i.title}之后 · 自由时间` : "自由时间",
        S = s.timeMode === "virtual" && ((Ue = s.clock) == null ? void 0 : Ue.day) === v && ((Ye = s.clock) != null && Ye.time) ? s.clock.time : ((Ge = p.filter(n => n.time).slice(-1)[0]) == null ? void 0 : Ge.time) || (j == null ? void 0 : j.time) || (i ? Se((oe(i.time) ?? 0) + 60) : "");
    w.useEffect(() => {
        var n;
        (n = ne.current) == null || n.scrollTo({
            top: 1e6,
            behavior: "smooth"
        })
    }, [p.length, !!Y]);
    const X = n => c(s.id, u => {
            var k;
            return {
                scenes: {
                    ...u.scenes || {},
                    [m]: [...((k = u.scenes) == null ? void 0 : k[m]) || [], ...n]
                }
            }
        }),
        q = (n, u, k = {}) => ({
            id: _("e"),
            who: "note",
            kind: n,
            text: u,
            at: Date.now(),
            time: S,
            ...k
        }),
        de = () => {
            const n = D.trim();
            if (!n) return;
            N(null);
            const u = [];
            p.length || u.push(q("enter", `you two are now at 「${G}」`, {
                hidden: !0
            })), u.push({
                id: _("e"),
                who: "me",
                text: n,
                at: Date.now(),
                time: S
            }), X(u), h("")
        },
        K = ({
            regen: n = !1,
            base: u = p,
            bridgeTo: k = null
        } = {}) => {
            const $ = n || k ? "" : D.trim();
            if (R.busy) return;
            N(null);
            const O = Date.now(),
                L = [];
            u.length || L.push(q("enter", `you two are now at 「${G}」`, {
                hidden: !0
            })), $ && L.push({
                id: _("e"),
                who: "me",
                text: $,
                at: O,
                time: S
            });
            const z = n || k ? null : Vs(s, {
                item: j,
                day: v
            });
            z && L.push(q("event", z.title, {
                event: z,
                hidden: !1
            })), L.length && X(L), z && c(s.id, V => ({
                events: [...V.events || [], z]
            })), !n && !k && h("");
            const B = {
                ...s,
                scenes: {
                    ...s.scenes || {},
                    [m]: [...u, ...L]
                },
                events: z ? [...s.events || [], z] : s.events
            };
            R.run(async V => {
                const W = await generateScene(o,t,B,Gs(B,{
                    item:j,day:v,gapAfter:i,herName:pe,event:z,bridgeTo:k,opening:!u.some(C=>C.who==="char")
                }),Xs({herName:pe}),V);
                if(n) Ce(rows=>rows.filter(row=>u.some(old=>old.id===row.id)||!p.some(old=>old.id===row.id)));
                ae(W), k && X([q("goto", `next: 「${k.title}」`, {
                    hidden: !1,
                    to: {
                        day: k.day,
                        itemId: k.itemId,
                        title: k.title,
                        time: k.time
                    }
                })]);
                return true;
            }).then(V => {
                if(V?.error) f(V.error.message,"error")
            })
        },
        ae = n => {
            const u = Ze(n.content);
            s.timeMode === "virtual" && u.time && !u.plan.length && (u.time = et(s, {
                day: v,
                fromTime: S,
                toTime: u.time,
                itemId: (j == null ? void 0 : j.id) || null
            }));
            const k = u.time || S,
                $ = Date.now(),
                O = u.photo.map(A => {
                    const M = ["her", "you", "both", "view"].includes(A.of) ? A.of : "view";
                    return {
                        id: _("ph"),
                        by: "char",
                        of: M,
                        desc: String(A.desc || "").slice(0, 160),
                        at: $,
                        day: v,
                        where: G,
                        ref: null
                    }
                }),
                L = u.plan.map(A => ({
                    o: A,
                    changeId: _("ch")
                })),
                z = u.book.map(A => ({
                    o: A,
                    vid: _("v"),
                    changeId: _("ch")
                })).filter(A => String(A.o.name || "").trim()),
                B = u.buy.map(A => ({
                    o: A,
                    id: _("sv")
                })).filter(A => String(A.o.item || "").trim()),
                V = {
                    main: _("e"),
                    notes: Array.from({
                        length: L.length + O.length + z.length + B.length
                    }, () => _("e"))
                };
            c(s.id, A => {
                var fe, je, ye, ue;
                let M = {
                    ...A
                };
                const se = [{
                    id: V.main,
                    who: "char",
                    text: u.text, translation:n.translationZh,
                    at: $,
                    time: k
                }];
                let he = 0;
                const le = (E, W, H) => ({
                    id: V.notes[he++],
                    who: "note",
                    kind: E,
                    text: W,
                    at: $,
                    time: k,
                    by: "char",
                    ...H
                });
                for (const {
                        o: E,
                        changeId: W
                    }
                    of L) {
                    const H = st(M, E, {
                        day: v
                    });
                    if (!H) {
                        he++;
                        continue
                    }
                    const C = ce(M, {
                        ...H,
                        changeId: W
                    }, "char");
                    C.change ? (M = C.trip, se.push(le("change", `you changed the plan: ${C.change.desc}`, {
                        changeId: W,
                        label: C.change.desc
                    }))) : he++
                }
                for (const E of O) M.photos = [...M.photos || [], E], se.push(le("photo", `you took a photo (${E.of==="her"?"of her":E.of==="you"?"of yourself":E.of==="both"?"of the two of you":"of the view"}): ${E.desc}`, {
                    photoId: E.id
                }));
                for (const {
                        o: E,
                        vid: W,
                        changeId: H
                    }
                    of z) {
                    const C = String(E.name).trim().slice(0, 24),
                        U = Math.max(1, Math.min(M.days, Number(E.day) || v)),
                        Q = String(E.time || "19:00").slice(0, 5);
                    M.vouchers = [...M.vouchers || [], {
                        id: W,
                        kind: "table",
                        title: C,
                        date: te(M, U),
                        time: Q,
                        sub: `${Q} · 2 位${E.seat?` · ${String(E.seat).slice(0,10)}`:""}`,
                        by: "char",
                        note: String(E.note || "").slice(0, 40)
                    }], M = ce(M, {
                        op: "add",
                        day: U,
                        time: Q,
                        title: C,
                        kind: "meal",
                        place: C,
                        changeId: H
                    }, "char").trip, M = {
                        ...M,
                        plan: {
                            days: M.plan.days.map(be => be.day === U ? {
                                ...be,
                                items: be.items.map(ve => ve.title === C && ve.time === Q && !ve.voucherId ? {
                                    ...ve,
                                    voucherId: W
                                } : ve)
                            } : be)
                        }
                    }, se.push(le("book", `you booked a table: ${C}, day ${U} ${Q}`, {
                        voucherId: W,
                        changeId: H,
                        label: `${C} · 第 ${U} 天 ${Q}`
                    }))
                }
                for (const {
                        o: E,
                        id: W
                    }
                    of B) {
                    const H = String(E.item).trim().slice(0, 20),
                        C = {
                            id: W,
                            by: "char",
                            name: H,
                            price: Math.max(0, Math.round(Number(E.price) || 0)),
                            for: E.for === "you" ? "char" : ["her", "both"].includes(E.for) ? E.for : "her",
                            secret: !!E.secret,
                            card: String(E.card || "").slice(0, 120),
                            at: $,
                            day: v,
                            where: G
                        };
                    M.souvenirs = [...M.souvenirs || [], C], se.push(le("buy", `you bought ${H}${C.for==="her"?" for her":""}${C.secret?" (she does not know yet)":""}`, {
                        souvenirId: W
                    }))
                }
                if (j && M.timeMode === "virtual") {
                    const E = oe(S),
                        W = De(M, j.id),
                        H = oe((fe = W == null ? void 0 : W.item) == null ? void 0 : fe.time),
                        C = (((je = M.scenes) == null ? void 0 : je[m]) || []).some(U => U.who === "char" && oe(U.time) != null && Math.abs(oe(U.time) - (E ?? 0)) >= 60);
                    if (W && W.day === v && E != null && H != null && Math.abs(E - H) >= 60 && !C) {
                        const U = Math.min(E, ...(((ye = M.scenes) == null ? void 0 : ye[m]) || []).map(ge => oe(ge.time)).filter(ge => ge != null)),
                            Q = ce(M, {
                                op: "delay",
                                target: j.id,
                                time: Se(U),
                                why: "实际去的时间"
                            }, "scene");
                        Q.change && (M = Q.trip)
                    }
                }
                return M.timeMode === "virtual" && u.time && (M.clock = {
                    day: v,
                    time: u.time
                }), M.status === "ready" && M.timeMode === "virtual" && (M.status = "ongoing"), M.scenes = {
                    ...M.scenes || {},
                    [m]: [...((ue = M.scenes) == null ? void 0 : ue[m]) || [], ...se]
                }, M
            });
            for (const A of O) me(A, u.text)
        },
        {
            shoot: me
        } = bs({
            state: o,
            trip: s,
            char: t,
            putTrip: c
        }),
        Ie = n => {
            var $;
            const u = (($ = [...p].reverse().find(O => O.who === "char")) == null ? void 0 : $.text) || "";
            return `${n==="him"?`她给${Ne(t)}拍的照片，画面主体是他`:n==="both"?"两个人的合照":n==="self"?"她的自拍":`${G}的风景`}。拍下的是此刻：${u.replace(/[「」]/g,"").replace(/\s+/g," ").slice(-260)||G}`
        },
        Ce = n => c(s.id, u => {
            var k;
            return {
                scenes: {
                    ...u.scenes || {},
                    [m]: n(((k = u.scenes) == null ? void 0 : k[m]) || [])
                }
            }
        }),
        ze = n => n.who === "char" ? u => u.id === n.id || u.who === "note" && u.by === "char" && u.at === n.at : u => u.id === n.id,
        ks = n => {
            const u = ze(n);
            Ce(k => k.filter($ => !u($))), N(null)
        },
        ws = () => {
            const n = b == null ? void 0 : b.text.trim();
            n && Ce(u => u.map(k => k.id === b.id ? {
                ...k,
                text: n,
                translation: "",
                edited: !0
            } : k)), I(null), N(null)
        },
        Me = [...p].reverse().find(n => n.who === "char"),
        Ss = n => {
            const u = ze(n),
                k = p.filter($ => !u($));
            K({
                regen: !0,
                base: k
            })
        },
        Ts = n => {
            n.changeId && c(s.id, u => tt(u, n.changeId)), n.voucherId && c(s.id, u => ({
                vouchers: (u.vouchers || []).filter(k => k.id !== n.voucherId)
            })), c(s.id, u => ({
                scenes: {
                    ...u.scenes,
                    [m]: (u.scenes[m] || []).map(k => k.id === n.id ? {
                        ...k,
                        undone: !0
                    } : k)
                }
            }))
        },
        ie = (n, u, k = {}) => X([q(n, u, {
            by: "me",
            ...k
        })]),
        $s = () => {
            var k, $;
            const n = (k = s.dest) == null ? void 0 : k.name;
            if ((s.stamps || []).some(O => O.name === n)) {
                f(`${n}的印章已经盖过了`);
                return
            }
            const u = {
                name: n,
                en: (($ = s.dest) == null ? void 0 : $.en) || "",
                date: te(s,v),
                at: Date.now()
            };
            c(s.id, O => ({
                stamps: [...O.stamps || [], u]
            })), ie("stamp", `she stamped her passport: ${n}`, {
                stamp: {...u}
            })
        },
        Is = () => {
            const n = Je(s, v).filter(O => O.status !== "cancelled"),
                u = j || i,
                k = u ? n.findIndex(O => O.id === u.id) : -1,
                $ = n[k + 1];
            if ($) return {
                day: v,
                itemId: $.id,
                title: $.title,
                time: $.time
            };
            if (v < s.days) {
                const O = Je(s, v + 1).find(L => L.status !== "cancelled");
                if (O) return {
                    day: v + 1,
                    itemId: O.id,
                    title: O.title,
                    time: O.time
                }
            }
            return null
        },
        Ee = n => {
            r({
                day: n.day,
                itemId: n.itemId
            }), s.timeMode === "virtual" && c(s.id, {
                clock: {
                    day: n.day,
                    time: n.time
                }
            })
        },
        Cs = () => {
            var k;
            if (R.busy) return;
            const n = Is();
            if (!n) {
                f("这已经是最后一个时段");
                return
            }
            const u = [...p].reverse().find($ => $.kind === "goto" && !$.undone);
            if (u && ((k = u.to) == null ? void 0 : k.itemId) === n.itemId && u === p[p.length - 1]) {
                Ee(n);
                return
            }
            if (!p.some($ => $.who === "char" || $.who === "me")) {
                Ee(n);
                return
            }
            K({
                bridgeTo: n
            })
        },
        _e = p.filter(n => !n.hidden);

    const [rewrite,ask]=w.useState(null);
    const [removal,requestRemoval]=w.useState(null);
    const [settings,showSettings]=w.useState(false);
    return e.jsxs('div',{className:'tv-live tr-scene',children:[
        e.jsxs('header',{children:[
            e.jsxs('div',{className:'scene-heading',children:[
                e.jsx('button',{'aria-label':'返回',onClick:l,children:e.jsx(Pe,{size:22})}),
                e.jsx('strong',{children:G}),
                e.jsx('button',{'aria-label':'现场设置',className:'scene-cross',onClick:()=>showSettings(true)})
            ]}),
            e.jsxs('div',{className:'scene-time',children:[e.jsx('span',{children:'Time'}),te(s,v).slice(5).replace('-','.'),' ',S||'—',e.jsx('i',{'aria-hidden':true})]})
        ]}),
        e.jsx(Confirm,{open:!!removal,onClose:()=>requestRemoval(null),title:'删除',message:'确定要删除这段内容吗？',confirm:{label:'确定',onClick:()=>ks(removal)}}),
        e.jsx(WritingSheet,{title:'现场设置',open:settings,onClose:()=>showSettings(false),
            children:e.jsx(SceneSettings,{value:o.travel.sceneWriting?.[t.id],close:()=>showSettings(false),
            save:value=>updateTravel(tv=>({sceneWriting:{...tv.sceneWriting,[t.id]:value}}))})}),
        e.jsx(Confirm,{open:!!rewrite,onClose:()=>ask(null),title:'重写',message:'确定要重写这段内容吗？',confirm:{label:'确定',onClick:()=>Ss(rewrite)}}),
        e.jsxs("div",{
            className: "tv-livebody",
            ref: ne,
            children: [!_e.length && !Y && e.jsxs("div", {
                className: "tv-empty",
                style: {
                    paddingTop: 36
                },
                children: [(j == null ? void 0 : j.note) || (j ? `${Ae[j.kind]} · 计划 ${j.time}` : "没有安排的时间。"), e.jsx("br", {}), "点左侧加号发送，点声波让", Z, "继续。"]
            }), _e.map(n => {
                var $, O, L, z;
                if (n.kind === "goto") return e.jsxs("div", {
                    className: "tv-entry",
                    children: [e.jsxs("div", {
                        className: "tm tn",
                        children: [n.time, " · 下一时段"]
                    }), e.jsxs("button", {
                        className: "tv-goto tv-press",
                        onClick: () => Ee(n.to),
                        children: [e.jsxs("span", {
                            children: [e.jsxs("span", {
                                className: "tv-k",
                                children: ["Next", (($ = n.to) == null ? void 0 : $.day) !== v ? ` · Day ${(O=n.to)==null?void 0:O.day}` : ""]
                            }), e.jsx("b", {
                                children: (L = n.to) == null ? void 0 : L.title
                            })]
                        }), e.jsxs("span", {
                            className: "tn go",
                            children: [((z = n.to) == null ? void 0 : z.time) || "", e.jsx("i", {
                                children: e.jsx(Pe, {
                                    size: 14
                                })
                            })]
                        })]
                    })]
                }, n.id);
                const u = n.who === "char" || n.who === "me";
                if (u && (b == null ? void 0 : b.id) === n.id) return e.jsxs("div", {
                    className: "tv-entry",
                    children: [e.jsxs("div", {
                        className: "tm tn",
                        children: [n.time, n.who === "me" ? " · u" : "", " · 编辑"]
                    }), e.jsx("textarea", {
                        className: "tv-area tv-edit",
                        autoFocus: !0,
                        value: b.text,
                        onChange: B => I({
                            ...b,
                            text: B.target.value
                        })
                    }), e.jsxs("div", {
                        className: "tv-eacts",
                        children: [e.jsx("button", {
                            onClick: () => {
                                I(null), N(null)
                            },
                            children: "取消"
                        }), e.jsx("button", {
                            className: "pri",
                            onClick: ws,
                            children: "保存"
                        })]
                    })]
                }, n.id);
                const k = e.jsx(It, {
                    e: n,
                    trip: s,
                    char: t,
                    name: Z,
                    aiName: Ne(t),
                    onUndo: () => Ts(n),
                    onEvent: B => {
                        c(s.id, V => ({
                            scenes: {
                                ...V.scenes,
                                [m]: V.scenes[m].map(A => A.id === n.id ? {
                                    ...A,
                                    resolved: B ? "keep" : "adjust"
                                } : A)
                            }
                        })), B ? ie("note", "she wants to keep to the plan", {
                            hidden: !0
                        }) : g("edit")
                    }
                });
                return u ? e.jsxs("div", {
                    className: `tv-etap${F===n.id?" on":""}`,
                    onClick: () => !R.busy && N(F === n.id ? null : n.id),
                    children: [k, F === n.id && e.jsxs("div", {
                        className: "tv-eacts",
                        onClick: B => B.stopPropagation(),
                        children: [e.jsx("button", {
                            onClick: () => I({
                                id: n.id,
                                text: n.text
                            }),
                            children: "编辑"
                        }), n.id === (Me == null ? void 0 : Me.id) && e.jsx("button", {
                            onClick: () => ask(n),
                            children: "重写"
                        }), e.jsx("button", {
                            className: "del",
                            onClick: () => requestRemoval(n),
                            children: "删除"
                        })]
                    })]
                }, n.id) : e.jsx(We.Fragment, {
                    children: k
                }, n.id)
            }), R.busy && e.jsxs("div", {
                className: "tv-entry",
                children: [e.jsx("div", {
                    className: "tm",
                    children: Z
                }), e.jsxs("p", {
                    className: "tv-s",
                    children: [e.jsx("span", {
                        className: "tv-spin",
                        style: {
                            display: "inline-block",
                            width: 10,
                            height: 10,
                            marginRight: 6,
                            verticalAlign: -1
                        }
                    }), "正在写"]
                })]
            })]
        }), e.jsxs("div", {
            className: "tv-composer",
            children: [e.jsxs("div", {
                className: "acts",
                children: [e.jsx("button", {
                    className: "pri",
                    onClick: () => g("edit"),
                    children: "修改计划"
                }), e.jsx("button", {
                    onClick: () => g("photo"),
                    children: "拍照"
                }), e.jsx("button", {
                    onClick: $s,
                    children: "盖章"
                }), e.jsx("button", {
                    onClick: () => g("food"),
                    children: "餐厅"
                }), e.jsx("button", {
                    onClick: () => g("shop"),
                    children: "纪念品"
                }), e.jsx("button", {
                    onClick: Cs,
                    children: "下一时段"
                })]
            }), e.jsxs("div", {
                className: "in",
                children: [e.jsx("textarea", {
                    ref: P,
                    rows: 1,
                    value: D,
                    onChange: n => h(n.target.value),
                    enterKeyHint: "send",
                    onKeyDown: n => {
                        n.key === "Enter" && !n.shiftKey && !n.nativeEvent.isComposing && (n.preventDefault(), de())
                    }
                }), e.jsx("button", {
                    className: "tv-post tv-press",
                    disabled: !D.trim(),
                    onClick: de,
                    "aria-label": "发送",
                    children: e.jsx('i',{})
                }),e.jsx('button',{className:'scene-reply',onClick:R.busy?R.stop:()=>K(),'aria-label':R.busy?'停止':'让他回复',children:R.busy?'■':e.jsx('svg',{viewBox:'0 0 20 22',width:20,height:22,children:e.jsx('path',{d:'M2 9v4M6 5v12M10 2v18M14 5v12M18 9v4',stroke:'currentColor',strokeWidth:1.6,strokeLinecap:'round'})})})]
            })]
        }), e.jsx(wt, {
            open: T === "edit",
            trip: s,
            char: t,
            day: v,
            onClose: () => g(null),
            onChanged: n => ie("change", `${n.by==="char"?"after talking it over, the plan changed":"she changed the plan"}: ${n.desc}${n.quote?` (you said: ${n.quote})`:""}`, {
                changeId: n.id,
                label: n.desc,
                by: n.by || "me"
            })
        }), e.jsx(Ot, {
            open: T === "photo",
            name: Z,
            onClose: () => g(null),
            onShoot: (n, u) => {
                const k = u || Ie(n),
                    $ = {
                        id: _("ph"),
                        by: "me",
                        of: n,
                        desc: k,
                        at: Date.now(),
                        day: v,
                        where: G,
                        ref: null
                    };
                c(s.id, O => ({
                    photos: [...O.photos || [], $]
                })), ie("photo", `she took a photo (${n==="him"?"of you":n==="both"?"of the two of you":n==="self"?"of herself":"of the view"})${u?`: ${u}`:""}`, {
                    photoId: $.id
                }), me($, k), g(null)
            }
        }), e.jsx(At, {
            open: T === "food",
            trip: s,
            item: j,
            day: v,
            name: Z,
            onClose: () => g(null),
            onBook: (n, u, k, $) => {
                const O = _("v"),
                    L = _("ch");
                c(s.id, z => {
                    const B = ce(z, {
                        op: "add",
                        day: v,
                        time: u,
                        title: n.name,
                        kind: "meal",
                        place: n.name,
                        changeId: L
                    }, "me").trip;
                    return {
                        ...B,
                        vouchers: [...B.vouchers || [], {
                            id: O,
                            kind: "table",
                            title: n.name,
                            date: te(B, v),
                            time: u,
                            sub: `${u} · 2 位${k?` · ${k}`:""}`,
                            by: "me",
                            note: $
                        }]
                    }
                }), ie("book", `she booked a table: ${n.name}, ${u}${k?`, ${k}`:""}`, {
                    voucherId: O,
                    changeId: L,
                    label: `${n.name} · ${u}`
                }), g(null)
            }
        }), e.jsx(Ft, {
            open: T === "shop",
            trip: s,
            item: j,
            name: Z,
            onClose: () => g(null),
            onBuy: (n, u, k) => {
                const $ = {
                    id: _("sv"),
                    by: "me",
                    name: n.name,
                    price: n.price,
                    for: u,
                    card: k,
                    at: Date.now(),
                    day: v,
                    where: G,
                    secret: !1
                };
                c(s.id, O => ({
                    souvenirs: [...O.souvenirs || [], $]
                })), ie("buy", `she bought ${n.name}${u==="char"?" for you":u==="both"?" (a pair, for both of you)":" for herself"}${k?`, with a card: ${k}`:""}`, {
                    souvenirId: $.id
                }), g(null)
            }
        })]
    })
}

function fs({
    text: s,
    charName: t = ""
}) {
    return w.useMemo(() => nt(s, {
        charName: t
    }), [s, t]).map((l, r) => l.kind === "p" ? e.jsx("p", {
        children: l.text
    }, r) : l.kind === "his" ? e.jsx("div", {
        className: "his",
        children: l.text
    }, r) : l.kind === "mine" ? e.jsx("div", {
        className: "mine",
        children: l.text
    }, r) : l.kind === "thought" ? e.jsx("p", {
        className: "thought",
        children: l.text
    }, r) : e.jsxs("div", {
        className: "other",
        children: [l.who && e.jsx("small", {
            children: l.who
        }), l.text]
    }, r))
}

function It({
    e: s,
    trip: t,
    char: a,
    name: l,
    aiName: r,
    onUndo: o,
    onEvent: c
}) {
    var y, f, v, x, j;
    if (s.who === "char") return e.jsxs("div", {
        className: "tv-entry",
        children: [e.jsx("div", {
            className: "tm tn",
            children: s.time
        }), e.jsx(fs, {
            text: s.text,
            charName: r
        }),s.translation && e.jsx("p",{className:"tv-s",children:s.translation})]
    });
    if (s.who === "me") {
        const i = at(s.text);
        return e.jsxs("div", {
            className: "tv-entry tr-user-entry",
            children: [e.jsxs("div", {
                className: "tm tn",
                children: [s.time, " · u"]
            }), i.map((m, p) => m.kind === "act" ? e.jsx("p", {
                children: m.text
            }, p) : e.jsx("div", {
                className: "mine",
                children: m.text
            }, p))]
        })
    }
    const d = s.by === "char" ? l : "你";
    if (s.kind === "event") return e.jsxs("div", {
        className: "tv-entry",
        children: [e.jsxs("div", {
            className: "tm tn",
            children: [s.time, " · ", s.text]
        }), e.jsxs("div", {
            className: "tv-evt",
            children: [e.jsx("b", {
                children: (y = s.event) == null ? void 0 : y.title
            }), e.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 3
                },
                children: Ct[(f = s.event) == null ? void 0 : f.k] || "计划可能受到影响"
            }), e.jsxs("div", {
                className: "acts",
                children: [e.jsx("button", {
                    disabled: !!s.resolved,
                    onClick: () => c(!0),
                    children: "照原计划"
                }), e.jsx("button", {
                    className: "pri",
                    disabled: !!s.resolved,
                    onClick: () => c(!1),
                    children: "调整计划"
                })]
            })]
        })]
    });
    if (s.kind === "change") return e.jsxs("div", {
        className: "tv-entry",
        children: [e.jsxs("div", {
            className: "tm tn",
            children: [s.time, " · 行程已调整"]
        }), e.jsxs("div", {
            className: "tv-evt",
            children: [e.jsxs("div", {
                className: "tv-row",
                children: [e.jsxs("b", {
                    children: [d, "调整了计划"]
                }), e.jsx("span", {
                    className: "tv-k",
                    children: "Plan"
                })]
            }), e.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 3
                },
                children: s.label
            }), s.by === "char" && e.jsx("div", {
                className: "acts",
                children: e.jsx("button", {
                    disabled: s.undone,
                    onClick: o,
                    children: s.undone ? "已撤销" : "撤销"
                })
            })]
        })]
    });
    if (s.kind === "photo") {
        const i = (t.photos || []).find(m => m.id === s.photoId);
        return e.jsxs("div", {
            className: "tv-entry",
            children: [e.jsx("div", {
                className: "tm tn",
                children: s.time
            }), e.jsxs("div", {
                className: "tv-pol-wrap",
                children: [e.jsxs("b", {
                    children: [d, (i == null ? void 0 : i.of) === "her" && s.by === "char" ? "拍下了你" : "拍了一张照片"]
                }), i ? e.jsx(Ns, {
                    p: i,
                    trip: t,
                    char: a,
                    variant: "polaroid",
                    className: "tv-pol"
                }) : e.jsx(gt, {})]
            })]
        })
    }
    if (s.kind === "book") return e.jsxs("div", {
        className: "tv-entry",
        children: [e.jsx("div", {
            className: "tm tn",
            children: s.time
        }), e.jsxs("div", {
            className: "tv-inl",
            children: [e.jsxs("div", {
                style: {
                    flex: 1
                },
                children: [e.jsxs("div", {
                    className: "tv-row",
                    children: [e.jsxs("b", {
                        children: [d, "预订了餐厅"]
                    }), e.jsx("span", {
                        className: "tv-k",
                        children: "Table"
                    })]
                }), e.jsx("div", {
                    className: "tv-s",
                    style: {
                        marginTop: 2
                    },
                    children: s.label
                })]
            }), s.by === "char" && e.jsx("button", {
                className: "tv-s",
                disabled: s.undone,
                onClick: o,
                children: s.undone ? "已撤销" : "撤销"
            })]
        })]
    });
    if (s.kind === "buy") {
        const i = (t.souvenirs || []).find(p => p.id === s.souvenirId),
            m = (i == null ? void 0 : i.secret) && s.by === "char" && t.status !== "done";
        return e.jsxs("div", {
            className: "tv-entry",
            children: [e.jsx("div", {
                className: "tm tn",
                children: s.time
            }), e.jsx("div", {
                className: "tv-inl",
                children: e.jsxs("div", {
                    style: {
                        flex: 1
                    },
                    children: [e.jsxs("div", {
                        className: "tv-row",
                        children: [e.jsx("b", {
                            children: m ? `${l}买了一样东西` : `${d}买了${(i==null?void 0:i.name)||""}`
                        }), e.jsx("span", {
                            className: "tv-k",
                            children: "Souvenir"
                        })]
                    }), e.jsx("div", {
                        className: "tv-s",
                        style: {
                            marginTop: 2
                        },
                        children: m ? "返程后在手账中揭晓" : [(i == null ? void 0 : i.for) === "her" ? "送给你" : (i == null ? void 0 : i.for) === "char" ? `送给${l}` : (i == null ? void 0 : i.for) === "both" ? "一对" : "", i != null && i.price ? `$${i.price}` : ""].filter(Boolean).join(" · ")
                    })]
                })
            })]
        })
    }
    return s.kind === "stamp" ? e.jsxs("div", {
        className: "tv-entry",
        children: [e.jsxs("div", {
            className: "tm tn",
            children: [s.time, " · 盖章"]
        }), e.jsx("div", {
            style: {
                marginTop: 8
            },
            children: e.jsx(Nt, {
                en: (v = s.stamp) == null ? void 0 : v.en,
                name: (x = s.stamp) == null ? void 0 : x.name,
                date: (j = s.stamp) == null ? void 0 : j.date,
                size: 56
            })
        })]
    }) : null
}
const Ct = {
    rain: "接下来的安排可能受影响",
    queue: "可能需要等待一段时间",
    closed: "部分区域今天不开放",
    delay: "到达时间可能推迟",
    soldout: "想要的可能买不到了"
};

function Ot({
    open: s,
    name: t,
    onClose: a,
    onShoot: l
}) {
    const [r, o] = w.useState("him"), [c, d] = w.useState("");
    return w.useEffect(() => {
        s && d("")
    }, [s]), e.jsxs(re, {
        open: s,
        onClose: a,
        children: [e.jsx("h3", {
            children: "拍照"
        }), e.jsx("div", {
            className: "tv-grid3",
            style: {
                marginTop: 12,
                gridTemplateColumns: "repeat(4, 1fr)"
            },
            children: [
                ["him", `拍${t.slice(0,4)}`],
                ["both", "合照"],
                ["self", "自拍"],
                ["view", "风景"]
            ].map(([y, f]) => e.jsx("button", {
                className: r === y ? "on" : "",
                onClick: () => o(y),
                children: f
            }, y))
        }), e.jsx("textarea", {
            className: "tv-area",
            style: {
                marginTop: 10,
                minHeight: 64
            },
            value: c,
            onChange: y => d(y.target.value),
            placeholder: "画面描述"
        }), e.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 12
            },
            onClick: () => l(r, c.trim().slice(0, 160)),
            children: "拍下"
        })]
    })
}

function js(s, t) {
    const a = s.nearby || [],
        l = String((t == null ? void 0 : t.place) || (t == null ? void 0 : t.title) || ""),
        r = a.find(o => l && (o.near.includes(l) || l.includes(o.near)));
    return r ? [r, ...a.filter(o => o !== r)] : a
}

function ys(s) {
    const {
        putTrip: t
    } = J();
    return (a, l) => t(s.id, r => ({
        nearby: (r.nearby || []).map(o => ({
            ...o,
            food: o.food.map(c => c.id === a ? {
                ...c,
                ...l
            } : c),
            shops: o.shops.map(c => ({
                ...c,
                items: c.items.map(d => d.id === a ? {
                    ...d,
                    ...l
                } : d)
            }))
        }))
    }))
}

function At({
    open: s,
    trip: t,
    item: a,
    day: l,
    name: r,
    onClose: o,
    onBook: c
}) {
    const d = ys(t),
        f = js(t, a).flatMap(N => N.food.map(b => ({
            ...b,
            near: N.near
        }))),
        [v, x] = w.useState(null),
        [j, i] = w.useState("19:00"),
        [m, p] = w.useState(""),
        [D, h] = w.useState(""),
        [T, g] = w.useState("");
    w.useEffect(() => {
        var N;
        s && (x(((N = f[0]) == null ? void 0 : N.id) || null), g(""))
    }, [s]);
    const F = f.find(N => N.id === v) || (T.trim() ? {
        name: T.trim()
    } : null);
    return e.jsxs(re, {
        open: s,
        onClose: o,
        children: [e.jsxs("div", {
            className: "tv-row",
            children: [e.jsx("h3", {
                children: "餐厅预订"
            }), e.jsxs("span", {
                className: "tv-s",
                children: ["第 ", l, " 天 · 附近 ", f.length, " 家"]
            })]
        }), e.jsx("div", {
            style: {
                marginTop: 12
            },
            children: f.slice(0, 6).map((N, b) => e.jsxs("div", {
                role: "button",
                className: `tv-opt tv-press${v===N.id?" on":""}`,
                style: {
                    display: "flex",
                    gap: 12,
                    alignItems: v === N.id ? "flex-start" : "center"
                },
                onClick: () => {
                    x(N.id), g("")
                },
                children: [e.jsx(ps, {
                    cat: "food",
                    k: t.id,
                    base: b,
                    img: N.img,
                    shift: N.shift,
                    editable: v === N.id,
                    desc: `${N.name}，${N.type||""}，餐厅与菜品`,
                    style: {
                        width: v === N.id ? 78 : 50,
                        height: v === N.id ? 92 : 50,
                        borderRadius: 10,
                        flex: "none",
                        transition: "width .2s, height .2s"
                    },
                    onChange: I => d(N.id, I)
                }), e.jsxs("span", {
                    style: {
                        display: "block",
                        flex: 1,
                        minWidth: 0
                    },
                    children: [e.jsxs("span", {
                        className: "tv-row",
                        children: [e.jsx("b", {
                            style: {
                                fontSize: 13.5
                            },
                            children: N.name
                        }), e.jsx("span", {
                            className: "tv-s",
                            children: String(N.price ?? '').replace(/[\u00a5\uffe5]/g, '$')
                        })]
                    }), e.jsx("span", {
                        className: "tv-s",
                        style: {
                            display: "block",
                            marginTop: 2
                        },
                        children: [N.type, N.near].filter(Boolean).join(" · ")
                    }), v === N.id && N.quote && e.jsxs("span", {
                        className: "tv-quote",
                        style: {
                            display: "block"
                        },
                        children: ["「", N.quote, "」"]
                    })]
                })]
            }, N.id))
        }), e.jsx("input", {
            className: "tv-input",
            style: {
                marginTop: 8
            },
            value: T,
            onChange: N => {
                g(N.target.value), x(null)
            },
            placeholder: "或自行填写餐厅名称"
        }), e.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "10px 14px",
                boxShadow: "0 0 0 .5px var(--tv-line)"
            },
            children: [e.jsx("div", {
                className: "tv-k",
                children: "Time"
            }), e.jsx("div", {
                style: {
                    display: "flex",
                    gap: 6,
                    marginTop: 8,
                    flexWrap: "wrap"
                },
                children: ["12:00", "18:00", "18:30", "19:00", "19:30", "20:00"].map(N => e.jsx("button", {
                    className: `tv-chip${j===N?" on":""}`,
                    onClick: () => i(N),
                    children: N
                }, N))
            }), e.jsx("div", {
                className: "tv-line",
                style: {
                    margin: "10px 0 2px"
                }
            }), e.jsxs("div", {
                className: "tv-field",
                children: [e.jsx("span", {
                    children: "人数"
                }), e.jsx("span", {
                    className: "tn",
                    children: "2 位"
                })]
            }), e.jsxs("div", {
                className: "tv-field",
                children: [e.jsx("span", {
                    children: "座位"
                }), e.jsx("input", {
                    value: m,
                    onChange: N => p(N.target.value),
                    placeholder: "可选"
                })]
            }), e.jsxs("div", {
                className: "tv-field",
                children: [e.jsx("span", {
                    children: "备注"
                }), e.jsx("input", {
                    value: D,
                    onChange: N => h(N.target.value),
                    placeholder: "可选"
                })]
            })]
        }), e.jsxs("button", {
            className: "tv-btn",
            style: {
                marginTop: 12
            },
            disabled: !F,
            onClick: () => c(F, j, m.trim().slice(0, 10), D.trim().slice(0, 40)),
            children: ["预约 · ", j]
        })]
    })
}

function Ft({
    open: s,
    trip: t,
    item: a,
    name: l,
    onClose: r,
    onBuy: o
}) {
    const c = ys(t),
        d = js(t, a),
        y = d.flatMap(g => g.shops)[0] || null,
        f = d.flatMap(g => g.shops.flatMap(F => F.items.map(N => ({
            ...N,
            shop: F.name
        })))),
        [v, x] = w.useState(null),
        [j, i] = w.useState("char"),
        [m, p] = w.useState(""),
        [D, h] = w.useState("");
    w.useEffect(() => {
        var g;
        s && (x(((g = f[0]) == null ? void 0 : g.id) || null), p(""), h(""))
    }, [s]);
    const T = f.find(g => g.id === v) || (D.trim() ? {
        name: D.trim(),
        price: 0
    } : null);
    return e.jsxs(re, {
        open: s,
        onClose: r,
        children: [e.jsxs("div", {
            className: "tv-row",
            children: [e.jsx("h3", {
                children: "纪念品"
            }), e.jsx("span", {
                className: "tv-s",
                children: (y == null ? void 0 : y.name) || "附近的小店"
            })]
        }), e.jsx("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
                marginTop: 12
            },
            children: f.slice(0, 6).map((g, F) => e.jsxs("div", {
                role: "button",
                className: `tv-opt tv-press${v===g.id?" on":""}`,
                style: {
                    margin: 0,
                    padding: 8
                },
                onClick: () => {
                    x(g.id), h("")
                },
                children: [e.jsx(ps, {
                    cat: "gift",
                    k: t.id,
                    base: F,
                    label: g.name,
                    img: g.img,
                    shift: g.shift,
                    editable: v === g.id,
                    desc: `${g.name}，${g.note||""}，纪念品静物`,
                    style: {
                        aspectRatio: "1",
                        borderRadius: 9
                    },
                    onChange: N => c(g.id, N)
                }), e.jsx("span", {
                    style: {
                        display: "block",
                        fontSize: 12,
                        fontWeight: 600,
                        marginTop: 7
                    },
                    children: g.name
                }), e.jsxs("span", {
                    className: "tv-row",
                    children: [e.jsxs("span", {
                        className: "tv-s tn",
                        children: ["$", g.price]
                    }), e.jsx("span", {
                        className: "tv-s",
                        children: g.note
                    })]
                })]
            }, g.id))
        }), e.jsx("input", {
            className: "tv-input",
            style: {
                marginTop: 8
            },
            value: D,
            onChange: g => {
                h(g.target.value), x(null)
            },
            placeholder: "或自行填写物品"
        }), e.jsx("div", {
            className: "tv-seg2",
            style: {
                marginTop: 10
            },
            children: [
                ["char", `送给${l.slice(0,4)}`],
                ["self", "自己"],
                ["both", "一对"]
            ].map(([g, F]) => e.jsx("button", {
                className: j === g ? "on" : "",
                onClick: () => i(g),
                children: F
            }, g))
        }), j !== "self" && e.jsx("input", {
            className: "tv-input",
            style: {
                marginTop: 8
            },
            value: m,
            onChange: g => p(g.target.value),
            placeholder: "附卡"
        }), e.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 12
            },
            disabled: !T,
            onClick: () => o(T, j, m.trim().slice(0, 80)),
            children: "购买"
        })]
    })
}
const gs = (s, t) => `travel:${s.id}:${t.id}`;
function bs({
    state: s,
    trip: t,
    char: a,
    putTrip: l
}) {
    const r = (d, y) => l(t.id, f => ({
            photos: (f.photos || []).map(v => v.id === d ? {
                ...v,
                ...y
            } : v)
        })),
        o = (d, y = "") => {
            return takePhoto(gs(t,d),ds(d.desc,cs(s)),a,d,ref=>r(d.id,{ref}))
        };
    return {
        shoot: o,
        editDesc: (d, y) => {
            const f = {
                ...d,
                desc: y
            };
            r(d.id, {
                desc: y
            }), o(f)
        }
    }
}

function Ns({
    p: s,
    trip: t,
    char: a,
    className: l = "",
    imgClassName: r = "",
    variant: o = "",
    caption: c = ""
}) {
    const {
        state: d,
        putTrip: y
    } = J(), f = bs({
        state: d,
        trip: t,
        char: a,
        putTrip: y
    }), v = true;
    return e.jsx(it, {
        src: s.ref,
        desc: s.desc,
        genKey: gs(t, s),
        className: l,
        imgClassName: r,
        label: "照片",
        variant: o,
        caption: c,
        onRegen: v ? () => f.shoot(s) : void 0,
        onDescChange: x => v ? f.editDesc(s, x) : y(t.id, j => ({
            photos: (j.photos || []).map(i => i.id === s.id ? {
                ...i,
                desc: x
            } : i)
        }))
    })
}

function Ut({
    trip: s,
    char: t,
    onClose: a
}) {
    const l = xe(t),
        r = s.photos || [];
    return e.jsxs("div", {
        className: "tv-live",
        children: [e.jsxs("div", {
            className: "tv-livebar",
            children: [e.jsx("button", {
                className: "tv-press",
                onClick: a,
                "aria-label": "返回",
                style: {
                    display: "flex"
                },
                children: e.jsx(Pe, {
                    size: 18
                })
            }), e.jsxs("div", {
                style: {
                    flex: 1
                },
                children: [e.jsx("div", {
                    className: "ttl",
                    children: "本次相册"
                }), e.jsxs("div", {
                    className: "tv-s tn",
                    children: [r.length, " 张"]
                })]
            })]
        }), e.jsxs("div", {
            className: "tv-livebody",
            children: [!r.length && e.jsxs("div", {
                className: "tv-empty",
                children: ["在旅途现场选择「拍照」，照片会存在这里。", l, "拍的照片也会存在这里。"]
            }), e.jsx("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 4
                },
                children: r.map(o => e.jsxs("div", {
                    className: "tv-album-cell",
                    children: [e.jsx(Ns, {
                        p: o,
                        trip: s,
                        char: t
                    }), e.jsxs("small", {
                        children: [o.by === "char" ? l : "你", " · D", o.day]
                    })]
                }, o.id))
            })]
        })]
    })
}

export {Vt as Scene,Ut as Album};

import {ShopSheet as WritingSheet} from './host.js?v=20261226-avatar1';
function SceneSettings({value={},close,save}) {
    const h = w.createElement;
    const [draft,setDraft] = w.useState(value);
    const change = (k,v) => setDraft(old=>({...old,[k]:v}));
    const options = (key,labels) => h('div',{className:'tv-seg2'},...labels.map((label,i)=>
        h('button',{type:'button',key:label,className:(draft[key]||0)===i?'on':'',
            'aria-pressed':(draft[key]||0)===i,onClick:()=>change(key,i)},label)));
    return h('form',{className:'scene-settings',onSubmit:event=>{
            event.preventDefault();
            if(draft.customStyle && !draft.style?.trim())return window.showToast?.('请填写文风');
            save(draft);
            close();
        }},
        h('h4',null,'文风'),options('customStyle',['沿用线下设置','自定义']),
        draft.customStyle ? h('textarea',{'aria-label':'自定义文风',required:true,rows:4,className:'tv-area',
            value:draft.style||'',onChange:event=>change('style',event.target.value)}) : null,
        h('h4',null,'字数'),h('div',{className:'scene-length'},
            options('customLength',['沿用线下','自定义字数']),
            h('input',{type:'number',min:1,step:1,inputMode:'numeric','aria-label':'字数',required:!!draft.customLength,
                disabled:!draft.customLength,value:draft.length||'',onChange:event=>change('length',event.target.value)})),
        h('h4',null,'视角'),options('perspective',['沿用线下','第一人称','第二人称','第三人称']),
        h('button',{className:'tv-btn',type:'submit'},'Done'));
}
