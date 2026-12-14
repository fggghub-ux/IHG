import {
    r as w,
    j as s,
    R as ds
} from "./react.js";
import {
    li as ts,
    lj as bs,
    lk as Ts,
    ll as E,
    lm as Ls,
    ln as ve,
    lo as as,
    lp as js,
    lq as Ds,
    lr as ms,
    ls as ns,
    lt as je,
    lu as cs,
    lv as ls,
    lw as rs,
    lx as Ms,
    ly as es,
    lA as ye,
    lD as te,
    lE as ks,
    lF as ke,
    lG as ae,
    lH as ws,
    lI as Es,
    lJ as we,
    lK as Bs,
    lL as Te,
    lM as ne,
    lN as Se,
    lO as Ce,
    lP as $e,
    lQ as De,
    lR as Me,
    lS as K,
    lT as Ie,
    lU as Ae,
    lV as Xs,
    lW as Pe,
    lX as We
} from "./model.js";
import {
    u as Y,
    A as V,
    T as us,
    a as Re,
    I as ze,
    S as Ee,
    c as fs,
    R as qe,
    d as _e,
    V as Qe,
    e as Ye,
    P as Ue,
    f as Ws,
    g as ie,
    h as gs,
    j as Ge,
    k as Je
} from "./parts.js";
import {
    genSuggest as Xe,
    genPrepTalk as Ze,
    genPlan as Ke,
    genAdjust as ce,
    genJournal as st,
    genTemplate as et
} from "./generate.js";
import {
    toastHook as hs,
    useTask as is,
    nameOf as X,
    userName as os,
    Confirm as Js,
    Actions as ge,
    Rename as pe,
    useDismiss as ue,
    Picker as Rt,
    ShopSheet,
    Books,
    DiarySwitch,
    Pending,
    Back
} from "./host.js";

function at({
    char: e,
    onDone: t,
    onCancel: a
}) {
    const {
        state: h,
        update: d
    } = Y(), r = hs(), [o, i] = w.useState(0), [l, v] = w.useState(() => {
        var m;
        return ((m = h.travel) == null ? void 0 : m.lastOrigin) || ""
    }), [j, g] = w.useState(null), [p, x] = w.useState(""), [f, S] = w.useState(() => {
        var m, k;
        return ((k = (m = h.travel) == null ? void 0 : m.suggest) == null ? void 0 : k[e.id]) || []
    }), [y, D] = w.useState(4), [C, $] = w.useState(() => ts(bs(), 7)), [P, R] = w.useState("normal"), [N, A] = w.useState("real"), [F, W] = w.useState(""), z = is(`travel-suggest-${e.id}`), u = X(e), M = () => z.run(async m => {
        const k = await Xe(h, e, {
            days: y,
            month: `${Number(C.split("-")[1])}月`
        }, m);
        return d(I => ({
            suggest: {
                ...I.suggest || {},
                [e.id]: k
            }
        })), S(k), k
    }).then(m => {
        m != null && m.error && r(m.error.message || String(m.error), "error")
    }), b = j || (p.trim() ? {
        name: p.trim(),
        en: ""
    } : null), T = [!0, !!b, !!C && y > 0, !0][o], c = m => {
        if (m) return r("旅行邀请尚未接入 iMessage");
        const k = {
            ...ve({
                charId: e.id,
                dest: {
                    ...b,
                    look: b.look || Ts(b.name, (b.tags || []).join(" "))
                },
                origin: l.trim(),
                startDate: N === "real" ? C : bs(),
                days: y,
                pace: P,
                timeMode: N
            }),
            status: m ? "invited" : "planning"
        };
        if (j?.quote) k.destQuote = j.quote;
        if (j?.img) k.cover = {
            img: j.img
        };
        d(I => ({
            trips: [k, ...I.trips],
            lastOrigin: l.trim()
        })), t(k.id, false)
    };
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-scroll",
            style: {
                paddingBottom: "calc(var(--sab, 0px) + 170px)"
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsxs("span", {
                    className: "tv-k",
                    children: ["Step ", o + 1, " / 4"]
                }), s.jsx("button", {
                    className: "tv-s",
                    onClick: o === 0 ? a : () => i(o - 1),
                    children: o === 0 ? "取消" : "上一步"
                })]
            }), s.jsx("div", {
                className: "tv-steps",
                children: [0, 1, 2, 3].map(m => s.jsx("i", {
                    className: m <= o ? "on" : ""
                }, m))
            }), o === 0 && s.jsxs(s.Fragment, {
                children: [s.jsx("div", {
                    className: "tv-h",
                    style: {
                        marginTop: 16
                    },
                    children: "同行者"
                }), s.jsx("div", {
                    className: "tv-s",
                    children: "本次旅行的同行者与出发地。"
                }), s.jsxs("div", {
                    className: "tv-card",
                    style: {
                        marginTop: 16,
                        padding: "4px 16px"
                    },
                    children: [s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "同行者"
                        }), s.jsxs("span", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 8
                            },
                            children: [s.jsx(V, {
                                char: e
                            }), u]
                        })]
                    }), s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "出发地"
                        }), s.jsx("input", {
                            value: l,
                            onChange: m => v(m.target.value),
                            placeholder: "城市名称"
                        })]
                    })]
                }), s.jsx("div", {
                    className: "tv-s",
                    style: {
                        marginTop: 10,
                        lineHeight: 1.7
                    },
                    children: "出发地用于安排往返交通与自驾路线；留空时由他依据你们所在的城市确定。"
                })]
            }), o === 1 && s.jsxs(s.Fragment, {
                children: [s.jsxs("div", {
                    className: "tv-row",
                    style: {
                        marginTop: 16
                    },
                    children: [s.jsx("div", {
                        className: "tv-h",
                        children: "目的地"
                    }), s.jsx("button", {
                        className: "tv-chip",
                        onClick: z.busy ? z.stop : M,
                        children: z.busy ? s.jsxs(s.Fragment, {
                            children: [s.jsx("span", {
                                className: "tv-spin",
                                style: {
                                    width: 10,
                                    height: 10,
                                    marginRight: 6
                                }
                            }), "停止"]
                        }) : f.length ? "重新推荐" : `请${u}推荐`
                    })]
                }), s.jsxs("div", {
                    className: "tv-s",
                    children: [u, "依据人设与世界书推荐，也可以自行填写。"]
                }), f.map((m, k) => s.jsxs("button", {
                    className: `tv-opt tv-press${(j==null?void 0:j.name)===m.name?" on":""}`,
                    style: {
                        marginTop: 12,
                        display: "flex",
                        gap: 12
                    },
                    onClick: () => {
                        g(m), x(""), m.days && D(m.days)
                    },
                    children: [s.jsx(us, {
                        cat: "dest",
                        k: `sug${k}`,
                        place: `${m.name} ${m.en||""}`,
                        look: m.look || Ts(m.name, m.tags.join(" ")),
                        img: m.img,
                        desc: `${m.name}的风景${m.tags.length?`，${m.tags.join("、")}`:""}`,
                        onChange: I => {
                            const B = f.map((H, O) => O === k ? {
                                ...H,
                                ...I
                            } : H);
                            S(B), d(H => ({
                                suggest: {
                                    ...H.suggest || {},
                                    [e.id]: B
                                }
                            }))
                        },
                        style: {
                            width: 70,
                            height: 84,
                            borderRadius: 12,
                            flex: "none"
                        }
                    }), s.jsxs("span", {
                        style: {
                            flex: 1,
                            minWidth: 0
                        },
                        children: [s.jsxs("span", {
                            className: "tv-row",
                            children: [s.jsx("b", {
                                style: {
                                    fontSize: 15
                                },
                                children: m.name
                            }), (j == null ? void 0 : j.name) === m.name && s.jsx("span", {
                                className: "tv-chip",
                                style: {
                                    height: 19
                                },
                                children: "已选"
                            })]
                        }), s.jsxs("span", {
                            className: "tv-s",
                            style: {
                                display: "block",
                                marginTop: 2
                            },
                            children: [m.days, " 天", m.tags.length ? ` · ${m.tags.join(" · ")}` : ""]
                        }), m.quote && s.jsxs("span", {
                            className: "tv-quote",
                            style: {
                                display: "block"
                            },
                            children: ["「", m.quote, "」"]
                        })]
                    })]
                }, m.name)), s.jsx("div", {
                    className: "tv-card",
                    style: {
                        marginTop: 12,
                        padding: "4px 16px"
                    },
                    children: s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "自行填写"
                        }), s.jsx("input", {
                            value: p,
                            onChange: m => {
                                x(m.target.value), g(null)
                            },
                            placeholder: "城市或地区"
                        })]
                    })
                })]
            }), o === 2 && s.jsxs(s.Fragment, {
                children: [s.jsx("div", {
                    className: "tv-h",
                    style: {
                        marginTop: 16
                    },
                    children: "日期与天数"
                }), s.jsx("div", {
                    className: "tv-s",
                    children: "现实时间按真实日期出发；虚拟时间可立即出发，旅途按自己的时钟进行。"
                }), s.jsxs("div", {
                    className: "tv-mode",
                    children: [s.jsx("button", {
                        className: N === "real" ? "on" : "",
                        onClick: () => A("real"),
                        children: "现实时间"
                    }), s.jsx("button", {
                        className: N === "virtual" ? "on" : "",
                        onClick: () => A("virtual"),
                        children: "虚拟时间"
                    })]
                }), s.jsxs("div", {
                    className: "tv-card",
                    style: {
                        marginTop: 12,
                        padding: "4px 16px"
                    },
                    children: [N === "real" && s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "出发日期"
                        }), s.jsx("input", {
                            type: "date",
                            value: C,
                            min: bs(),
                            onChange: m => $(m.target.value)
                        })]
                    }), s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "天数"
                        }), s.jsxs("span", {
                            style: {
                                display: "flex",
                                alignItems: "center",
                                gap: 14
                            },
                            children: [s.jsx("button", {
                                className: "tv-round",
                                style: {
                                    width: 28,
                                    height: 28
                                },
                                onClick: () => D(Math.max(1, y - 1)),
                                children: "−"
                            }), s.jsxs("b", {
                                className: "tn",
                                style: {
                                    minWidth: 48,
                                    textAlign: "center"
                                },
                                children: [y, " 天"]
                            }), s.jsx("button", {
                                className: "tv-round",
                                style: {
                                    width: 28,
                                    height: 28
                                },
                                onClick: () => D(Math.min(10, y + 1)),
                                children: "＋"
                            })]
                        })]
                    }), N === "real" && s.jsxs("div", {
                        className: "tv-field",
                        children: [s.jsx("span", {
                            children: "日期"
                        }), s.jsxs("span", {
                            className: "tn",
                            children: [E(C), " — ", E(ts(C, y - 1))]
                        })]
                    })]
                }), s.jsx("div", {
                    className: "tv-label",
                    children: s.jsx("b", {
                        children: "节奏"
                    })
                }), s.jsx("div", {
                    className: "tv-seg2",
                    children: Object.entries(Ls).map(([m, k]) => s.jsx("button", {
                        className: P === m ? "on" : "",
                        onClick: () => R(m),
                        children: k
                    }, m))
                })]
            }), o === 3 && s.jsxs(s.Fragment, {
                children: [s.jsx("div", {
                    className: "tv-h",
                    style: {
                        marginTop: 16
                    },
                    children: "发送邀请"
                }), s.jsxs("div", {
                    className: "tv-s",
                    children: ["邀请以卡片形式发送至聊天，", u, "将在聊天中回应。"]
                }), s.jsxs("div", {
                    className: "tv-voucher dark",
                    style: {
                        marginTop: 16
                    },
                    children: [s.jsxs("div", {
                        className: "vh",
                        children: [s.jsxs("div", {
                            children: [s.jsx("div", {
                                className: "tv-k",
                                children: "Invitation"
                            }), s.jsx("b", {
                                children: b == null ? void 0 : b.name
                            })]
                        }), s.jsx("span", {
                            className: "tv-s tn",
                            children: N === "real" ? E(C) : "随时出发"
                        })]
                    }), s.jsxs("div", {
                        className: "vb",
                        children: [s.jsxs("span", {
                            children: [l.trim() ? `${l.trim()} 出发 · ` : "", y, " 天 · ", Ls[P]]
                        }), s.jsxs("span", {
                            children: [u, " · 我"]
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "tv-label",
                    children: [s.jsx("b", {
                        children: "附言"
                    }), s.jsx("span", {
                        className: "tv-k",
                        children: "Optional"
                    })]
                }), s.jsx("textarea", {
                    className: "tv-area",
                    value: F,
                    onChange: m => W(m.target.value),
                    maxLength: 80,
                    placeholder: "写给他的一句话（可选）"
                })]
            })]
        }), s.jsxs("div", {
            className: "tv-foot",
            style: {
                bottom: "calc(var(--sab, 0px) + 86px)"
            },
            children: [o < 3 && s.jsx("button", {
                className: "tv-btn",
                disabled: !T,
                onClick: () => i(o + 1),
                children: ["下一步 · 目的地", "下一步 · 日期与天数", "下一步 · 发送邀请"][o]
            }), o === 3 && s.jsxs(s.Fragment, {
                children: [s.jsx("button", {
                    className: "tv-btn ghost",
                    style: {
                        flex: 1
                    },
                    onClick: () => c(!1),
                    children: "直接规划"
                }), s.jsx("button", {
                    className: "tv-btn",
                    style: {
                        flex: 1.4
                    },
                    onClick: () => c(!0),
                    children: "发送邀请"
                })]
            })]
        })]
    })
}
const Zs = "M 30 132 C 110 18, 250 18, 330 132",
    nt = e => 1 - Math.pow(1 - e, 3) * (1 - e * .2),
    lt = e => e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2;

function ys({
    mode: e
}) {
    return e === "train" ? s.jsxs("g", {
        children: [s.jsx("rect", {
            x: "-11",
            y: "-7",
            width: "22",
            height: "14",
            rx: "4",
            fill: "currentColor"
        }), s.jsx("rect", {
            x: "-7",
            y: "-4",
            width: "5",
            height: "4",
            rx: "1",
            fill: "#fff"
        }), s.jsx("rect", {
            x: "2",
            y: "-4",
            width: "5",
            height: "4",
            rx: "1",
            fill: "#fff"
        })]
    }) : e === "drive" ? s.jsxs("g", {
        children: [s.jsx("rect", {
            x: "-11",
            y: "-5",
            width: "22",
            height: "9",
            rx: "3.5",
            fill: "currentColor"
        }), s.jsx("path", {
            d: "M-6 -5 -3 -9h7l3 4",
            fill: "currentColor"
        }), s.jsx("circle", {
            cx: "-6",
            cy: "5",
            r: "2.4",
            fill: "currentColor",
            stroke: "#fff",
            strokeWidth: "1.2"
        }), s.jsx("circle", {
            cx: "6",
            cy: "5",
            r: "2.4",
            fill: "currentColor",
            stroke: "#fff",
            strokeWidth: "1.2"
        })]
    }) : s.jsx("path", {
        d: "M12 0c0-1.3-1-2-2.2-2H3.4L-3.4-11h-3l3.6 9h-5.6l-2.2-3.2h-2.2l1.4 5.2-1.4 5.2h2.2l2.2-3.2h5.6L-6.8 11h3L3.4 2h6.4C11 2 12 1.3 12 0Z",
        fill: "currentColor"
    })
}

function it({
    trip: e,
    onDone: t
}) {
    var D, C, $, P, R;
    const a = w.useRef(null),
        [h, d] = w.useState(0),
        [n, r] = w.useState(!1),
        o = w.useRef(!1),
        i = as(e),
        l = ((D = e.transport) == null ? void 0 : D.mode) || "flight",
        v = (i == null ? void 0 : i.from) || ((C = e.origin) == null ? void 0 : C.name) || "出发地",
        j = (i == null ? void 0 : i.to) || (($ = e.dest) == null ? void 0 : $.name) || "目的地",
        g = () => {
            o.current || (o.current = !0, r(!0), setTimeout(() => t == null ? void 0 : t(), 420))
        };
    w.useEffect(() => {
        let N = !1;
        try {
            N = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        } catch {}
        if (N) {
            d(1);
            const u = setTimeout(g, 900);
            return () => clearTimeout(u)
        }
        const A = 2200,
            F = performance.now() + 450;
        let W = 0;
        const z = u => {
            const M = Math.max(0, Math.min(1, (u - F) / A));
            d(M), M < 1 ? W = requestAnimationFrame(z) : setTimeout(g, 650)
        };
        return W = requestAnimationFrame(z), () => cancelAnimationFrame(W)
    }, []);
    const p = l === "flight" ? lt(h) : nt(h);
    let x = {
            x: 30,
            y: 132,
            a: 0
        },
        f = 0;
    const S = a.current;
    if (S) {
        f = S.getTotalLength();
        const N = S.getPointAtLength(p * f),
            A = S.getPointAtLength(Math.min(f, p * f + 1));
        x = {
            x: N.x,
            y: N.y,
            a: Math.atan2(A.y - N.y, A.x - N.x) * 180 / Math.PI
        }
    }
    const y = h <= 0 ? l === "flight" ? "正在登机" : l === "train" ? "正在检票" : "准备出发" : h < 1 ? l === "flight" ? "已起飞" : "途中" : `已抵达${j}`;
    return s.jsxs("div", {
        className: `tv-depart${n?" out":""}`,
        onClick: g,
        role: "presentation",
        children: [s.jsxs("div", {
            className: "tv-depart-top",
            children: [s.jsxs("span", {
                className: "tv-k",
                children: ["Departure · ", ((P = js) == null ? void 0 : P[l]) || ""]
            }), s.jsx("b", {
                className: "tn",
                children: (i == null ? void 0 : i.code) || e.title || ((R = e.dest) == null ? void 0 : R.name)
            })]
        }), s.jsxs("div", {
            className: "tv-depart-route",
            children: [s.jsxs("div", {
                className: "end",
                children: [s.jsx("span", {
                    className: "code tn",
                    children: (i == null ? void 0 : i.fromCode) || ""
                }), s.jsx("b", {
                    children: v
                }), s.jsx("span", {
                    className: "tm tn",
                    children: (i == null ? void 0 : i.dep) || ""
                })]
            }), s.jsxs("div", {
                className: "end r",
                children: [s.jsx("span", {
                    className: "code tn",
                    children: (i == null ? void 0 : i.toCode) || ""
                }), s.jsx("b", {
                    children: j
                }), s.jsx("span", {
                    className: "tm tn",
                    children: (i == null ? void 0 : i.arr) || ""
                })]
            })]
        }), s.jsxs("svg", {
            className: "tv-depart-arc",
            viewBox: "0 0 360 150",
            "aria-hidden": !0,
            children: [s.jsx("path", {
                ref: a,
                d: Zs,
                fill: "none",
                stroke: "currentColor",
                strokeOpacity: ".22",
                strokeWidth: "1.2",
                strokeDasharray: "2 5",
                strokeLinecap: "round"
            }), f > 0 && s.jsx("path", {
                d: Zs,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.4",
                strokeLinecap: "round",
                strokeDasharray: `${p*f} ${f}`
            }), s.jsx("circle", {
                cx: "30",
                cy: "132",
                r: "3.5",
                fill: "currentColor"
            }), s.jsx("circle", {
                cx: "330",
                cy: "132",
                r: "3.5",
                fill: h >= 1 ? "currentColor" : "#fff",
                stroke: "currentColor",
                strokeWidth: "1.2"
            }), s.jsx("g", {
                transform: `translate(${x.x} ${x.y}) rotate(${x.a})`,
                children: s.jsx(ys, {
                    mode: l
                })
            })]
        }), s.jsx("div", {
            className: "tv-depart-status",
            children: y
        }, y), s.jsx("div", {
            className: "tv-depart-bar",
            children: s.jsx("i", {
                style: {
                    transform: `scaleX(${p})`
                }
            })
        }), s.jsx("div", {
            className: "tv-depart-skip",
            children: "轻点跳过"
        })]
    })
}
const ct = e => {
    const t = new Date(e);
    return `${String(t.getHours()).padStart(2,"0")}:${String(t.getMinutes()).padStart(2,"0")}`
};

function de(e) {
    var a;
    const t = ((a = e.transport) == null ? void 0 : a.mode) === "drive";
    return [{
        k: "go",
        t: "出行",
        en: "Route"
    }, ...t ? [] : [{
        k: "seat",
        t: "选座",
        en: "Seats"
    }], {
        k: "stay",
        t: "住宿",
        en: "Stay"
    }, {
        k: "plan",
        t: "行程",
        en: "Days"
    }, {
        k: "pack",
        t: "行李",
        en: "Packing"
    }, {
        k: "issue",
        t: "出票",
        en: "Tickets"
    }]
}

function Rs(e, t) {
    var h, d;
    const a = ((h = e.transport) == null ? void 0 : h.mode) || "flight";
    if (t === "go") return a === "drive" || !!as(e) && !!Ds(e);
    if (t === "seat") return !!e.window;
    if (t === "stay") return !!ms(e) || !(e.stays || []).length;
    if (t === "plan") return (((d = e.plan) == null ? void 0 : d.days) || []).some(n => n.items.some(r => !r.auto));
    if (t === "pack") {
        const n = e.packing || [];
        return n.length > 0 && n.every(r => r.done)
    }
    return t === "issue" ? ["ready", "ongoing", "done"].includes(e.status) : !1
}
const Fs = "M 28 92 C 100 6, 220 6, 292 92";

function dt({
    trip: e
}) {
    var n, r, o;
    const t = ((n = e.transport) == null ? void 0 : n.mode) || "flight",
        a = as(e),
        h = ((r = e.origin) == null ? void 0 : r.name) || (a == null ? void 0 : a.from) || "出发地",
        d = ((o = e.dest) == null ? void 0 : o.name) || (a == null ? void 0 : a.to) || "目的地";
    return s.jsxs("div", {
        className: "tv-route-hero",
        children: [s.jsxs("div", {
            className: "tv-row",
            children: [s.jsxs("div", {
                children: [s.jsx("div", {
                    className: "tv-k",
                    children: "From"
                }), s.jsx("b", {
                    children: h
                }), (a == null ? void 0 : a.fromCode) && s.jsx("span", {
                    className: "tn",
                    children: a.fromCode
                })]
            }), s.jsxs("div", {
                style: {
                    textAlign: "right"
                },
                children: [s.jsx("div", {
                    className: "tv-k",
                    children: "To"
                }), s.jsx("b", {
                    children: d
                }), (a == null ? void 0 : a.toCode) && s.jsx("span", {
                    className: "tn",
                    children: a.toCode
                })]
            })]
        }), s.jsxs("svg", {
            viewBox: "0 0 320 100",
            "aria-hidden": !0,
            children: [s.jsx("path", {
                d: Fs,
                fill: "none",
                stroke: "currentColor",
                strokeOpacity: ".2",
                strokeWidth: "1.2",
                strokeDasharray: "2 5",
                strokeLinecap: "round"
            }), s.jsx("path", {
                className: "trail",
                d: Fs,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.4",
                strokeLinecap: "round",
                pathLength: "100"
            }), s.jsx("circle", {
                cx: "28",
                cy: "92",
                r: "3.2",
                fill: "currentColor"
            }), s.jsx("circle", {
                cx: "292",
                cy: "92",
                r: "3.2",
                fill: "var(--tv-card)",
                stroke: "currentColor",
                strokeWidth: "1.2"
            }), s.jsxs("g", {
                children: [s.jsx("animateMotion", {
                    dur: "3.4s",
                    begin: "0.3s",
                    fill: "freeze",
                    rotate: "auto",
                    keyPoints: "0;1",
                    keyTimes: "0;1",
                    calcMode: "spline",
                    keySplines: ".55 .05 .3 1",
                    path: Fs
                }), s.jsx("g", {
                    transform: "scale(.9)",
                    children: s.jsx(ys, {
                        mode: t
                    })
                })]
            })]
        }), s.jsxs("div", {
            className: "tv-row tv-s tn",
            style: {
                marginTop: 2
            },
            children: [s.jsxs("span", {
                children: [E(e.startDate), a ? ` · ${a.dep}` : ""]
            }), s.jsx("span", {
                children: a ? [a.code, a.dur].filter(Boolean).join(" · ") : js[t]
            })]
        })]
    }, `${t}${(a==null?void 0:a.id)||""}`)
}

function rt(e) {
    var h;
    const t = ((h = e.transport) == null ? void 0 : h.mode) || "flight",
        a = ns(e).key;
    return t === "train" ? a === "business" ? {
        cols: ["A", null, "C", "F"],
        win: ["A", "F"]
    } : a === "first" ? {
        cols: ["A", "C", null, "D", "F"],
        win: ["A", "F"]
    } : {
        cols: ["A", "B", "C", null, "D", "F"],
        win: ["A", "F"]
    } : a === "first" || a === "business" ? {
        cols: ["A", "C", null, "D", "F"],
        win: ["A", "F"]
    } : {
        cols: ["A", "B", "C", null, "D", "E", "F"],
        win: ["A", "F"]
    }
}

function ot(e, t) {
    const a = ls(e, t).seats,
        h = [...a.matchAll(/(\d{1,2})([A-F])/g)].map(n => ({
            row: Number(n[1]),
            col: n[2]
        })),
        d = (a.match(/(\d+)车/) || [])[1] || "";
    return {
        a: h[0],
        b: h[1],
        car: d
    }
}
const re = e => {
    let t = 7;
    for (const a of String(e)) t = t * 31 + a.charCodeAt(0) >>> 0;
    return t
};

function ht({
    trip: e,
    char: t,
    name: a,
    meName: h,
    say: d
}) {
    const {
        putTrip: n
    } = Y(), r = as(e);
    if (!r) return s.jsx("div", {
        className: "tv-empty",
        style: {
            padding: "24px 0"
        },
        children: "先在上一步选好去程班次。"
    });
    const {
        cols: o,
        win: i
    } = rt(e), {
        a: l,
        b: v,
        car: j
    } = ot(e, r);
    if (!l || !v) return null;
    const g = i.includes(l.col) ? l : i.includes(v.col) ? v : l,
        p = g === l ? v : l,
        x = e.window || "",
        f = C => C === g ? x === "me" ? "me" : x === "char" ? "char" : "" : x === "me" ? "char" : x === "char" ? "me" : "",
        S = [l.row - 2, l.row - 1, l.row, l.row + 1, l.row + 2].filter(C => C > 0),
        y = (C, $) => re(`${r.id}${C}${$}`) % 5 < 2,
        D = C => {
            var $, P, R, N;
            e.window !== C && (n(e.id, {
                window: C
            }), d(C === "me" ? (P = ($ = e.lines) == null ? void 0 : $.window) == null ? void 0 : P.her : (N = (R = e.lines) == null ? void 0 : R.window) == null ? void 0 : N.you, C === "me" ? "我坐靠窗" : `${a}坐靠窗`))
        };
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-seatmap",
            "aria-label": "座位图",
            children: [s.jsxs("div", {
                className: "tv-seatmap-top tv-k tn",
                children: [j ? `${j}车 · ` : "", ns(e).label, " · ", r.code]
            }), s.jsx("div", {
                className: "tv-seatmap-cols",
                children: o.map((C, $) => s.jsx("span", {
                    className: "tn",
                    children: C || ""
                }, $))
            }), S.map(C => s.jsx("div", {
                className: "tv-seatrow",
                children: o.map(($, P) => {
                    if (!$) return s.jsx("span", {
                        className: "aisle tn",
                        children: C
                    }, P);
                    const R = C === l.row && ($ === l.col || $ === v.col),
                        N = R ? $ === l.col ? l : v : null,
                        A = N ? f(N) : "";
                    return s.jsx("button", {
                        type: "button",
                        disabled: !R,
                        className: `seat${R?" mine":y(C,$)?" taken":""}${i.includes($)?" win":""}${A?` who-${A}`:""}`,
                        onClick: R ? () => D(x === "me" ? "char" : "me") : void 0,
                        "aria-label": R ? `${C}${$}${A==="me"?` · ${h}`:A==="char"?` · ${a}`:""}` : void 0,
                        children: R && (A === "char" ? s.jsx(V, {
                            char: t
                        }) : A === "me" ? s.jsx("span", {
                            className: "tv-av",
                            children: "我"
                        }) : s.jsxs("span", {
                            className: "tn",
                            children: [C, $]
                        }))
                    }, P)
                })
            }, C)), s.jsxs("div", {
                className: "tv-seatmap-legend tv-s",
                children: [s.jsxs("span", {
                    children: [s.jsx("i", {
                        className: "l-win"
                    }), "靠窗"]
                }), s.jsxs("span", {
                    children: [s.jsx("i", {
                        className: "l-taken"
                    }), "已售"]
                }), s.jsxs("span", {
                    children: [s.jsx("i", {
                        className: "l-mine"
                    }), "你们两人"]
                })]
            })]
        }), s.jsxs("div", {
            className: "tv-label",
            children: [s.jsx("b", {
                children: "靠窗的位子给谁"
            }), s.jsxs("span", {
                className: "tv-k tn",
                children: [g.row, g.col]
            })]
        }), s.jsx("div", {
            className: "tv-seg2",
            children: [
                ["me", "我"],
                ["char", a]
            ].map(([C, $]) => s.jsx("button", {
                className: x === C ? "on" : "",
                onClick: () => D(C),
                children: $
            }, C))
        }), s.jsxs("div", {
            className: "tv-s",
            style: {
                marginTop: 8,
                lineHeight: 1.7
            },
            children: ["点你们的座位可以互换。", g.row, g.col, " 靠窗，", p.row, p.col, " 挨着它。"]
        })]
    })
}
const Ss = e => {
    const [, t, a] = String(e || "").split("-");
    return t ? `${Number(t)}月${Number(a)}日` : ""
};

function Cs({
    trip: e,
    leg: t,
    ret: a,
    name: h,
    meName: d,
    onClick: n,
    stamp: r,
    delay: o = 0
}) {
    var p;
    const i = ((p = e.transport) == null ? void 0 : p.mode) || "flight",
        l = i === "train",
        v = a ? rs(e, e.days) : e.startDate,
        j = n ? "button" : "div";
    if (!t) return s.jsxs(j, {
        type: n ? "button" : void 0,
        className: "tv-pc tv-pc-empty tv-press",
        style: {
            animationDelay: `${o}ms`
        },
        onClick: n,
        children: [s.jsx("span", {
            className: "tv-k",
            children: a ? "Return" : l ? "Train" : "Flight"
        }), s.jsxs("b", {
            children: [a ? "返程" : "去程", "还没有选班次"]
        }), s.jsx("span", {
            className: "tv-s",
            children: "去「出行」选一班 ›"
        })]
    });
    const g = ls(e, t);
    return s.jsxs(j, {
        type: n ? "button" : void 0,
        className: `tv-pc${n?" tv-press":""}${r!=null&&r.used?" used":""}`,
        style: {
            animationDelay: `${o}ms`
        },
        onClick: n,
        children: [s.jsxs("div", {
            className: "tv-pc-top",
            children: [s.jsx("span", {
                className: "tv-pc-kind",
                children: a ? "返程" : "去程"
            }), s.jsxs("span", {
                className: "tv-k tn",
                children: [t.code, l ? "" : ` · ${ns(e).label}`]
            }), s.jsxs("span", {
                className: "tv-pc-date tn",
                children: [(r == null ? void 0 : r.text) && !r.used && s.jsx("em", {
                    className: "tv-pc-chip",
                    children: r.text
                }), Ss(v)]
            })]
        }), s.jsxs("div", {
            className: "tv-pc-route",
            children: [s.jsxs("div", {
                children: [s.jsx("b", {
                    className: "tn",
                    children: t.fromCode || t.from.slice(0, 3)
                }), s.jsx("span", {
                    className: "tv-pc-time tn",
                    children: t.dep
                }), s.jsxs("span", {
                    className: "tv-pc-place",
                    children: [t.from, t.fromTerm ? ` ${t.fromTerm}` : ""]
                })]
            }), s.jsxs("div", {
                className: "tv-pc-mid",
                children: [s.jsx("i", {}), s.jsx("svg", {
                    viewBox: "-14 -12 28 24",
                    width: "20",
                    height: "17",
                    "aria-hidden": !0,
                    children: s.jsx(ys, {
                        mode: i
                    })
                }), s.jsx("i", {}), s.jsx("span", {
                    className: "tv-k tn",
                    children: t.dur || ""
                })]
            }), s.jsxs("div", {
                style: {
                    textAlign: "right"
                },
                children: [s.jsx("b", {
                    className: "tn",
                    children: t.toCode || t.to.slice(0, 3)
                }), s.jsx("span", {
                    className: "tv-pc-time tn",
                    children: t.arr
                }), s.jsx("span", {
                    className: "tv-pc-place",
                    children: t.to
                })]
            })]
        }), s.jsxs("div", {
            className: "tv-pc-cut",
            children: [s.jsx("i", {}), s.jsx("span", {}), s.jsx("i", {})]
        }), s.jsxs("div", {
            className: "tv-pc-grid",
            children: [s.jsxs("div", {
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "乘客"
                }), s.jsxs("b", {
                    children: [h, " · ", d]
                })]
            }), s.jsxs("div", {
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: l ? "车厢座位" : "座位"
                }), s.jsx("b", {
                    className: "tn",
                    children: g.seats
                })]
            }), s.jsxs("div", {
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "靠窗"
                }), s.jsx("b", {
                    children: e.window ? e.window === "me" ? d : h : "未定"
                })]
            }), s.jsxs("div", {
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "两人票价"
                }), s.jsxs("b", {
                    className: "tn",
                    children: ["¥", (cs(e, t) * 2).toLocaleString()]
                })]
            })]
        }), (r == null ? void 0 : r.used) && s.jsx("span", {
            className: "tv-pc-stamp",
            children: r.text
        })]
    })
}

function oe({
    trip: e,
    st: t,
    onClick: a,
    stamp: h,
    delay: d = 0
}) {
    const n = Math.max(1, e.days - 1),
        r = a ? "button" : "div";
    return t ? s.jsxs(r, {
        type: a ? "button" : void 0,
        className: `tv-sc${a?" tv-press":""}`,
        style: {
            animationDelay: `${d}ms`
        },
        onClick: a,
        children: [s.jsxs("div", {
            className: "tv-sc-band",
            children: [s.jsx("span", {
                className: "tv-k",
                children: "Hotel voucher"
            }), s.jsx("b", {
                children: t.name
            }), t.area && s.jsx("span", {
                className: "tv-sc-area",
                children: t.area
            })]
        }), s.jsxs("div", {
            className: "tv-sc-dates",
            children: [s.jsxs("div", {
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "入住"
                }), s.jsx("b", {
                    className: "tn",
                    children: Ss(e.startDate)
                }), s.jsx("span", {
                    className: "tv-s",
                    children: "15:00 后"
                })]
            }), s.jsxs("div", {
                className: "tv-sc-nights tn",
                children: [s.jsx("span", {
                    children: n
                }), "晚"]
            }), s.jsxs("div", {
                style: {
                    textAlign: "right"
                },
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "退房"
                }), s.jsx("b", {
                    className: "tn",
                    children: Ss(rs(e, e.days))
                }), s.jsx("span", {
                    className: "tv-s",
                    children: "12:00 前"
                })]
            })]
        }), s.jsxs("div", {
            className: "tv-sc-foot",
            children: [s.jsx("span", {
                children: [t.room, t.breakfast].filter(Boolean).join(" · ") || "标准间"
            }), t.price > 0 && s.jsxs("span", {
                className: "tn",
                children: ["¥", (t.price * n).toLocaleString()]
            })]
        }), (h == null ? void 0 : h.text) && s.jsx("span", {
            className: "tv-pc-stamp soft",
            children: h.text
        })]
    }) : s.jsxs(r, {
        type: a ? "button" : void 0,
        className: "tv-sc tv-pc-empty tv-press",
        style: {
            animationDelay: `${d}ms`
        },
        onClick: a,
        children: [s.jsx("span", {
            className: "tv-k",
            children: "Stay"
        }), s.jsx("b", {
            children: "还没有选住处"
        }), s.jsx("span", {
            className: "tv-s",
            children: "去「住宿」选一家 ›"
        })]
    })
}

function mt({
    trip: e,
    name: t,
    meName: a,
    onJump: h,
    onIssue: d
}) {
    var C, $, P, R, N;
    const n = de(e),
        r = ((C = e.transport) == null ? void 0 : C.mode) || "flight",
        o = r === "drive",
        i = as(e),
        l = Ds(e),
        v = ms(e),
        j = Math.max(1, e.days - 1),
        g = e.packing || [],
        p = g.filter(A => A.done).length,
        x = je(e),
        f = o ? 0 : (i ? cs(e, i) * 2 : 0) + (l ? cs(e, l) * 2 : 0),
        S = (v == null ? void 0 : v.price) > 0 ? v.price * j : 0,
        y = n.filter(A => A.k !== "issue" && !Rs(e, A.k)),
        D = Rs(e, "issue");
    return s.jsxs("div", {
        className: "tv-issue",
        children: [o ? s.jsxs("button", {
            type: "button",
            className: "tv-pc tv-press",
            onClick: () => h("go"),
            children: [s.jsxs("div", {
                className: "tv-pc-top",
                children: [s.jsx("span", {
                    className: "tv-pc-kind",
                    children: "自驾"
                }), s.jsx("span", {
                    className: "tv-k",
                    children: "Road trip"
                }), s.jsx("span", {
                    className: "tv-pc-date tn",
                    children: Ss(e.startDate)
                })]
            }), s.jsxs("div", {
                className: "tv-pc-route",
                children: [s.jsx("div", {
                    children: s.jsx("b", {
                        children: ((($ = e.origin) == null ? void 0 : $.name) || "出发地").slice(0, 4)
                    })
                }), s.jsxs("div", {
                    className: "tv-pc-mid",
                    children: [s.jsx("i", {}), s.jsx("svg", {
                        viewBox: "-14 -12 28 24",
                        width: "20",
                        height: "17",
                        "aria-hidden": !0,
                        children: s.jsx(ys, {
                            mode: "drive"
                        })
                    }), s.jsx("i", {})]
                }), s.jsx("div", {
                    style: {
                        textAlign: "right"
                    },
                    children: s.jsx("b", {
                        children: (((P = e.dest) == null ? void 0 : P.name) || "目的地").slice(0, 4)
                    })
                })]
            }), ((R = e.transport) == null ? void 0 : R.road) && s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 10
                },
                children: e.transport.road
            })]
        }) : s.jsxs(s.Fragment, {
            children: [s.jsx(Cs, {
                trip: e,
                leg: i,
                name: t,
                meName: a,
                onClick: () => h(i ? "seat" : "go")
            }), s.jsx(Cs, {
                trip: e,
                leg: l,
                ret: !0,
                name: t,
                meName: a,
                onClick: () => h("go"),
                delay: 90
            })]
        }), (e.stays || []).length > 0 && s.jsx(oe, {
            trip: e,
            st: v,
            onClick: () => h("stay"),
            delay: 180
        }), s.jsxs("div", {
            className: "tv-issue-pair",
            style: {
                animationDelay: "270ms"
            },
            children: [s.jsxs("button", {
                type: "button",
                className: "tv-press",
                onClick: () => h("plan"),
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "Days"
                }), s.jsxs("b", {
                    className: "tn",
                    children: [e.days, " 天"]
                }), s.jsx("span", {
                    className: "tv-s",
                    children: x ? `第一天 ${ct(x)} 出门` : `${(((N=e.plan)==null?void 0:N.days)||[]).reduce((A,F)=>A+F.items.filter(W=>!W.auto).length,0)} 个安排`
                })]
            }), s.jsxs("button", {
                type: "button",
                className: "tv-press",
                onClick: () => h("pack"),
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "Packing"
                }), s.jsxs("b", {
                    className: "tn",
                    children: [p, " / ", g.length]
                }), s.jsx("span", {
                    className: "tv-issue-bar",
                    children: s.jsx("i", {
                        style: {
                            width: `${g.length?p/g.length*100:0}%`
                        }
                    })
                })]
            })]
        }), (f > 0 || S > 0) && s.jsxs("div", {
            className: "tv-issue-total",
            style: {
                animationDelay: "340ms"
            },
            children: [f > 0 && s.jsxs("div", {
                children: [s.jsxs("span", {
                    children: [r === "train" ? "车票" : "机票", " · 两人往返"]
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["¥", f.toLocaleString()]
                })]
            }), S > 0 && s.jsxs("div", {
                children: [s.jsxs("span", {
                    children: ["住宿 · ", j, " 晚"]
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["¥", S.toLocaleString()]
                })]
            }), s.jsxs("div", {
                className: "sum",
                children: [s.jsx("span", {
                    children: "合计"
                }), s.jsxs("b", {
                    className: "tn",
                    children: ["¥", (f + S).toLocaleString()]
                })]
            })]
        }), y.length > 0 && !D && s.jsxs("div", {
            className: "tv-s",
            style: {
                marginTop: 12,
                lineHeight: 1.7,
                textAlign: "center"
            },
            children: ["还没定的：", y.map(A => A.t).join("、"), "。可以先出票，之后再改。"]
        }), !D && s.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 16
            },
            onClick: d,
            children: "出票"
        })]
    })
}

function xt({
    trip: e,
    name: t,
    meName: a,
    onDone: h
}) {
    var j, g, p, x, f, S;
    const d = as(e),
        n = ((j = e.transport) == null ? void 0 : j.mode) === "drive",
        [r, o] = w.useState(0),
        i = w.useRef(!1),
        l = () => {
            i.current || (i.current = !0, o(2), setTimeout(h, 380))
        };
    w.useEffect(() => {
        const y = setTimeout(() => o(1), 1700),
            D = setTimeout(l, 3300);
        return () => {
            clearTimeout(y), clearTimeout(D)
        }
    }, []);
    const v = d && !n ? ls(e, d).seats : "";
    return s.jsxs("div", {
        className: `tv-print${r===2?" out":""}`,
        onClick: l,
        role: "presentation",
        children: [s.jsx("div", {
            className: "tv-print-status",
            children: r === 0 ? "正在出票" : "已出票"
        }), s.jsx("div", {
            className: "tv-print-slot",
            children: s.jsx("i", {})
        }), s.jsx("div", {
            className: "tv-print-clip",
            children: s.jsxs("div", {
                className: "tv-print-ticket",
                children: [s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsx("span", {
                        className: "tv-k",
                        children: n ? "Road trip" : "Boarding pass"
                    }), s.jsx("span", {
                        className: "tv-k tn",
                        children: E(e.startDate)
                    })]
                }), s.jsxs("div", {
                    className: "tv-row",
                    style: {
                        marginTop: 10,
                        alignItems: "flex-end"
                    },
                    children: [s.jsxs("div", {
                        children: [s.jsx("b", {
                            className: "code tn",
                            children: (d == null ? void 0 : d.fromCode) || (((g = e.origin) == null ? void 0 : g.name) || "").slice(0, 3)
                        }), s.jsx("div", {
                            className: "tv-s",
                            children: ((p = e.origin) == null ? void 0 : p.name) || (d == null ? void 0 : d.from) || ""
                        })]
                    }), s.jsx("span", {
                        className: "tv-print-plane",
                        children: s.jsx("svg", {
                            viewBox: "-14 -12 28 24",
                            width: "22",
                            height: "18",
                            "aria-hidden": !0,
                            children: s.jsx(ys, {
                                mode: ((x = e.transport) == null ? void 0 : x.mode) || "flight"
                            })
                        })
                    }), s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("b", {
                            className: "code tn",
                            children: (d == null ? void 0 : d.toCode) || (((f = e.dest) == null ? void 0 : f.name) || "").slice(0, 3)
                        }), s.jsx("div", {
                            className: "tv-s",
                            children: ((S = e.dest) == null ? void 0 : S.name) || (d == null ? void 0 : d.to) || ""
                        })]
                    })]
                }), s.jsx("div", {
                    className: "tv-line",
                    style: {
                        margin: "12px 0"
                    }
                }), s.jsxs("div", {
                    className: "tv-row tv-s",
                    children: [s.jsxs("span", {
                        children: [t, " · ", a]
                    }), s.jsx("span", {
                        className: "tn",
                        children: [d == null ? void 0 : d.code, v].filter(Boolean).join(" · ")
                    })]
                }), s.jsx("div", {
                    className: "tv-print-bars",
                    "aria-hidden": !0,
                    children: Array.from({
                        length: 34
                    }, (y, D) => s.jsx("i", {
                        style: {
                            width: re(`${e.id}${D}`) % 3 + 1
                        }
                    }, D))
                })]
            })
        }), s.jsx("div", {
            className: "tv-depart-skip",
            children: "轻点跳过"
        })]
    })
}
const vs = {
        go: "出行",
        seat: "选座",
        stay: "住宿",
        plan: "行程",
        pack: "行李",
        issue: "出票"
    },
    vt = (e, t) => {
        var a, h, d, n, r;
        return ((h = (a = e.lines) == null ? void 0 : a.steps) == null ? void 0 : h[t]) || (t === "go" ? (d = e.transport) == null ? void 0 : d.quote : t === "stay" ? (r = ms(e) || ((n = e.stays) == null ? void 0 : n[0])) == null ? void 0 : r.quote : "") || ""
    };

function zs({
    rows: e,
    char: t,
    typing: a,
    act: h,
    pick: d = null,
    onPick: n = null,
    onDelete: r = null
}) {
    let o = null;
    return s.jsxs(s.Fragment, {
        children: [e.map(i => {
            const l = i.step && i.step !== o ? vs[i.step] : "";
            return i.step && (o = i.step), s.jsxs(ds.Fragment, {
                children: [l && s.jsx("div", {
                    className: "tv-tk-sep",
                    children: s.jsx("span", {
                        children: l
                    })
                }), i.act && i.why && s.jsx("div", {
                    className: "tv-tk-act",
                    children: s.jsx("span", {
                        children: i.why
                    })
                }), s.jsxs("div", {
                    className: `tv-tk-row${i.who==="me"?" me":""}${d===i?" on":""}`,
                    children: [i.who !== "me" && s.jsx(V, {
                        char: t
                    }), s.jsxs("p", {
                        onClick: n ? () => n(d === i ? null : i) : void 0,
                        children: [s.jsx("span", {
                            className: "t",
                            children: i.text
                        }), i.why && !i.act ? s.jsx("em", {
                            children: i.why
                        }) : null]
                    }), d === i && r && s.jsx("button", {
                        type: "button",
                        className: "tv-tk-del",
                        onClick: () => r(i),
                        children: "删除"
                    })]
                })]
            }, i.at)
        }), h && s.jsx("div", {
            className: "tv-tk-act",
            children: s.jsx("span", {
                children: h
            })
        }), a && s.jsxs("div", {
            className: "tv-tk-row",
            children: [s.jsx(V, {
                char: t
            }), s.jsxs("p", {
                className: "typing",
                children: [s.jsx("i", {}), s.jsx("i", {}), s.jsx("i", {})]
            })]
        })]
    })
}

function jt({
    trip: e,
    char: t,
    name: a,
    stepKey: h
}) {
    const {
        state: d,
        putTrip: n
    } = Y(), r = hs(), [o, i] = w.useState(""), [l, v] = w.useState(!1);
    ue(l, () => v(!1));
    const j = is(`travel-talk-${e.id}`),
        g = e.talk || [],
        [p, x] = w.useState(() => g.reduce((T, c) => Math.max(T, c.at || 0), 0)),
        f = g.find(T => T.at > p),
        S = f && f.who !== "me";
    w.useEffect(() => {
        if (!f) return;
        const T = setTimeout(() => x(f.at), f.who === "me" ? 0 : Math.min(1500, 650 + String(f.text).length * 12));
        return () => clearTimeout(T)
    }, [f == null ? void 0 : f.at]);
    const y = g.filter(T => T.at <= p);
    w.useEffect(() => {
        var c;
        if (!vs[h] || (c = e.stepSaid) != null && c[h]) return;
        const T = String(vt(e, h) || "").trim();
        n(e.id, m => {
            var k;
            return (k = m.stepSaid) != null && k[h] ? {} : {
                stepSaid: {
                    ...m.stepSaid || {},
                    [h]: Date.now()
                },
                ...T ? {
                    talk: [...m.talk || [], {
                        at: Date.now(),
                        text: T.slice(0, 160),
                        step: h
                    }].slice(-40)
                } : null
            }
        })
    }, [h]);
    const D = w.useRef(null);
    w.useEffect(() => {
        const T = D.current,
            c = T == null ? void 0 : T.parentElement;
        if (!T || !c || typeof ResizeObserver > "u") return;
        const m = new ResizeObserver(() => {
            l || c.style.setProperty("--tv-dock", `${T.offsetHeight}px`)
        });
        return m.observe(T), () => {
            m.disconnect(), c.style.removeProperty("--tv-dock")
        }
    }, [l]);
    const C = w.useRef(null);
    w.useEffect(() => {
        const T = C.current;
        T && (T.scrollTop = T.scrollHeight)
    }, [l, y.length, S, j.busy]);
    const $ = w.useRef(null),
        P = T => {
            $.current = T.touches[0].clientY
        },
        R = T => {
            if ($.current == null) return;
            const c = T.changedTouches[0].clientY - $.current;
            $.current = null, c < -24 ? v(!0) : c > 24 && v(!1)
        },
        N = () => {
            const T = o.trim();
            if (!T) return null;
            const c = {
                at: Date.now(),
                who: "me",
                text: T.slice(0, 200),
                step: h
            };
            return n(e.id, m => ({
                talk: [...m.talk || [], c].slice(-40)
            })), i(""), c
        },
        A = () => {
            if (j.busy) return;
            const T = N(),
                c = [...e.talk || [], ...T ? [T] : []];
            let m = c.length;
            for (; m > 0 && c[m - 1].who === "me";) m -= 1;
            const k = c.slice(m).map(I => I.text).join(`
`);
            j.run(async I => {
                const B = await Ze(d, t, e, c, k, {
                        step: vs[h] || ""
                    }, I),
                    H = String((B == null ? void 0 : B.reply) || (B == null ? void 0 : B.quote) || "").trim();
                if (n(e.id, O => {
                        const G = Object.keys(B || {}).some(J => ["days", "stays", "transport", "nearby", "packing", "budget"].includes(J)) ? Ms(O, B) : O,
                            Z = G !== O;
                        return {
                            ...G,
                            talk: [...O.talk || [], ...H ? [{
                                at: Date.now(),
                                text: H.slice(0, 240),
                                step: h,
                                ...Z ? {
                                    why: "改了计划"
                                } : null
                            }] : []].slice(-40)
                        }
                    }), !H) throw new Error("他的回复里没有说的话（返回里只有计划的改动），计划改动已照常保存");
                return !0
            }, {
                label: "和他商量"
            }).then(I => {
                I != null && I.error && I.error.name !== "AbortError" && r(I.error.message || String(I.error), "error")
            })
        },
        [F, W] = w.useState(null),
        z = T => {
            n(e.id, c => ({
                talk: (c.talk || []).filter(m => !(m.at === T.at && m.who === T.who && m.text === T.text))
            })), W(null)
        },
        u = y.slice(-1),
        M = S || j.busy,
        b = S && f.act ? f.why : "";
    return s.jsxs(s.Fragment, {
        children: [l && s.jsx("div", {
            className: "tv-tk-scrim",
            onClick: () => v(!1)
        }), s.jsxs("div", {
            ref: D,
            className: `tv-tk${l?" open":""}`,
            children: [s.jsxs("div", {
                className: "tv-tk-grab",
                onTouchStart: P,
                onTouchEnd: R,
                children: [s.jsx("button", {
                    type: "button",
                    onClick: () => v(T => !T),
                    "aria-label": l ? "收起对话" : "展开对话",
                    children: s.jsx("i", {})
                }), l && s.jsxs("div", {
                    className: "tv-tk-head",
                    children: [s.jsx(V, {
                        char: t
                    }), s.jsxs("div", {
                        children: [s.jsx("b", {
                            children: a
                        }), s.jsx("span", {
                            className: "tv-k",
                            children: vs[h] ? `一起准备 · ${vs[h]}` : "一起准备"
                        })]
                    }), s.jsx("button", {
                        type: "button",
                        className: "tv-tk-close",
                        onClick: () => v(!1),
                        "aria-label": "收起",
                        children: s.jsx("svg", {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: s.jsx("path", {
                                d: "M6 9l6 6 6-6"
                            })
                        })
                    })]
                })]
            }), l ? s.jsx("div", {
                ref: C,
                className: "tv-tk-log",
                children: y.length || M ? s.jsx(zs, {
                    rows: y,
                    char: t,
                    typing: M,
                    act: b,
                    pick: F,
                    onPick: j.busy ? null : W,
                    onDelete: z
                }) : s.jsxs("div", {
                    className: "tv-tk-empty",
                    children: ["选座、选住处、收拾行李时，", a, "会接你的话。也可以在下面说几句，点「回复」让他接上（调用一次）。"]
                })
            }) : (u.length > 0 || M) && s.jsx("div", {
                className: "tv-tk-peek",
                role: "button",
                tabIndex: 0,
                onClick: () => v(!0),
                children: s.jsx(zs, {
                    rows: b ? [] : u,
                    char: t,
                    typing: M,
                    act: b
                })
            }), s.jsxs("div", {
                className: "tv-tk-bar",
                children: [s.jsx("input", {
                    className: "tv-tk-input",
                    value: o,
                    onChange: T => i(T.target.value),
                    onKeyDown: T => {
                        T.key === "Enter" && !T.nativeEvent.isComposing && N()
                    },
                    placeholder: `和${a}说…`,
                    enterKeyHint: "send"
                }), s.jsx("button", {
                    type: "button",
                    className: "tv-tk-post",
                    disabled: !o.trim(),
                    onClick: N,
                    "aria-label": "发送",
                    children: s.jsx("svg", {
                        width: "16",
                        height: "16",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2.2",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        children: s.jsx("path", {
                            d: "M12 19V5M5 12l7-7 7 7"
                        })
                    })
                }), j.busy ? s.jsxs("button", {
                    type: "button",
                    className: "tv-tk-send",
                    onClick: j.stop,
                    "aria-label": "停止",
                    children: [s.jsx("span", {
                        className: "tv-tk-stop"
                    }), "停止"]
                }) : s.jsx("button", {
                    type: "button",
                    className: "tv-tk-send",
                    onClick: A,
                    "aria-label": "让他回复",
                    children: "回复"
                })]
            })]
        })]
    })
}

function ut({
    trip: e,
    char: t,
    name: a,
    say: h,
    locked: d
}) {
    const {
        putTrip: n
    } = Y(), r = e.packing || [], o = r.filter(p => p.done).length, i = r.length ? o / r.length : 0, [l, v] = w.useState(""), j = p => {
        d || (n(e.id, x => ({
            packing: x.packing.map(f => f.id === p.id ? {
                ...f,
                done: !f.done
            } : f)
        })), p.done || (v(p.id), h(p.tick, `收好了「${p.text}」`)))
    }, g = [{
        k: "base",
        t: "这次要带的",
        items: r.filter(p => p.by !== "char")
    }, {
        k: "char",
        t: `${a}给你加的`,
        items: r.filter(p => p.by === "char")
    }].filter(p => p.items.length);
    return r.length ? s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-bag",
            children: [s.jsxs("svg", {
                className: "tv-bag-svg",
                viewBox: "0 0 84 96",
                "aria-hidden": !0,
                children: [s.jsx("defs", {
                    children: s.jsx("clipPath", {
                        id: `bag-${e.id}`,
                        children: s.jsx("rect", {
                            x: "10",
                            y: "22",
                            width: "64",
                            height: "66",
                            rx: "12"
                        })
                    })
                }), s.jsx("path", {
                    d: "M30 22v-8a6 6 0 0 1 6-6h12a6 6 0 0 1 6 6v8",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2.4"
                }), s.jsx("rect", {
                    x: "10",
                    y: "22",
                    width: "64",
                    height: "66",
                    rx: "12",
                    fill: "rgba(255,255,255,.08)",
                    stroke: "currentColor",
                    strokeWidth: "2.4"
                }), s.jsx("g", {
                    clipPath: `url(#bag-${e.id})`,
                    children: s.jsx("rect", {
                        className: "fill",
                        x: "10",
                        y: "22",
                        width: "64",
                        height: "66",
                        fill: "currentColor",
                        opacity: ".9",
                        style: {
                            transform: `scaleY(${i})`
                        }
                    })
                }), s.jsx("path", {
                    d: "M28 22v66M56 22v66",
                    stroke: "var(--tv-dark)",
                    strokeOpacity: ".5",
                    strokeWidth: "1.4"
                }), s.jsx("circle", {
                    cx: "24",
                    cy: "92",
                    r: "3",
                    fill: "currentColor"
                }), s.jsx("circle", {
                    cx: "60",
                    cy: "92",
                    r: "3",
                    fill: "currentColor"
                })]
            }), s.jsxs("div", {
                className: "tv-bag-txt",
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "Packing"
                }), s.jsxs("b", {
                    className: "tn",
                    children: [o, s.jsxs("small", {
                        children: [" / ", r.length]
                    })]
                }), s.jsx("span", {
                    children: d ? o === r.length ? "都带上了" : `出发时还有 ${r.length-o} 件没勾` : o === r.length ? "都收好了" : `还差 ${r.length-o} 件`
                })]
            })]
        }), g.map(p => s.jsxs(ds.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: p.t
                }), s.jsxs("span", {
                    className: "tv-k tn",
                    children: [p.items.filter(x => x.done).length, " / ", p.items.length]
                })]
            }), s.jsx("div", {
                className: "tv-pk",
                children: p.items.map(x => s.jsxs("button", {
                    type: "button",
                    disabled: d,
                    className: `tv-pk-it${x.done?" on":""}${l===x.id?" pop":""}`,
                    onClick: () => j(x),
                    children: [s.jsx("i", {
                        className: "ck",
                        children: s.jsx("svg", {
                            viewBox: "0 0 24 24",
                            width: "13",
                            height: "13",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "3",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: s.jsx("path", {
                                d: "M5 12.5l4.5 4.5L19 7.5"
                            })
                        })
                    }), s.jsxs("span", {
                        className: "tx",
                        children: [s.jsx("b", {
                            children: x.text
                        }), x.note && s.jsx("span", {
                            children: x.note
                        })]
                    }), p.k === "char" && s.jsx(V, {
                        char: t
                    })]
                }, x.id))
            })]
        }, p.k))]
    }) : s.jsxs("div", {
        className: "tv-empty",
        style: {
            padding: "24px 0"
        },
        children: ["行李清单是空的，可以在下面和", a, "说要带什么。"]
    })
}

function gt({
    trip: e,
    char: t,
    name: a,
    meName: h
}) {
    var p;
    const n = (((p = e.transport) == null ? void 0 : p.mode) || "flight") === "drive",
        r = as(e),
        o = Ds(e),
        i = ms(e),
        l = e.status === "done",
        v = e.issuedAt ? new Date(e.issuedAt) : null,
        j = w.useMemo(() => (e.talk || []).slice(-12), [e.talk]),
        g = e.packing || [];
    return s.jsxs("div", {
        className: "tv-past",
        children: [s.jsxs("div", {
            className: "tv-past-stamp",
            children: [s.jsx("span", {
                className: "tv-k",
                children: v ? `出票 ${v.getMonth()+1}.${v.getDate()}` : "Prepared"
            }), s.jsx("b", {
                children: l ? "已结束" : "已出发"
            }), s.jsxs("span", {
                className: "tv-k tn",
                children: [E(e.startDate), " — ", E(ts(e.startDate, e.days - 1))]
            })]
        }), !n && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "票"
                }), s.jsx("span", {
                    className: "tv-k",
                    children: "Tickets"
                })]
            }), s.jsx(Cs, {
                trip: e,
                leg: r,
                name: a,
                meName: h,
                stamp: {
                    text: "已乘坐",
                    used: !0
                }
            }), s.jsx(Cs, {
                trip: e,
                leg: o,
                ret: !0,
                name: a,
                meName: h,
                stamp: l ? {
                    text: "已乘坐",
                    used: !0
                } : {
                    text: "可改签"
                },
                delay: 90
            })]
        }), i && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "住处"
                }), s.jsx("span", {
                    className: "tv-k",
                    children: "Stay"
                })]
            }), s.jsx(oe, {
                trip: e,
                st: i,
                stamp: l ? null : {
                    text: "可更改"
                },
                delay: 150
            })]
        }), g.length > 0 && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "带上的东西"
                }), s.jsxs("span", {
                    className: "tv-k tn",
                    children: [g.filter(x => x.done).length, " / ", g.length]
                })]
            }), s.jsx("div", {
                className: "tv-pk",
                children: g.map(x => s.jsxs("div", {
                    className: `tv-pk-it past${x.done?" on":""}`,
                    children: [s.jsx("i", {
                        className: "ck",
                        children: s.jsx("svg", {
                            viewBox: "0 0 24 24",
                            width: "13",
                            height: "13",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "3",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            children: s.jsx("path", {
                                d: "M5 12.5l4.5 4.5L19 7.5"
                            })
                        })
                    }), s.jsxs("span", {
                        className: "tx",
                        children: [s.jsx("b", {
                            children: x.text
                        }), !x.done && s.jsx("span", {
                            children: "没有带上"
                        })]
                    })]
                }, x.id))
            })]
        }), j.length > 0 && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "准备时说过的话"
                }), s.jsxs("span", {
                    className: "tv-k",
                    children: ["With ", a]
                })]
            }), s.jsx("div", {
                className: "tv-tk-log past",
                children: s.jsx(zs, {
                    rows: j,
                    char: t
                })
            })]
        }), s.jsx("div", {
            className: "tv-s",
            style: {
                marginTop: 14,
                lineHeight: 1.7,
                textAlign: "center"
            },
            children: l ? "这次旅行已经结束，准备时的一切都留在这里。" : "去程、座位和行李已经发生，只能回看；返程、住宿和每天的行程还可以改。"
        })]
    })
}
const pt = {
    draft: "草稿",
    invited: "等待回应",
    declined: "未接受",
    planning: "规划中",
    ready: "已出票",
    ongoing: "进行中",
    done: "已结束"
};

function ft({
    trip: e,
    char: t,
    liveAt: a = null,
    openTab: h = null,
    onOpenChat: d,
    onJournal: n,
    onDeleted: r,
    onList: o = null,
    listCount: i = 0
}) {
    var Os, qs, _s, Qs, Ys, Us, Vs, Gs;
    const {
        state: l,
        putTrip: v,
        update: j
    } = Y(), p = hs(), x = (((Os = e.plan) == null ? void 0 : Os.days) || []).length > 0, f = e.status === "ready" || e.status === "ongoing" || e.status === "done", S = ((qs = e.transport) == null ? void 0 : qs.mode) === "drive", y = e.status === "ongoing" || e.status === "done", D = de(e), C = y ? [
        ["today", "今日"],
        ["plan", "行程"],
        ["stay", "住宿"],
        ["go", "出行"], ...S ? [
            ["road", "路书"]
        ] : [],
        ["wallet", "票夹"],
        ["record", "准备记录"]
    ] : [...f ? [
        ["today", "今日"]
    ] : [], ...D.filter(L => !(f && L.k === "issue")).map(L => [L.k, L.t]), ...S ? [
        ["road", "路书"]
    ] : [], ...f ? [
        ["wallet", "票夹"]
    ] : []], [$, P] = w.useState(y || f ? "today" : D.some(L => L.k === e.prepStep) ? e.prepStep : "go"), R = L => {
        P(L), !y && D.some(q => q.k === L) && v(e.id, {
            prepStep: L
        })
    }, [N, A] = w.useState(!1);
    w.useEffect(() => {
        h != null && h.tab && C.some(([L]) => L === h.tab) && P(h.tab)
    }, [h == null ? void 0 : h.at]);
    const F = Re(e),
        [W, z] = w.useState(!1),
        [u, M] = w.useState(!1),
        [b, T] = w.useState(!1),
        [c, m] = w.useState(a);
    w.useEffect(() => {
        a && m(a)
    }, [a]);
    const [k, I] = w.useState(() => (e.status === "ongoing" || !!(a != null && a.depart)) && !e.departShown);
    w.useEffect(() => {
        a != null && a.depart && !e.departShown && I(!0)
    }, [a]);
    const B = () => I(!0),
        H = () => {
            I(!1), v(e.id, L => ({
                departShown: Date.now(),
                ...L.status === "ready" ? {
                    status: "ongoing",
                    clock: {
                        day: 1,
                        time: ""
                    }
                } : null
            })), P("today")
        },
        O = is(`travel-plan-${e.id}`),
        J = () => {
            var q;
            v(e.id, {
                status: "done",
                endedAt: Date.now()
            });
            n()
        };
    const _ = X(t),
        U = os(l.me) === "我" ? "我" : os(l.me);
    w.useEffect(() => {
        e.status === "ready" && e.timeMode === "real" && es(e) <= 0 && (v(e.id, {
            status: "ongoing"
        }), e.departShown || I(!0))
    }, [e.status]);
    const Hs = () => O.run(async L => {
            const q = await Ke(l, t, e, L);
            return v(e.id, Q => ({
                ...Ms(Q, q),
                status: Q.status === "draft" ? "planning" : Q.status
            })), !0
        }, {
            label: "行程方案",
            done: () => ({
                title: "旅行 · 行程方案已生成",
                text: "点这里查看",
                app: "travel",
                target: {
                    tripId: e.id
                }
            })
        }).then(L => {
            L != null && L.error && p(L.error.message || String(L.error), "error")
        }),
        xe = () => {
            var q;
            if (!x) return;
            v(e.id, Q => ({
                status: Q.timeMode === "real" && es(Q) <= 0 ? "ongoing" : "ready",
                issuedAt: Date.now()
            }));
            P("wallet"), p("已出票，凭证已存入票夹", "success"), F((q = e.lines) == null ? void 0 : q.issue, "出票"), e.timeMode === "real" && es(e) <= 0 && I(!0)
        },
        Is = x && !y && !c;
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-scroll itinerary section-" + $,
            style: Is ? {
                paddingBottom: "calc(var(--tv-dock, 64px) + 20px)"
            } : void 0,
            children: [o && i > 1 && s.jsxs("button", {
                className: "tv-alltrips tv-press",
                onClick: o,
                children: [s.jsx("svg", {
                    width: "12",
                    height: "12",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: s.jsx("path", {
                        d: "M15 5l-7 7 7 7"
                    })
                }), "全部行程", s.jsx("span", {
                    className: "tn",
                    children: i
                })]
            }), s.jsxs("div", {
                className: "tv-row",
                children: [s.jsxs("span", {
                    className: "tv-k",
                    children: [pt[e.status] || "", " · ", ((_s = e.dest) == null ? void 0 : _s.en) || ((Qs = e.dest) == null ? void 0 : Qs.name)]
                }), s.jsx("button", {
                    className: "tv-press",
                    onClick: () => z(!0),
                    "aria-label": "更多",
                    children: s.jsx(ze, {})
                })]
            }), s.jsx("div", {
                className: "tv-h",
                children: e.title || ((Ys = e.dest) == null ? void 0 : Ys.name) || "未命名的旅行"
            }), s.jsxs("div", {
                className: "tv-s tn",
                children: [e.timeMode === "real" ? `${E(e.startDate)} — ${E(ts(e.startDate,e.days-1))}` : "虚拟时间", " · ", e.days, " 天 · ", Ls[e.pace] || "", (Us = e.origin) != null && Us.name ? ` · ${e.origin.name}出发` : ""]
            }), e.invite && s.jsx(yt, {
                trip: e,
                name: _,
                onOpenChat: () => d == null ? void 0 : d(t.id)
            }), x && s.jsx("div", {
                className: "tv-tabs",
                children: C.map(([L, q]) => {
                    const Q = !y && D.some(As => As.k === L) && Rs(e, L);
                    return s.jsxs("button", {
                        className: `${$===L?"on":""}${Q?" ok":""}`,
                        onClick: () => R(L),
                        children: [q, Q && s.jsx("i", {
                            className: "tv-tab-ok",
                            "aria-label": "已完成"
                        })]
                    }, L)
                })
            }), x ? s.jsxs("div", {
                className: "tv-tab-body",
                children: [$ === "record" && s.jsx(gt, {
                    trip: e,
                    char: t,
                    name: _,
                    meName: U
                }), $ === "today" && s.jsx(Dt, {
                    trip: e,
                    char: t,
                    onScene: m,
                    onJournal: n,
                    onDepart: B,
                    onEnd: J
                }), $ === "plan" && s.jsx(Nt, {
                    trip: e,
                    char: t,
                    busy: O.busy,
                    onStop: O.stop,
                    locked: e.status === "done"
                }), $ === "pack" && s.jsx(ut, {
                    trip: e,
                    char: t,
                    name: _,
                    say: F,
                    locked: y
                }), $ === "stay" && s.jsx(kt, {
                    trip: e,
                    name: _,
                    say: F,
                    locked: e.status === "done"
                }), $ === "go" && (y ? s.jsx(se, {
                    trip: e,
                    char: t,
                    name: _,
                    meName: U,
                    say: F,
                    locked: !0
                }) : s.jsxs(s.Fragment, {
                    children: [s.jsx(dt, {
                        trip: e
                    }), s.jsx(se, {
                        trip: e,
                        char: t,
                        name: _,
                        meName: U,
                        say: F,
                        part: "route"
                    })]
                })), $ === "seat" && s.jsx(ht, {
                    trip: e,
                    char: t,
                    name: _,
                    meName: U,
                    say: F
                }), $ === "issue" && s.jsx(mt, {
                    trip: e,
                    name: _,
                    meName: U,
                    onJump: R,
                    onIssue: () => A(!0)
                }), $ === "road" && s.jsx(Tt, {
                    trip: e,
                    name: _,
                    meName: U
                }), $ === "wallet" && s.jsx(St, {
                    trip: e,
                    name: _,
                    meName: U
                })]
            }, $) : s.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 18,
                    padding: "22px 18px",
                    textAlign: "center"
                },
                children: [s.jsx("div", {
                    style: {
                        fontSize: 14,
                        fontWeight: 600
                    },
                    children: "行程尚未生成"
                }), s.jsxs("div", {
                    className: "tv-s",
                    style: {
                        marginTop: 6,
                        lineHeight: 1.7
                    },
                    children: [_, "将一次给出每日行程、住宿与出行方案、各站附近的餐厅与店铺、行李清单与预算。"]
                }), e.destQuote && s.jsxs("div", {
                    className: "tv-quote",
                    style: {
                        textAlign: "left"
                    },
                    children: ["「", e.destQuote, "」"]
                }), s.jsx("button", {
                    className: "tv-btn",
                    style: {
                        marginTop: 16
                    },
                    onClick: O.busy ? O.stop : Hs,
                    children: O.busy ? s.jsxs(s.Fragment, {
                        children: [s.jsx("span", {
                            className: "tv-spin"
                        }), "正在规划 · 停止"]
                    }) : "生成行程"
                })]
            })]
        }), Is && s.jsx(jt, {
            trip: e,
            char: t,
            name: _,
            stepKey: $
        }), N && s.jsx(xt, {
            trip: e,
            name: _,
            meName: U,
            onDone: () => {
                A(!1), xe()
            }
        }), k && s.jsx(it, {
            trip: e,
            onDone: H
        }), !Is && s.jsx(Ee, {
            trip: e,
            char: t
        }), c && !k && s.jsx(Pending, {
            album: c.album,
            onClose: () => m(null)
        }), s.jsx(ge, {
            open: W,
            onClose: () => z(!1),
            title: e.title || ((Vs = e.dest) == null ? void 0 : Vs.name),
            actions: [...x ? [{
                label: "重新生成行程",
                onClick: Hs
            }] : [], ...e.status === "ongoing" ? [{
                label: "结束旅行",
                onClick: J
            }] : [], ...e.status === "ready" && e.timeMode === "virtual" ? [{
                label: "出发",
                onClick: B
            }] : [], {
                label: "修改名称",
                onClick: () => M(!0)
            }, {
                label: e.timeMode === "real" ? "改为虚拟时间" : "改为现实时间",
                onClick: () => v(e.id, L => ({
                    timeMode: L.timeMode === "real" ? "virtual" : "real",
                    ...L.timeMode === "virtual" && es(L) < 0 ? {
                        startDate: bs()
                    } : null
                }))
            }, {
                label: "删除这次旅行",
                destructive: !0,
                onClick: () => T(!0)
            }]
        }), s.jsx(pe, {
            open: u,
            onClose: () => M(!1),
            title: "旅行名称",
            value: e.title || "",
            placeholder: ((Gs = e.dest) == null ? void 0 : Gs.name) || "名称",
            maxLength: 16,
            confirmLabel: "保存",
            onSave: L => v(e.id, {
                title: L
            })
        }), s.jsx(Js, {
            open: b,
            onClose: () => T(!1),
            title: "删除这次旅行？",
            message: "行程、现场记录与手账将一并删除，且无法恢复。",
            confirm: {
                label: "删除",
                destructive: !0,
                onClick: () => {
                    j(L => ({
                        trips: L.trips.filter(q => q.id !== e.id)
                    })), r()
                }
            }
        })]
    })
}

function yt({
    trip: e,
    name: t,
    onOpenChat: a
}) {
    var n, r;
    const h = (n = e.invite) == null ? void 0 : n.status,
        d = ((r = e.invite) == null ? void 0 : r.from) === "char" ? `${t}邀请的旅行 · 你已接受` : h === "accepted" ? `${t}已接受邀请` : h === "rejected" ? `${t}没有接受这次邀请` : `邀请已发送，等待${t}回应`;
    return s.jsx("button", {
        className: "tv-voucher tv-press",
        style: {
            marginTop: 12,
            display: "block",
            width: "100%",
            textAlign: "left"
        },
        onClick: a,
        children: s.jsxs("div", {
            className: "vb",
            style: {
                padding: "10px 14px"
            },
            children: [s.jsx("span", {
                style: {
                    color: "var(--tv-ink)"
                },
                children: d
            }), s.jsx("span", {
                children: "前往聊天 ›"
            })]
        })
    })
}

function Nt({
    trip: e,
    char: t,
    busy: a,
    onStop: h,
    locked: d = !1
}) {
    var R;
    const {
        state: n,
        putTrip: r
    } = Y(), o = hs(), [i, l] = w.useState(1), [v, j] = w.useState(null), [g, p] = w.useState(!1), [x, f] = w.useState(""), S = is(`travel-adjust-${e.id}`), y = ((R = e.plan.days.find(N => N.day === i)) == null ? void 0 : R.items) || [], D = X(t), C = () => {
        const N = x.trim();
        p(!1), S.run(async A => {
            const F = await ce(n, t, e, N, A);
            return r(e.id, W => ({
                ...Ms(W, F),
                adjustQuote: String(F.quote || "").slice(0, 120)
            })), !0
        }, {
            label: "调整行程",
            done: () => ({
                title: `旅行 · ${D}调整了行程`,
                text: "点这里查看",
                app: "travel",
                target: {
                    tripId: e.id
                }
            })
        }).then(A => {
            A != null && A.error ? o(A.error.message || String(A.error), "error") : f("")
        })
    }, $ = N => {
        r(e.id, A => ({
            plan: {
                days: A.plan.days.map(W => {
                    if (W.day !== (N.day || i)) return {
                        ...W,
                        items: W.items.filter(M => M.id !== N.id || W.day === (N.day || i))
                    };
                    const z = W.items.some(M => M.id === N.id),
                        u = De({
                            ...N,
                            by: N.by || "me"
                        }, "me");
                    return {
                        ...W,
                        items: Me(z ? W.items.map(M => M.id === N.id ? {
                            ...M,
                            ...u,
                            id: M.id
                        } : M) : [...W.items, u])
                    }
                })
            }
        })), j(null)
    }, P = N => {
        r(e.id, A => ({
            plan: {
                days: A.plan.days.map(F => ({
                    ...F,
                    items: F.items.filter(W => W.id !== N.id)
                }))
            }
        })), j(null)
    };
    return s.jsxs(s.Fragment, {
        children: [s.jsx("div", {
            className: "tv-days",
            children: e.plan.days.map(N => s.jsxs("button", {
                className: `tv-chip${N.day===i?" on":""}`,
                onClick: () => l(N.day),
                children: ["DAY ", N.day]
            }, N.day))
        }), e.adjustQuote && s.jsxs("div", {
            className: "tv-quote",
            children: ["「", e.adjustQuote, "」"]
        }), s.jsx("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "6px 16px 10px"
            },
            children: s.jsxs("div", {
                className: "tv-tl",
                children: [y.map(N => s.jsxs("button", {
                    disabled: d,
                    className: `it${N.auto?" auto":""}${N.status==="cancelled"?" off":""}`,
                    style: {
                        display: "block",
                        width: "100%",
                        textAlign: "left"
                    },
                    onClick: () => j(N),
                    children: [s.jsxs("div", {
                        className: "tv-row",
                        children: [s.jsx("b", {
                            children: N.title
                        }), s.jsx("span", {
                            className: "tm tn",
                            children: N.time
                        })]
                    }), N.note && s.jsx("div", {
                        className: "tv-s",
                        style: {
                            marginTop: 2
                        },
                        children: N.note
                    }), N.quote && s.jsxs("div", {
                        className: "tv-quote",
                        children: ["「", N.quote, "」"]
                    })]
                }, N.id)), !d && s.jsx("button", {
                    className: "it",
                    style: {
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        opacity: .5
                    },
                    onClick: () => {
                        var N;
                        return j({
                            new: !0,
                            day: i,
                            time: te((ks((N = y[y.length - 1]) == null ? void 0 : N.time) ?? 540) + 60),
                            kind: "sight",
                            title: ""
                        })
                    },
                    children: s.jsx("span", {
                        style: {
                            fontSize: 12.5
                        },
                        children: "＋ 新增一项"
                    })
                })]
            })
        }), !d && s.jsxs("div", {
            style: {
                display: "flex",
                gap: 8,
                marginTop: 16
            },
            children: [s.jsx("button", {
                className: "tv-btn ghost",
                style: {
                    flex: 1
                },
                onClick: S.busy ? S.stop : () => p(!0),
                children: S.busy ? s.jsxs(s.Fragment, {
                    children: [s.jsx("span", {
                        className: "tv-spin"
                    }), "调整中 · 停止"]
                }) : `请${D}调整`
            }), a && s.jsxs("button", {
                className: "tv-btn ghost",
                style: {
                    flex: 1
                },
                onClick: h,
                children: [s.jsx("span", {
                    className: "tv-spin"
                }), "停止"]
            })]
        }), s.jsxs(fs, {
            open: g,
            onClose: () => p(!1),
            children: [s.jsxs("h3", {
                children: ["请", D, "调整"]
            }), s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 6,
                    lineHeight: 1.7
                },
                children: "你在行程中做的修改会一并交给他参考，他只返回需要变动的部分。"
            }), s.jsx("textarea", {
                className: "tv-area",
                style: {
                    marginTop: 12
                },
                value: x,
                onChange: N => f(N.target.value),
                placeholder: "希望调整的内容（可选）"
            }), s.jsx("button", {
                className: "tv-btn",
                style: {
                    marginTop: 14
                },
                onClick: C,
                children: "发送"
            })]
        }), s.jsx(bt, {
            item: v,
            days: e.plan.days.length,
            onClose: () => j(null),
            onSave: $,
            onRemove: P,
            onToggle: N => {
                r(e.id, A => ke(A, {
                    op: N.status === "cancelled" ? "restore" : "cancel",
                    target: N.id
                }, "me").trip), j(null)
            }
        })]
    })
}

function bt({
    item: e,
    days: t,
    onClose: a,
    onSave: h,
    onRemove: d,
    onToggle: n
}) {
    const [r, o] = w.useState(e);
    if (w.useEffect(() => o(e), [e]), !e || !r) return null;
    const i = (l, v) => o(j => ({
        ...j,
        [l]: v
    }));
    return s.jsxs(fs, {
        open: !0,
        onClose: a,
        children: [s.jsx("h3", {
            children: e.new ? "新增一项" : "编辑"
        }), s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "2px 16px",
                boxShadow: "0 0 0 .5px var(--tv-line)"
            },
            children: [s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "名称"
                }), s.jsx("input", {
                    value: r.title || "",
                    onChange: l => i("title", l.target.value),
                    placeholder: "地点或安排"
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "时间"
                }), s.jsx("input", {
                    type: "time",
                    value: r.time || "10:00",
                    onChange: l => i("time", l.target.value)
                })]
            }), e.new && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "日期"
                }), s.jsx("select", {
                    value: r.day,
                    onChange: l => i("day", Number(l.target.value)),
                    children: Array.from({
                        length: t
                    }, (l, v) => s.jsxs("option", {
                        value: v + 1,
                        children: ["第 ", v + 1, " 天"]
                    }, v))
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "类型"
                }), s.jsx("select", {
                    value: r.kind || "sight",
                    onChange: l => i("kind", l.target.value),
                    children: ["sight", "meal", "shop", "free", "stay", "transit"].map(l => s.jsx("option", {
                        value: l,
                        children: ae[l]
                    }, l))
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "备注"
                }), s.jsx("input", {
                    value: r.note || "",
                    onChange: l => i("note", l.target.value),
                    placeholder: "可选"
                })]
            })]
        }), s.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 14
            },
            disabled: !String(r.title || "").trim(),
            onClick: () => h({
                ...r,
                place: r.place || r.title
            }),
            children: "保存"
        }), !e.new && s.jsxs("div", {
            style: {
                display: "flex",
                gap: 8,
                marginTop: 8
            },
            children: [s.jsx("button", {
                className: "tv-btn ghost",
                style: {
                    flex: 1
                },
                onClick: () => n(e),
                children: e.status === "cancelled" ? "恢复" : "取消这一项"
            }), !e.auto && s.jsx("button", {
                className: "tv-btn ghost",
                style: {
                    flex: 1
                },
                onClick: () => d(e),
                children: "删除"
            })]
        })]
    })
}

function kt({
    trip: e,
    name: t,
    say: a,
    locked: h = !1
}) {
    const {
        putTrip: d
    } = Y(), n = ms(e);
    if (!(e.stays || []).length) return s.jsx("div", {
        className: "tv-empty",
        children: "本次行程没有住宿方案。"
    });
    const r = Math.max(1, e.days - 1);
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-row",
            style: {
                marginTop: 14
            },
            children: [s.jsxs("span", {
                className: "tv-k",
                children: ["Stay · ", r, " nights"]
            }), s.jsxs("span", {
                className: "tv-s tn",
                children: [E(e.startDate), " — ", E(ts(e.startDate, e.days - 1))]
            })]
        }), s.jsx("div", {
            style: {
                marginTop: 10
            },
            children: e.stays.map((o, i) => {
                const l = o.id === e.stayId;
                return s.jsxs("div", {
                    role: "button",
                    className: `tv-opt tv-press${l?" on":""}`,
                    style: l ? null : {
                        display: "flex",
                        gap: 12,
                        alignItems: "center"
                    },
                    onClick: () => {
                        l || h || (d(e.id, v => ws({
                            ...v,
                            stayId: o.id
                        })), a(o.pick, `选了${o.name}`))
                    },
                    children: [l ? s.jsx(us, {
                        cat: "stay",
                        k: e.id,
                        base: i,
                        img: o.img,
                        shift: o.shift,
                        editable: !0,
                        auto: ["ready", "ongoing", "done"].includes(e.status),
                        desc: `${o.name}，${[o.room,o.desc].filter(Boolean).join("，")}，住宿房间`,
                        style: {
                            height: 150,
                            borderRadius: 12,
                            marginBottom: 10
                        },
                        onChange: v => d(e.id, j => ({
                            stays: j.stays.map(g => g.id === o.id ? {
                                ...g,
                                ...v
                            } : g)
                        }))
                    }) : s.jsx(us, {
                        cat: "stay",
                        k: e.id,
                        base: i,
                        img: o.img,
                        shift: o.shift,
                        desc: `${o.name}，${[o.room,o.desc].filter(Boolean).join("，")}，住宿房间`,
                        style: {
                            width: 56,
                            height: 56,
                            borderRadius: 10,
                            flex: "none"
                        },
                        onChange: v => d(e.id, j => ({
                            stays: j.stays.map(g => g.id === o.id ? {
                                ...g,
                                ...v
                            } : g)
                        }))
                    }), s.jsxs("span", {
                        style: {
                            display: "block",
                            flex: 1,
                            minWidth: 0
                        },
                        children: [s.jsxs("span", {
                            className: "tv-row",
                            children: [s.jsx("b", {
                                style: {
                                    fontSize: 14
                                },
                                children: o.name
                            }), s.jsxs("span", {
                                className: "tn",
                                style: {
                                    fontSize: 13,
                                    fontWeight: 600
                                },
                                children: ["¥", (Number(o.price) || 0).toLocaleString(), s.jsx("span", {
                                    className: "tv-s",
                                    children: "/晚"
                                })]
                            })]
                        }), s.jsx("span", {
                            className: "tv-s",
                            style: {
                                display: "block",
                                marginTop: 3
                            },
                            children: [o.room, o.breakfast, o.area].filter(Boolean).join(" · ")
                        }), l && o.quote && s.jsxs("span", {
                            className: "tv-quote",
                            style: {
                                display: "block"
                            },
                            children: ["「", o.quote, "」"]
                        })]
                    })]
                }, o.id)
            })
        }), n && s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "2px 16px"
            },
            children: [s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "房型"
                }), s.jsx("b", {
                    children: n.room || "—"
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "早餐"
                }), s.jsx("span", {
                    children: n.breakfast || "—"
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "合计"
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["¥", ((Number(n.price) || 0) * r).toLocaleString(), " · ", r, " 晚"]
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "付款"
                }), s.jsx(wt, {
                    trip: e,
                    name: t,
                    locked: h
                })]
            })]
        })]
    })
}

function wt({
    trip: e,
    name: t,
    locked: a = !1
}) {
    var d;
    const {
        putTrip: h
    } = Y();
    return s.jsxs("select", {
        disabled: a,
        value: ((d = e.budget) == null ? void 0 : d.payer) || "split",
        onChange: n => h(e.id, r => ({
            budget: {
                ...r.budget,
                payer: n.target.value
            }
        })),
        children: [s.jsxs("option", {
            value: "char",
            children: [t, "支付"]
        }), s.jsx("option", {
            value: "me",
            children: "我支付"
        }), s.jsx("option", {
            value: "split",
            children: "AA"
        })]
    })
}
const Ks = [
    ["train", "改坐火车"],
    ["drive", "改为自驾"],
    ["flight", "改坐飞机"],
    ["other", "换一班"],
    ["free", "自行填写"]
];

function se({
    trip: e,
    char: t,
    name: a,
    meName: h,
    say: d,
    part: n = "all",
    locked: r = !1
}) {
    var N, A, F, W, z, u, M;
    const {
        state: o,
        putTrip: i
    } = Y(), l = hs(), [v, j] = w.useState(!1), [g, p] = w.useState(""), x = is(`travel-adjust-${e.id}`), f = ((N = e.transport) == null ? void 0 : N.mode) || "flight", S = ((F = (A = e.transport) == null ? void 0 : A.options) == null ? void 0 : F[f]) || [], y = as(e), D = Ds(e), C = b => i(e.id, T => {
        var m, k, I;
        const c = ((m = T.transport.options) == null ? void 0 : m[b]) || [];
        return ws({
            ...T,
            transport: {
                ...T.transport,
                mode: b,
                goId: ((k = c.find(B => B.dir === "go")) == null ? void 0 : k.id) || null,
                retId: ((I = c.find(B => B.dir === "ret")) == null ? void 0 : I.id) || null
            }
        })
    }), $ = e.status === "done", P = r && !$, R = b => {
        var c;
        const T = P ? `想改签返程${g.trim()?`：${g.trim()}`:""}（去程已经坐过了，只改返程；出行方式不变）` : b === "free" ? g.trim() : b === "other" ? "想换一班（去程或返程）" : `我想${(c=Ks.find(m=>m[0]===b))==null?void 0:c[1]}${g.trim()?`：${g.trim()}`:""}`;
        T && (j(!1), x.run(async m => {
            const k = await ce(o, t, e, `关于出行方式：${T}`, m);
            return i(e.id, I => {
                var J, ss, Ns, xs, _;
                const B = Ms(I, k);
                if (!P) return {
                    ...B,
                    goQuote: String(k.quote || "").slice(0, 120)
                };
                const H = I.transport.mode,
                    O = (((J = I.transport.options) == null ? void 0 : J[H]) || []).filter(U => U.dir === "go"),
                    G = (((Ns = (ss = B.transport) == null ? void 0 : ss.options) == null ? void 0 : Ns[H]) || []).filter(U => U.dir === "ret"),
                    Z = {
                        ...I.transport.options,
                        [H]: [...O, ...G.length ? G : (((xs = I.transport.options) == null ? void 0 : xs[H]) || []).filter(U => U.dir === "ret")]
                    };
                return ws({
                    ...B,
                    transport: {
                        ...I.transport,
                        options: Z,
                        goId: I.transport.goId,
                        retId: ((_ = G[0]) == null ? void 0 : _.id) || I.transport.retId
                    },
                    goQuote: String(k.quote || "").slice(0, 120)
                })
            }), !0
        }, {
            label: "出行方案",
            done: () => ({
                title: `旅行 · ${a}回复了出行修改`,
                text: "点这里查看",
                app: "travel",
                target: {
                    tripId: e.id
                }
            })
        }).then(m => {
            m != null && m.error ? l(m.error.message || String(m.error), "error") : p("")
        }))
    };
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-row",
            style: {
                marginTop: 14
            },
            children: [s.jsx("span", {
                className: "tv-k",
                children: "Getting there"
            }), s.jsx("span", {
                className: "tv-s",
                children: "往返"
            })]
        }), r ? s.jsxs("div", {
            className: "tv-past-line",
            children: [s.jsx("span", {
                className: "tv-chip on",
                children: js[f]
            }), s.jsx("span", {
                className: "tv-s",
                children: $ ? "旅行已结束，出行记录只能回看" : "去程已经出发，只能回看；返程可以改签"
            })]
        }) : s.jsx("div", {
            className: "tv-mode",
            children: ["flight", "train", "drive"].map(b => s.jsx("button", {
                className: f === b ? "on" : "",
                onClick: () => C(b),
                children: js[b]
            }, b))
        }), f !== "drive" && !S.length && s.jsxs("div", {
            className: "tv-empty",
            style: {
                padding: "22px 0"
            },
            children: ["暂无", js[f], "班次，可以向", a, "提出修改。"]
        }), f !== "drive" && ["go", "ret"].map(b => {
            const T = b === "go" ? e.transport.goId : e.transport.retId,
                c = r && (b === "go" || $),
                m = S.filter(k => k.dir === b && (!c || k.id === T));
            return m.length ? s.jsxs("div", {
                children: [s.jsxs("div", {
                    className: "tv-label",
                    children: [s.jsx("b", {
                        children: b === "go" ? "去程" : "返程"
                    }), s.jsx("span", {
                        className: "tv-k tn",
                        children: E(b === "go" ? e.startDate : rs(e, e.days))
                    })]
                }), m.map(k => s.jsx("button", {
                    className: `tv-opt tv-press${T===k.id?" on":""}${c?" past":""}`,
                    onClick: () => {
                        T === k.id || c || (i(e.id, I => ws({
                            ...I,
                            transport: {
                                ...I.transport,
                                [b === "go" ? "goId" : "retId"]: k.id
                            }
                        })), d(k.pick, `选了 ${k.code||k.dep}`))
                    },
                    children: s.jsxs("span", {
                        className: "tv-row",
                        children: [s.jsxs("span", {
                            children: [s.jsxs("span", {
                                className: "tn",
                                style: {
                                    fontSize: 17,
                                    fontWeight: 600,
                                    color: T === k.id ? "var(--tv-ink)" : "var(--tv-ink2)"
                                },
                                children: [k.dep, " → ", k.arr]
                            }), s.jsx("span", {
                                className: "tv-s",
                                style: {
                                    display: "block"
                                },
                                children: [k.code, k.from && k.to ? `${k.from} → ${k.to}` : "", k.dur].filter(Boolean).join(" · ")
                            })]
                        }), s.jsx("span", {
                            className: "tn",
                            style: {
                                fontSize: 13,
                                fontWeight: 600
                            },
                            children: c ? s.jsx("span", {
                                className: "tv-past-tag",
                                children: "已乘坐"
                            }) : `¥${cs(e,k).toLocaleString()}`
                        })]
                    })
                }, k.id))]
            }, b) : null
        }), f === "drive" && s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "2px 16px"
            },
            children: [s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "路线"
                }), s.jsx("span", {
                    children: ((W = e.transport) == null ? void 0 : W.road) || `${((z=e.origin)==null?void 0:z.name)||"出发地"} → ${(u=e.dest)==null?void 0:u.name}`
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "全程"
                }), s.jsxs("span", {
                    className: "tn",
                    children: [Es(e).km, " km（往返）"]
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "路书"
                }), s.jsx("span", {
                    className: "tv-s",
                    children: "见「路书」"
                })]
            })]
        }), (e.goQuote || ((M = e.transport) == null ? void 0 : M.quote)) && s.jsxs("div", {
            className: "tv-quote",
            style: {
                marginTop: 12
            },
            children: ["「", e.goQuote || e.transport.quote, "」"]
        }), !$ && s.jsx("button", {
            className: "tv-voucher tv-press",
            style: {
                marginTop: 10,
                display: "block",
                width: "100%",
                textAlign: "left"
            },
            onClick: x.busy ? x.stop : () => j(!0),
            children: s.jsxs("div", {
                className: "vb",
                style: {
                    padding: "11px 14px"
                },
                children: [s.jsx("span", {
                    style: {
                        color: "var(--tv-ink)",
                        fontWeight: 600
                    },
                    children: x.busy ? `${a}正在考虑 · 停止` : P ? "改签返程" : "提出修改"
                }), s.jsxs("span", {
                    className: "tv-k",
                    children: ["To ", a]
                })]
            })
        }), f !== "drive" && S.length > 0 && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: f === "train" ? "座席" : "舱位"
                }), s.jsx("span", {
                    className: "tv-k",
                    children: f === "train" ? "Seat class" : "Cabin"
                })]
            }), s.jsx("div", {
                className: "tv-seg2",
                children: we[f].map(([b, T]) => s.jsx("button", {
                    disabled: r,
                    className: ns(e).key === b ? "on" : "",
                    onClick: () => i(e.id, c => ({
                        transport: {
                            ...c.transport,
                            cabin: {
                                ...c.transport.cabin || {},
                                [f]: b
                            }
                        }
                    })),
                    children: T
                }, b))
            })]
        }), f !== "drive" && n !== "route" && s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 12,
                padding: "2px 16px"
            },
            children: [s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "乘客"
                }), s.jsxs("span", {
                    children: [a, " · ", h]
                })]
            }), y && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "去程座位"
                }), s.jsxs("span", {
                    className: "tn",
                    children: [ns(e).label, " · ", ls(e, y).seats]
                })]
            }), y && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "靠窗"
                }), s.jsx("span", {
                    className: "tv-seg2",
                    style: {
                        margin: 0,
                        minWidth: 150
                    },
                    children: [
                        ["me", "我"],
                        ["char", a]
                    ].map(([b, T]) => s.jsx("button", {
                        disabled: r,
                        className: (e.window || "") === b ? "on" : "",
                        onClick: () => {
                            var c, m, k, I;
                            e.window === b || r || (i(e.id, {
                                window: b
                            }), d(b === "me" ? (m = (c = e.lines) == null ? void 0 : c.window) == null ? void 0 : m.her : (I = (k = e.lines) == null ? void 0 : k.window) == null ? void 0 : I.you, b === "me" ? "我坐靠窗" : `${a}坐靠窗`))
                        },
                        children: T
                    }, b))
                })]
            }), D && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "返程座位"
                }), s.jsxs("span", {
                    className: "tn",
                    children: [ns(e).label, " · ", ls(e, D).seats]
                })]
            }), f === "flight" && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "托运行李"
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["每人 ", ls(e, y || D || {}).bag]
                })]
            }), s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "返程"
                }), s.jsx("span", {
                    className: "tn",
                    children: D ? `${E(rs(e,e.days))} · ${D.dep}` : "—"
                })]
            }), y && D && s.jsxs("div", {
                className: "tv-field",
                children: [s.jsx("span", {
                    children: "票价"
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["¥", ((cs(e, y) + cs(e, D)) * 2).toLocaleString(), " · 两人往返"]
                })]
            })]
        }), s.jsxs(fs, {
            open: v,
            onClose: () => j(!1),
            children: [s.jsx("h3", {
                children: P ? `和${a}商量改签返程` : `向${a}提出修改`
            }), s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 6,
                    lineHeight: 1.7
                },
                children: P ? "去程已经出发，只改返程那一班。" : "他会依据你的提议给出新的方案，也可能有自己的考虑。"
            }), s.jsx("textarea", {
                className: "tv-area",
                style: {
                    marginTop: 12,
                    minHeight: 64
                },
                value: g,
                onChange: b => p(b.target.value),
                placeholder: P ? "想改成什么时候（可选）" : "补充说明（可选）"
            }), P ? s.jsx("button", {
                className: "tv-btn",
                style: {
                    marginTop: 12
                },
                onClick: () => R("other"),
                children: "发送"
            }) : s.jsx("div", {
                className: "tv-grid3",
                style: {
                    marginTop: 12
                },
                children: Ks.filter(([b]) => b !== f).map(([b, T]) => s.jsx("button", {
                    onClick: () => R(b),
                    disabled: b === "free" && !g.trim(),
                    children: T
                }, b))
            })]
        })]
    })
}

function Tt({
    trip: e,
    name: t,
    meName: a
}) {
    var o, i;
    const {
        putTrip: h
    } = Y(), d = w.useMemo(() => Es(e), [e.plan, e.origin, e.transport]), n = Bs(e), r = e.status === "ongoing" || e.status === "done" ? d.legs.filter(l => l.day < n.day || n.after).length : 0;
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-row",
            style: {
                marginTop: 14
            },
            children: [s.jsxs("span", {
                className: "tv-k",
                children: ["Road book · ", ((o = e.dest) == null ? void 0 : o.en) || ((i = e.dest) == null ? void 0 : i.name)]
            }), s.jsx("span", {
                className: "tv-chip",
                children: "自驾"
            })]
        }), s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: 12
            },
            children: [s.jsx(qe, {
                rb: d,
                doneLegs: r
            }), s.jsxs("div", {
                className: "tv-row",
                style: {
                    fontSize: 11.5,
                    marginTop: 8
                },
                children: [s.jsxs("span", {
                    className: "tn",
                    children: [s.jsxs("b", {
                        children: [d.km, " km"]
                    }), " · 全程"]
                }), s.jsxs("span", {
                    className: "tv-s tn",
                    children: ["Day 1 → Day ", e.days]
                })]
            })]
        }), s.jsx("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "2px 14px"
            },
            children: s.jsx(_e, {
                rb: d,
                charName: t,
                meName: a
            })
        }), s.jsx("div", {
            className: "tv-label",
            children: s.jsx("b", {
                children: "驾驶安排"
            })
        }), s.jsx("div", {
            className: "tv-card",
            style: {
                padding: "2px 16px"
            },
            children: Array.from({
                length: e.days
            }, (l, v) => String(v + 1)).map(l => s.jsxs("div", {
                className: "tv-field",
                children: [s.jsxs("span", {
                    children: ["第 ", l, " 天"]
                }), s.jsx("span", {
                    className: "tv-seg2",
                    style: {
                        width: 150
                    },
                    children: [
                        ["char", t.slice(0, 4)],
                        ["me", a.slice(0, 4)]
                    ].map(([v, j]) => {
                        var g, p;
                        return s.jsx("button", {
                            className: (((p = (g = e.transport) == null ? void 0 : g.drivers) == null ? void 0 : p[l]) || "char") === v ? "on" : "",
                            onClick: () => h(e.id, x => ({
                                transport: {
                                    ...x.transport,
                                    drivers: {
                                        ...x.transport.drivers || {},
                                        [l]: v
                                    }
                                }
                            })),
                            children: j
                        }, v)
                    })
                })]
            }, l))
        }), s.jsx("div", {
            className: "tv-s",
            style: {
                marginTop: 10,
                lineHeight: 1.7
            },
            children: "路书由行程站点生成：修改行程、在现场调整计划后，路线与里程同步重算。实线为已完成的路段，虚线为未完成的路段。"
        })]
    })
}

function St({
    trip: e,
    name: t,
    meName: a
}) {
    var r, o;
    const [h, d] = w.useState(null), n = Te(e, a, t);
    return s.jsxs(s.Fragment, {
        children: [s.jsxs("div", {
            className: "tv-row",
            style: {
                marginTop: 14
            },
            children: [s.jsxs("span", {
                className: "tv-k",
                children: ["Wallet · ", ((r = e.dest) == null ? void 0 : r.en) || ((o = e.dest) == null ? void 0 : o.name)]
            }), s.jsxs("span", {
                className: "tv-s",
                children: [n.length, " 张"]
            })]
        }), s.jsxs("div", {
            style: {
                marginTop: 10
            },
            children: [n.map(i => s.jsx(Qe, {
                v: i,
                onClick: () => i.leg || i.kind === "stay" ? d(i) : null
            }, i.id)), !n.length && s.jsx("div", {
                className: "tv-empty",
                children: "确认住宿与出行后，凭证将存入这里。"
            })]
        }), e.status === "planning" || e.status === "invited" || e.status === "draft" ? s.jsx("div", {
            className: "tv-s",
            style: {
                marginTop: 10
            },
            children: "出票后凭证生效。"
        }) : null, h && s.jsx(Ye, {
            children: h.kind === "stay" ? s.jsx(Ct, {
                trip: e,
                name: t,
                meName: a,
                onClose: () => d(null)
            }) : s.jsx($t, {
                v: h,
                trip: e,
                name: t,
                meName: a,
                onClose: () => d(null)
            })
        })]
    })
}

function he() {
    return s.jsx("svg", {
        width: "78",
        height: "78",
        viewBox: "0 0 7 7",
        shapeRendering: "crispEdges",
        children: s.jsxs("g", {
            fill: "#141414",
            children: [s.jsx("rect", {
                x: "0",
                y: "0",
                width: "3",
                height: "3"
            }), s.jsx("rect", {
                x: "4",
                y: "0",
                width: "3",
                height: "3"
            }), s.jsx("rect", {
                x: "0",
                y: "4",
                width: "3",
                height: "3"
            }), s.jsx("rect", {
                x: "1",
                y: "1",
                width: "1",
                height: "1",
                fill: "#f4f4f2"
            }), s.jsx("rect", {
                x: "5",
                y: "1",
                width: "1",
                height: "1",
                fill: "#f4f4f2"
            }), s.jsx("rect", {
                x: "1",
                y: "5",
                width: "1",
                height: "1",
                fill: "#f4f4f2"
            }), s.jsx("rect", {
                x: "4",
                y: "4",
                width: "1",
                height: "1"
            }), s.jsx("rect", {
                x: "6",
                y: "5",
                width: "1",
                height: "1"
            }), s.jsx("rect", {
                x: "5",
                y: "6",
                width: "1",
                height: "1"
            }), s.jsx("rect", {
                x: "3",
                y: "3",
                width: "1",
                height: "1"
            })]
        })
    })
}

function Ct({
    trip: e,
    name: t,
    meName: a,
    onClose: h
}) {
    var y, D;
    const d = ms(e),
        [n, r] = w.useState(Date.now());
    if (w.useEffect(() => {
            const C = setInterval(() => r(Date.now()), 3e4);
            return () => clearInterval(C)
        }, []), !d) return null;
    const o = Math.max(1, e.days - 1),
        i = e.startDate,
        l = rs(e, e.days),
        v = e.timeMode === "real",
        j = new Date(`${i}T15:00:00`).getTime(),
        g = new Date(`${l}T12:00:00`).getTime(),
        p = v ? n < j ? "before" : n < g ? "open" : "gone" : "open",
        x = es(e, n),
        f = ((y = e.budget) == null ? void 0 : y.payer) === "char" ? `${t}支付` : ((D = e.budget) == null ? void 0 : D.payer) === "me" ? "我支付" : "AA",
        S = (() => {
            let C = 7;
            for (const $ of String(e.id || d.name)) C = C * 31 + $.charCodeAt(0) >>> 0;
            return `HT${String(C%1e8).padStart(8,"0")}`
        })();
    return s.jsx("div", {
        className: "tv-live tv-dark",
        style: {
            zIndex: 40
        },
        children: s.jsxs("div", {
            className: "tv-livebody",
            style: {
                paddingTop: "calc(var(--sat, 0px) + 16px)"
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsxs("span", {
                    className: "tv-k",
                    children: ["Hotel · ", S]
                }), s.jsx("button", {
                    className: "tv-k",
                    onClick: h,
                    style: {
                        color: "#f2f2f0"
                    },
                    children: "关闭"
                })]
            }), s.jsx("div", {
                className: "tv-h",
                style: {
                    color: "#fff"
                },
                children: p === "gone" ? "Checked out." : p === "open" ? "Welcome in." : x > 0 ? s.jsxs(s.Fragment, {
                    children: ["Check in in ", s.jsx("span", {
                        className: "tn",
                        children: x
                    }), " days."]
                }) : "Check in today."
            }), s.jsxs("div", {
                className: "tv-s",
                children: [E(i), " — ", E(l), " · ", o, " 晚", d.area ? ` · ${d.area}` : ""]
            }), p === "before" && s.jsxs("div", {
                className: "tv-pass-wait",
                children: [s.jsxs("span", {
                    style: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: [s.jsx("i", {
                        className: "dot"
                    }), s.jsx("b", {
                        children: "暂未到达入住时间"
                    })]
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["还有 ", ne(j - n)]
                })]
            }), s.jsxs("div", {
                className: "tv-pass",
                children: [s.jsx("div", {
                    className: "tv-k",
                    children: "Stay"
                }), s.jsx("div", {
                    className: "tv-hp-name",
                    children: d.name
                }), d.room && s.jsx("div", {
                    className: "tv-s",
                    style: {
                        marginTop: 4
                    },
                    children: d.room
                }), s.jsx("div", {
                    className: "tv-line",
                    style: {
                        margin: "16px 0"
                    }
                }), s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Check-in"
                        }), s.jsx("div", {
                            className: "code tn tv-hp-d",
                            children: E(i)
                        }), s.jsx("div", {
                            className: "tv-s tn",
                            children: "15:00 后"
                        })]
                    }), s.jsxs("div", {
                        className: "tv-hp-n tn",
                        children: [o, s.jsx("small", {
                            children: "晚"
                        })]
                    }), s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Check-out"
                        }), s.jsx("div", {
                            className: "code tn tv-hp-d",
                            children: E(l)
                        }), s.jsx("div", {
                            className: "tv-s tn",
                            children: "12:00 前"
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "tv-pass-grid tv-hp-grid",
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Guests"
                        }), s.jsxs("b", {
                            children: [t, " · ", a]
                        })]
                    }), s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Breakfast"
                        }), s.jsx("b", {
                            children: d.breakfast || "不含"
                        })]
                    }), s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Paid"
                        }), s.jsx("b", {
                            children: f
                        })]
                    }), s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Total"
                        }), s.jsxs("b", {
                            className: "tn",
                            children: ["¥", ((Number(d.price) || 0) * o).toLocaleString()]
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "cut",
                    children: [s.jsx("i", {}), s.jsx("i", {})]
                }), s.jsxs("div", {
                    className: "tv-row",
                    style: {
                        alignItems: "flex-start"
                    },
                    children: [s.jsxs("span", {
                        className: p === "before" ? "qr-wait" : "",
                        style: {
                            display: "inline-block"
                        },
                        children: [p === "before" && s.jsxs("i", {
                            children: ["未到", s.jsx("br", {}), "入住时间"]
                        }), s.jsx(he, {})]
                    }), s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Confirmation"
                        }), s.jsx("div", {
                            className: "tn",
                            style: {
                                fontSize: 13,
                                fontWeight: 600,
                                marginTop: 4,
                                letterSpacing: ".06em"
                            },
                            children: S
                        }), d.quote && s.jsxs("div", {
                            style: {
                                fontSize: 12,
                                lineHeight: 1.6,
                                marginTop: 10,
                                maxWidth: 170
                            },
                            children: ["「", d.quote, "」"]
                        })]
                    })]
                })]
            }), p === "gone" && s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 14
                },
                children: "已退房，凭证留作纪念。"
            })]
        })
    })
}

function $t({
    v: e,
    trip: t,
    name: a,
    meName: h,
    onClose: d
}) {
    var f;
    const n = e.leg,
        r = ns(t),
        o = ls(t, n),
        i = ((f = t.transport) == null ? void 0 : f.mode) === "train",
        l = es(t),
        [v, j] = w.useState(Date.now());
    w.useEffect(() => {
        const S = setInterval(() => j(Date.now()), 3e4);
        return () => clearInterval(S)
    }, []);
    const g = e.ret && /^\d{1,2}:\d{2}$/.test(String(n.dep || "")) ? new Date(`${e.date}T${String(n.dep).padStart(5,"0")}:00`).getTime() : null,
        p = e.ret ? g == null || v >= g ? {
            state: "gone",
            left: 0
        } : g - v <= 36e5 ? {
            state: "boarding",
            left: g - v
        } : {
            state: "before",
            left: g - v
        } : Se(t, v),
        x = t.timeMode === "real" && p.state !== "gone";
    return s.jsx("div", {
        className: "tv-live tv-dark",
        style: {
            zIndex: 40
        },
        children: s.jsxs("div", {
            className: "tv-livebody",
            style: {
                paddingTop: "calc(var(--sat, 0px) + 16px)"
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsxs("span", {
                    className: "tv-k",
                    children: ["Boarding · ", n.code]
                }), s.jsx("button", {
                    className: "tv-k",
                    onClick: d,
                    style: {
                        color: "#f2f2f0"
                    },
                    children: "关闭"
                })]
            }), s.jsx("div", {
                className: "tv-h",
                style: {
                    color: "#fff"
                },
                children: e.ret ? "Return trip." : l > 0 && t.timeMode === "real" ? s.jsxs(s.Fragment, {
                    children: ["Board in ", s.jsx("span", {
                        className: "tn",
                        children: l
                    }), " days."]
                }) : "Board today."
            }), s.jsxs("div", {
                className: "tv-s",
                children: [E(e.date), " · ", n.from, " → ", n.to]
            }), x && s.jsxs("div", {
                className: `tv-pass-wait${p.state==="boarding"?" boarding":""}`,
                children: [s.jsxs("span", {
                    style: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: [s.jsx("i", {
                        className: "dot"
                    }), s.jsx("b", {
                        children: p.state === "boarding" ? i ? "即将检票" : "即将登机" : i ? "暂未到达发车时间" : "暂未到达起飞时间"
                    })]
                }), s.jsxs("span", {
                    className: "tn",
                    children: ["还有 ", ne(p.left)]
                })]
            }), s.jsxs("div", {
                className: "tv-pass",
                children: [s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "From"
                        }), s.jsx("div", {
                            className: "code tn",
                            children: n.fromCode || n.from.slice(0, 3)
                        }), s.jsx("div", {
                            className: "tv-s tn",
                            children: n.dep
                        })]
                    }), s.jsx("div", {
                        style: {
                            flex: 1,
                            margin: "0 12px",
                            borderTop: "1px dashed rgba(0,0,0,.3)"
                        }
                    }), s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "To"
                        }), s.jsx("div", {
                            className: "code tn",
                            children: n.toCode || n.to.slice(0, 3)
                        }), s.jsx("div", {
                            className: "tv-s tn",
                            children: n.arr
                        })]
                    })]
                }), s.jsx("div", {
                    className: "tv-line",
                    style: {
                        margin: "16px 0"
                    }
                }), s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Passengers"
                        }), s.jsxs("div", {
                            style: {
                                fontSize: 13,
                                fontWeight: 600,
                                marginTop: 3
                            },
                            children: [a, " · ", h]
                        })]
                    }), s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Class"
                        }), s.jsx("div", {
                            style: {
                                fontSize: 13,
                                fontWeight: 600,
                                marginTop: 3
                            },
                            children: r.label
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "tv-pass-grid",
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Seats"
                        }), s.jsx("b", {
                            className: "tn",
                            children: o.seats
                        }), t.window && s.jsxs("div", {
                            className: "tv-s",
                            style: {
                                marginTop: 2
                            },
                            children: ["靠窗 · ", t.window === "me" ? h : a]
                        })]
                    }), s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Gate"
                        }), s.jsx("b", {
                            className: "tn",
                            children: o.gate
                        })]
                    }), s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: i ? "Check-in" : "Boarding"
                        }), s.jsx("b", {
                            className: "tn",
                            children: o.board
                        })]
                    }), o.bag ? s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Baggage"
                        }), s.jsx("b", {
                            className: "tn",
                            children: o.bag
                        })]
                    }) : s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Train"
                        }), s.jsx("b", {
                            className: "tn",
                            children: n.code
                        })]
                    })]
                }), s.jsxs("div", {
                    className: "cut",
                    children: [s.jsx("i", {}), s.jsx("i", {})]
                }), s.jsxs("div", {
                    className: "tv-row",
                    style: {
                        alignItems: "flex-start"
                    },
                    children: [s.jsxs("span", {
                        className: p.state === "before" && x ? "qr-wait" : "",
                        style: {
                            display: "inline-block"
                        },
                        children: [p.state === "before" && x && s.jsxs("i", {
                            children: ["未到", s.jsx("br", {}), "检票时间"]
                        }), s.jsx(he, {})]
                    }), t.voucherNote && s.jsxs("div", {
                        style: {
                            textAlign: "right"
                        },
                        children: [s.jsx("div", {
                            className: "tv-k",
                            children: "Note"
                        }), s.jsxs("div", {
                            style: {
                                fontSize: 12,
                                lineHeight: 1.6,
                                marginTop: 4,
                                maxWidth: 170
                            },
                            children: ["「", t.voucherNote, "」"]
                        })]
                    })]
                })]
            }), s.jsx("div", {
                className: "tv-row",
                style: {
                    marginTop: 16
                },
                children: s.jsxs("div", {
                    children: [s.jsx("div", {
                        className: "tv-k",
                        children: "Packing"
                    }), s.jsxs("div", {
                        className: "tn",
                        style: {
                            fontSize: 14,
                            fontWeight: 600,
                            color: "#fff"
                        },
                        children: [(t.packing || []).filter(S => S.done).length, " / ", (t.packing || []).length]
                    })]
                })
            })]
        })
    })
}

function Dt({
    trip: e,
    char: t,
    onScene: a,
    onJournal: h,
    onDepart: d,
    onEnd: n
}) {
    const {
        putTrip: r
    } = Y(), o = Bs(e), [i, l] = w.useState(Math.min(e.days, o.day)), [v, j] = w.useState(!1), g = Ce(e, i), p = X(t), x = e.status === "ready", f = i === e.days, S = (e.log || []).filter(y => !y.undone).slice(-3).reverse();
    return s.jsxs(s.Fragment, {
        children: [s.jsx("div", {
            className: "tv-days",
            children: e.plan.days.map(y => s.jsxs("button", {
                className: `tv-chip${y.day===i?" on":""}`,
                onClick: () => l(y.day),
                children: ["DAY ", y.day]
            }, y.day))
        }), s.jsxs("div", {
            className: "tv-row",
            style: {
                marginTop: 12
            },
            children: [s.jsxs("span", {
                className: "tv-k tn",
                children: ["Day ", i, " · ", e.timeMode === "real" ? E(rs(e, i)) : "virtual", f ? " · Last day" : ""]
            }), !x && i === o.day && !o.after && s.jsx("span", {
                className: "tv-chip",
                children: "● 进行中"
            })]
        }), x && s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "14px 16px"
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsx("span", {
                    style: {
                        fontSize: 13,
                        fontWeight: 600
                    },
                    children: e.timeMode === "real" ? `距离出发还有 ${Math.max(0,es(e))} 天` : "准备就绪"
                }), e.timeMode === "virtual" && s.jsx("button", {
                    className: "tv-chip on",
                    onClick: d,
                    children: "出发"
                })]
            }), s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 4,
                    lineHeight: 1.7
                },
                children: "出发前也可以进入任意时段的现场。"
            })]
        }), s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "2px 12px"
            },
            children: [s.jsx("button", {
                className: "tv-gap",
                onClick: () => a({
                    day: i,
                    gapAfter: null
                }),
                children: "此刻 · 自由时间"
            }), g.map(({
                item: y,
                state: D
            }, C) => {
                var $;
                return s.jsxs(ds.Fragment, {
                    children: [s.jsxs("button", {
                        className: `tv-seg ${D}`,
                        onClick: () => a({
                            day: i,
                            itemId: y.id
                        }),
                        children: [s.jsxs("span", {
                            className: "tm tn",
                            children: [y.time, D === "now" && s.jsx("i", {
                                className: "nowk",
                                children: "NOW"
                            })]
                        }), s.jsxs("div", {
                            children: [s.jsx("div", {
                                className: "ti",
                                children: y.title
                            }), s.jsxs("div", {
                                className: "ty",
                                children: [ae[y.kind], y.voucherId ? " · 已预约" : "", ((($ = e.scenes) == null ? void 0 : $[`${i}:${y.id}`]) || []).length ? ` · ${e.scenes[`${i}:${y.id}`].length} 段` : ""]
                            })]
                        }), s.jsx("span", {
                            className: "go",
                            children: D === "done" ? "回看 ›" : D === "now" ? "进入现场" : "进入 ›"
                        })]
                    }), C < g.length - 1 && (ks(g[C + 1].item.time) ?? 0) - (ks(y.time) ?? 0) >= 90 && s.jsxs("button", {
                        className: "tv-gap",
                        onClick: () => a({
                            day: i,
                            gapAfter: y.id
                        }),
                        children: [te((ks(y.time) ?? 0) + 60), " · 空档"]
                    })]
                }, y.id)
            })]
        }), S.length > 0 && s.jsx("div", {
            className: "tv-card",
            style: {
                marginTop: 10,
                padding: "4px 14px"
            },
            children: S.map(y => s.jsxs("div", {
                className: "tv-change",
                children: [s.jsxs("span", {
                    children: [s.jsx("b", {
                        children: y.by === "char" ? p : y.by === "scene" ? "实际" : "我"
                    }), y.desc]
                }), s.jsx("button", {
                    className: "tv-s",
                    onClick: () => r(e.id, D => $e(D, y.id)),
                    children: "撤销"
                })]
            }, y.id))
        }), s.jsxs("div", {
            style: {
                display: "flex",
                gap: 8,
                marginTop: 12
            },
            children: [s.jsxs("button", {
                className: "tv-card tv-press",
                style: {
                    flex: 1,
                    padding: "11px 0",
                    textAlign: "center"
                },
                onClick: () => j(!0),
                children: [s.jsx("div", {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 600
                    },
                    children: "修改计划"
                }), s.jsx("div", {
                    className: "tv-k",
                    style: {
                        marginTop: 3
                    },
                    children: "Edit"
                })]
            }), s.jsxs("button", {
                className: "tv-card tv-press",
                style: {
                    flex: 1,
                    padding: "11px 0",
                    textAlign: "center"
                },
                onClick: () => a({
                    day: i,
                    album: !0
                }),
                children: [s.jsx("div", {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 600
                    },
                    children: "本次相册"
                }), s.jsxs("div", {
                    className: "tv-k tn",
                    style: {
                        marginTop: 3
                    },
                    children: [(e.photos || []).length, " Photos"]
                })]
            }), e.status === "ongoing" && f && s.jsxs("button", {
                className: "tv-card tv-press",
                style: {
                    flex: 1,
                    padding: "11px 0",
                    textAlign: "center"
                },
                onClick: n,
                children: [s.jsx("div", {
                    style: {
                        fontSize: 12.5,
                        fontWeight: 600
                    },
                    children: "到家"
                }), s.jsx("div", {
                    className: "tv-k",
                    style: {
                        marginTop: 3
                    },
                    children: "Journal"
                })]
            })]
        }), e.status === "done" && s.jsx("button", {
            className: "tv-btn",
            style: {
                marginTop: 16
            },
            onClick: h,
            children: "查看手账"
        }), s.jsx(Ue, {
            open: v,
            trip: e,
            char: t,
            day: i,
            onClose: () => j(!1)
        })]
    })
}

function Mt(e) {
    const t = String(e || "").replace("#", ""),
        a = t.length === 3 ? t.split("").map(r => r + r).join("") : t,
        [h, d, n] = [0, 2, 4].map(r => parseInt(a.slice(r, r + 2), 16) || 0);
    return (h * 299 + d * 587 + n * 114) / 1e3 < 110
}
const $s = [{
        id: "minimal",
        name: "极简",
        sub: "米白 · 细线",
        layout: "minimal",
        bg: "#f7f7f5",
        paper: "#ffffff",
        ink: "#141414",
        ink2: "#5c5c5a",
        accent: "#141414",
        font: "sans",
        titleFont: "sans",
        decor: "rule",
        radius: 16,
        tilt: -1.2,
        grain: 0,
        photoFilter: "none"
    }, {
        id: "film",
        name: "胶片",
        sub: "暗房 · 底片条",
        layout: "film",
        bg: "#151515",
        paper: "#0d0d0d",
        ink: "#f2f2f0",
        ink2: "#a4a4a0",
        accent: "#f2f2f0",
        font: "sans",
        titleFont: "sans",
        decor: "perforation",
        radius: 3,
        tilt: 0,
        grain: 0,
        photoFilter: "film"
    }, {
        id: "magazine",
        name: "杂志",
        sub: "衬线 · 编辑排版",
        layout: "magazine",
        bg: "#ffffff",
        paper: "#ffffff",
        ink: "#141414",
        ink2: "#5c5c5a",
        accent: "#141414",
        font: "serif",
        titleFont: "serif",
        decor: "rule",
        radius: 0,
        tilt: 0,
        grain: 0,
        photoFilter: "none"
    }],
    It = {
        film: "saturate(.82) contrast(.94) brightness(1.03) sepia(.14)",
        none: "none",
        grayscale: "grayscale(1) brightness(.82)",
        warm: "sepia(.25) saturate(1.1)",
        cool: "saturate(.8) hue-rotate(-8deg) brightness(1.02)",
        fade: "contrast(.86) brightness(1.06) saturate(.8)"
    };

function At({
    trips: e,
    char: t,
    onOpen: a
}) {
    const {
        tv: h
    } = Y();
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [s.jsx("div", {
            className: "tv-k",
            children: "Journal"
        }), s.jsx("div", {
            className: "tv-h",
            children: "手账"
        }), s.jsx("div", {
            className: "tv-s",
            children: "旅行结束后整理为手账，可选择模板，或由 AI 按你填写的方向生成模板。"
        }), !e.length && s.jsx("div", {
            className: "tv-empty",
            children: "还没有完成的旅行。到家后，手账会出现在这里。"
        }), s.jsx("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
                marginTop: 16
            },
            children: e.map(d => {
                var r, o, i, l;
                const n = [...$s, ...h.templates].find(v => {
                    var j;
                    return v.id === ((j = d.journal) == null ? void 0 : j.tpl)
                }) || $s[0];
                return s.jsxs("button", {
                    className: "tv-tpl tv-press",
                    onClick: () => a(d),
                    children: [s.jsxs("div", {
                        className: "pv",
                        style: {
                            background: n.bg,
                            color: n.ink,
                            fontFamily: K[n.titleFont]
                        },
                        children: [s.jsx("div", {
                            style: {
                                fontSize: 8,
                                letterSpacing: ".24em",
                                opacity: .6
                            },
                            children: ((r = d.dest) == null ? void 0 : r.en) || ((o = d.dest) == null ? void 0 : o.name)
                        }), s.jsx("div", {
                            style: {
                                fontSize: 15,
                                fontWeight: 600,
                                marginTop: 6,
                                lineHeight: 1.25
                            },
                            children: d.title || ((i = d.dest) == null ? void 0 : i.name)
                        })]
                    }), s.jsxs("div", {
                        className: "nm",
                        children: [(l = d.dest) == null ? void 0 : l.name, s.jsxs("small", {
                            className: "tn",
                            children: [E(d.startDate), " · ", d.days, " 天"]
                        })]
                    })]
                }, d.id)
            })
        })]
    })
}

function Ft({
    tripId: e,
    char: t,
    onBack: a
}) {
    var F, W, z;
    const {
        state: h,
        tv: d,
        putTrip: n,
        update: r
    } = Y(), i = hs(), l = d.trips.find(u => u.id === e), [v, j] = w.useState(!1), [g, p] = w.useState(""), x = is(`travel-journal-${e}`), f = is("travel-template");
    if (!l) return null;
    const S = l.journal || {},
        y = [...$s, ...d.templates],
        D = y.find(u => u.id === S.tpl) || $s[0],
        C = X(t),
        $ = os(h.me) === "我" ? "我" : os(h.me),
        N = u => x.run(async M => {
            const b = await st(h, t, l, {}, M);
            return n(l.id, c => {
                var m, k;
                return {
                    journal: {
                        ...c.journal || {},
                        postcard: String(b.postcard || ((m = c.journal) == null ? void 0 : m.postcard) || "").slice(0, 300),
                        at: Date.now()
                    }
                }
            }), !0
        }, {
            label: "旅行手账",
            done: () => ({
                title: "旅行 · 手账已整理",
                text: "点这里查看",
                app: "travel",
                target: {
                    tripId: l.id
                }
            })
        }).then(M => {
            M != null && M.error && i(M.error.message || String(M.error), "error")
        }),
        A = () => f.run(async u => {
            const M = await et(h, g, u);
            return r(b => ({
                templates: [...b.templates, M]
            })), n(l.id, b => ({
                journal: {
                    ...b.journal || {},
                    tpl: M.id
                }
            })), p(""), M
        }, {
            label: "手账模板"
        }).then(u => {
            u != null && u.error && i(u.error.message || String(u.error), "error")
        });
    return s.jsxs("div", {
        className: `tv-live tv-jv${Mt(D.bg)?" dark":""}`,
        style: {
            zIndex: 6,
            background: "var(--tv-bg)",
            "--jv-bg": D.bg
        },
        children: [s.jsxs("div", {
            className: "tv-livebar",
            children: [s.jsx("button", {
                className: "tv-press",
                onClick: a,
                "aria-label": "返回",
                style: {
                    display: "flex"
                },
                children: s.jsx(Ws, {
                    size: 18
                })
            }), s.jsxs("div", {
                style: {
                    flex: 1
                },
                children: [s.jsx("div", {
                    className: "ttl",
                    children: l.title || ((F = l.dest) == null ? void 0 : F.name)
                }), s.jsxs("div", {
                    className: "tv-s",
                    children: ["旅行手账 · ", D.name]
                })]
            }), s.jsx("button", {
                className: "tv-chip",
                onClick: () => j(!0),
                children: "模板"
            })]
        }), s.jsxs("div", {
            className: "tv-livebody",
            style: {
                padding: 0
            },
            children: [s.jsx(Wt, {
                trip: l,
                tpl: D,
                name: C,
                meName: $,
                char: t
            }), s.jsxs("div", {
                style: {
                    padding: "16px 18px calc(var(--sab, 0px) + 28px)"
                },
                children: [!S.postcard && s.jsx("button", {
                    className: "tv-btn",
                    onClick: x.busy ? x.stop : () => N(false),
                    children: x.busy ? s.jsxs(s.Fragment, {
                        children: [s.jsx("span", {
                            className: "tv-spin"
                        }), "整理中 · 停止"]
                    }) : `整理手账 · ${C}写明信片`
                }), s.jsx(DiarySwitch, {
                    name: C,
                    trip: l
                })]
            })]
        }), s.jsxs(fs, {
            open: v,
            onClose: () => j(!1),
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsx("h3", {
                    children: "手账模板"
                }), s.jsxs("span", {
                    className: "tv-s",
                    children: [y.length, " 套"]
                })]
            }), s.jsx("div", {
                className: "tv-tpls",
                style: {
                    marginTop: 12
                },
                children: y.map(u => s.jsxs("button", {
                    className: `tv-tpl${u.id===D.id?" on":""}`,
                    onClick: () => n(l.id, M => ({
                        journal: {
                            ...M.journal || {},
                            tpl: u.id
                        }
                    })),
                    children: [s.jsx(Lt, {
                        t: u
                    }), s.jsxs("div", {
                        className: "nm",
                        children: [u.name, s.jsx("small", {
                            children: u.sub || (u.ai ? "AI 生成" : "")
                        })]
                    })]
                }, u.id))
            }), s.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 12,
                    padding: "12px 14px",
                    boxShadow: "0 0 0 .5px var(--tv-line)"
                },
                children: [s.jsx("div", {
                    className: "tv-k",
                    children: "AI 生成 · Direction"
                }), s.jsx("textarea", {
                    className: "tv-area",
                    style: {
                        marginTop: 8,
                        minHeight: 64
                    },
                    value: g,
                    onChange: u => p(u.target.value),
                    placeholder: "想要的方向，例如材质、色调、版式与氛围"
                }), s.jsxs("div", {
                    className: "tv-row",
                    style: {
                        marginTop: 8
                    },
                    children: [s.jsx("span", {
                        className: "tv-s",
                        children: "生成后保存为模板，可用于其他旅行"
                    }), s.jsx("button", {
                        className: "tv-chip on",
                        disabled: !g.trim() && !f.busy,
                        onClick: f.busy ? f.stop : A,
                        children: f.busy ? "停止" : "生成"
                    })]
                })]
            })]
        })]
    })
}

function Lt({
    t: e
}) {
    const t = K[e.titleFont];
    return e.layout === "film" ? s.jsxs("div", {
        className: "pv",
        style: {
            background: e.bg
        },
        children: [s.jsx("div", {
            style: {
                display: "flex",
                gap: 3,
                marginTop: 6
            },
            children: [0, 1, 2, 3].map(a => s.jsx("i", {
                style: {
                    flex: 1,
                    height: 34,
                    background: "#3a3a3a",
                    borderRadius: 2,
                    boxShadow: `0 0 0 2px ${e.bg}`
                }
            }, a))
        }), s.jsx("div", {
            style: {
                height: 4,
                width: "60%",
                background: e.ink,
                borderRadius: 2,
                marginTop: 10,
                opacity: .9
            }
        })]
    }) : e.layout === "magazine" ? s.jsxs("div", {
        className: "pv",
        style: {
            background: e.bg,
            fontFamily: t
        },
        children: [s.jsx("div", {
            style: {
                fontSize: 15,
                lineHeight: 1,
                color: e.ink
            },
            children: "Journal"
        }), s.jsx("div", {
            style: {
                height: .5,
                background: e.ink,
                margin: "6px 0"
            }
        }), s.jsxs("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 4
            },
            children: [s.jsx("i", {
                style: {
                    height: 34,
                    background: "#d6d6d2"
                }
            }), s.jsx("div", {
                children: [1, 1, .7].map((a, h) => s.jsx("div", {
                    style: {
                        height: 3,
                        width: `${a*100}%`,
                        background: e.ink2,
                        opacity: .5,
                        marginBottom: 3
                    }
                }, h))
            })]
        })]
    }) : e.layout === "collage" ? s.jsxs("div", {
        className: "pv",
        style: {
            background: e.bg
        },
        children: [s.jsx("i", {
            style: {
                position: "absolute",
                left: 12,
                top: 12,
                width: 42,
                height: 50,
                background: e.paper,
                boxShadow: "0 2px 6px rgba(0,0,0,.15)",
                transform: "rotate(-6deg)"
            }
        }), s.jsx("i", {
            style: {
                position: "absolute",
                left: 44,
                top: 22,
                width: 46,
                height: 54,
                background: e.paper,
                boxShadow: "0 2px 6px rgba(0,0,0,.15)",
                transform: "rotate(5deg)"
            }
        }), s.jsx("i", {
            style: {
                position: "absolute",
                left: 58,
                top: 16,
                width: 22,
                height: 8,
                background: e.accent,
                opacity: .5,
                transform: "rotate(5deg)"
            }
        })]
    }) : s.jsxs("div", {
        className: "pv",
        style: {
            background: e.bg
        },
        children: [s.jsx("div", {
            style: {
                height: 5,
                width: "46%",
                background: e.ink,
                borderRadius: 2
            }
        }), s.jsxs("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr",
                gap: 3,
                marginTop: 8,
                height: 52
            },
            children: [s.jsx("i", {
                style: {
                    background: "#cfcfcb",
                    borderRadius: Math.min(4, e.radius)
                }
            }), s.jsx("i", {
                style: {
                    background: "#dadad6",
                    borderRadius: Math.min(4, e.radius)
                }
            })]
        })]
    })
}

function Pt(e, t) {
    return w.useMemo(() => {
        var v, j, g, p;
        const a = (((v = e.plan) == null ? void 0 : v.days) || []).flatMap(x => x.items).filter(x => !x.auto && x.status !== "cancelled"),
            h = e.photos || [],
            d = ((j = e.transport) == null ? void 0 : j.mode) === "drive" ? Es(e).km : null,
            n = Ie(e),
            r = Object.values(e.scenes || {}).flat().filter(x => x.who === "char").sort((x, f) => x.at - f.at),
            o = (((g = r[0]) == null ? void 0 : g.text) || "").split(/\n+/).find(x => x.length > 30 && !/^[「“"]/.test(x)) || "",
            i = (((p = r[r.length - 1]) == null ? void 0 : p.text) || "").split(/\n+/).find(x => x.length > 30 && !/^[「“"]/.test(x)) || "",
            l = e.souvenirs || [];
        return {
            stops: a,
            photos: h,
            km: d,
            excerpts: n,
            para: o,
            para2: i !== o ? i : "",
            gifts: l
        }
    }, [e, t])
}

function Wt({
    trip: e,
    tpl: t,
    name: a,
    meName: h,
    char: d
}) {
    var f, S, y, D, C, $, P, R, N, A, F, W, z, u, M, b, T;
    const n = Pt(e, d),
        r = e.journal || {},
        o = {
            background: t.bg,
            color: t.ink,
            fontFamily: K[t.font],
            padding: "18px 18px 26px",
            "--j-ink2": t.ink2,
            "--j-paper": t.paper,
            "--j-r": `${t.radius}px`,
            position: "relative"
        };
    let i = 0;
    const l = (c, m, k = {}) => {
            var H, O, G, Z, J, ss;
            const I = i++,
                B = {
                    height: m,
                    borderRadius: t.radius,
                    filter: It[t.photoFilter] || "none",
                    ...k
                };
            return c != null && c.ref ? s.jsx(Ge, {
                src: c.ref,
                style: B
            }, c.id) : s.jsx(us, {
                cat: "dest",
                k: e.id,
                place: `${((H=e.dest)==null?void 0:H.name)||""} ${((O=e.dest)==null?void 0:O.en)||""}`,
                look: ((G = e.dest) == null ? void 0 : G.look) || Ts((Z = e.dest) == null ? void 0 : Z.name, e.title),
                img: I === 0 ? (J = e.cover) == null ? void 0 : J.img : null,
                shift: (((ss = e.cover) == null ? void 0 : ss.shift) || 0) + I,
                style: B
            }, `g${I}`)
        },
        v = `${E(e.startDate)} — ${E(ts(e.startDate,e.days-1))}`,
        j = c => s.jsx("div", {
            style: {
                fontSize: 9,
                letterSpacing: ".28em",
                textTransform: "uppercase",
                color: t.ink2,
                fontFamily: K.sans
            },
            children: c
        }),
        g = r.postcard && s.jsxs("div", {
            style: {
                marginTop: 16,
                padding: 16,
                background: t.paper,
                borderRadius: t.radius,
                transform: `rotate(${t.tilt}deg)`,
                boxShadow: t.layout === "film" ? "none" : "0 0 0 .5px rgba(0,0,0,.1), 0 8px 20px -14px rgba(0,0,0,.3)",
                borderTop: t.layout === "film" ? `.5px solid ${t.ink2}` : "none"
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [j(`${t.layout==="film"?"Last frame":"Postcard"} · from ${a}`), s.jsx("span", {
                    style: {
                        color: t.ink
                    },
                    children: s.jsx(gs, {
                        en: (f = e.dest) == null ? void 0 : f.en,
                        name: (S = e.dest) == null ? void 0 : S.name,
                        date: e.startDate,
                        size: 40
                    })
                })]
            }), s.jsx("div", {
                style: {
                    fontSize: 13,
                    lineHeight: 1.85,
                    marginTop: 8,
                    color: t.ink2
                },
                children: r.postcard
            })]
        }),
        p = n.gifts.length > 0 && s.jsxs("div", {
            style: {
                marginTop: 16
            },
            children: [j("Souvenirs"), n.gifts.map(c => s.jsxs("div", {
                style: {
                    padding: "10px 0",
                    borderBottom: `.5px solid ${t.ink2}33`,
                    fontSize: 12.5
                },
                children: [s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsx("span", {
                        children: c.name
                    }), s.jsxs("span", {
                        style: {
                            color: t.ink2,
                            fontSize: 11
                        },
                        children: [c.by === "char" ? `${a}买的` : "你买的", c.for === "her" ? " · 送给你" : c.for === "char" ? ` · 送给${a}` : c.for === "both" ? " · 一对" : ""]
                    })]
                }), c.card && s.jsxs("div", {
                    style: {
                        marginTop: 4,
                        color: t.ink2,
                        fontSize: 12,
                        lineHeight: 1.7
                    },
                    children: ["附卡：", c.card]
                })]
            }, c.id))]
        }),
        x = c => s.jsxs("div", {
            children: [j(`${c.time} · ${c.where}`), s.jsx("div", {
                style: {
                    marginTop: 6,
                    fontSize: 13,
                    lineHeight: 1.6,
                    paddingLeft: 10,
                    boxShadow: `inset 1.5px 0 0 ${t.layout==="film"?"#5a5a58":"#c4c4c0"}`,
                    color: t.ink2
                },
                children: c.me
            }), s.jsx("div", {
                style: {
                    marginTop: 4,
                    fontSize: 13,
                    lineHeight: 1.6,
                    paddingLeft: 10,
                    boxShadow: `inset 1.5px 0 0 ${t.ink}`,
                    color: t.ink
                },
                children: c.him
            })]
        }, `${c.where}${c.time}`);
    if (t.layout === "film") {
        const c = s.jsx("div", {
                style: {
                    display: "flex",
                    justifyContent: "space-between",
                    padding: "0 4px"
                },
                children: Array.from({
                    length: 12
                }, (k, I) => s.jsx("i", {
                    style: {
                        width: 6,
                        height: 4,
                        background: "#2c2c2c",
                        borderRadius: 1
                    }
                }, I))
            }),
            m = [...n.photos, ...n.stops.filter(k => !n.photos.some(I => I.where === k.title)).map(k => ({
                id: k.id,
                ref: null,
                where: k.title
            }))].concat([{
                id: "f0"
            }, {
                id: "f1"
            }, {
                id: "f2"
            }]).slice(0, Math.max(3, Math.min(6, n.photos.length)));
        return s.jsxs("div", {
            style: o,
            children: [j(`Roll 01 · ${((y=e.dest)==null?void 0:y.en)||((D=e.dest)==null?void 0:D.name)} · ${String(Math.max(n.photos.length,1)).padStart(2,"0")} EXP`), s.jsx("div", {
                style: {
                    fontSize: 26,
                    fontWeight: 300,
                    letterSpacing: ".02em",
                    marginTop: 6,
                    fontFamily: K[t.titleFont]
                },
                children: e.title || ((C = e.dest) == null ? void 0 : C.name)
            }), s.jsxs("div", {
                style: {
                    fontSize: 11.5,
                    color: t.ink2
                },
                className: "tn",
                children: [v, " · ", n.stops.length, " stops · ", n.photos.length, " photos"]
            }), s.jsxs("div", {
                style: {
                    marginTop: 14,
                    background: t.paper,
                    padding: "8px 6px",
                    borderRadius: 4
                },
                children: [c, s.jsx("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 4,
                        margin: "6px 0"
                    },
                    children: m.slice(0, 6).map(k => l(k, 84))
                }), c, s.jsx("div", {
                    style: {
                        display: "grid",
                        gridTemplateColumns: "repeat(3,1fr)",
                        gap: 4,
                        marginTop: 4,
                        fontSize: 8.5,
                        color: "#8a8a87",
                        letterSpacing: ".1em"
                    },
                    className: "tn",
                    children: m.slice(0, 3).map((k, I) => s.jsxs("span", {
                        children: [String(I + 1).padStart(2, "0"), " · ", (k.where || "").slice(0, 5)]
                    }, I))
                })]
            }), s.jsx("div", {
                style: {
                    marginTop: 18,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14
                },
                children: n.excerpts.map(x)
            }), g, p]
        })
    }
    if (t.layout === "magazine") {
        const c = n.excerpts[0];
        return s.jsxs("div", {
            style: {
                ...o,
                fontFamily: K[t.font]
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [j(`Issue ${String(e.startDate).slice(5,7)} · ${(($=e.dest)==null?void 0:$.country)||"Travel"}`), j(((P = e.dest) == null ? void 0 : P.en) || "")]
            }), s.jsx("div", {
                style: {
                    fontSize: 44,
                    lineHeight: .95,
                    marginTop: 12,
                    letterSpacing: "-.02em",
                    fontFamily: K[t.titleFont]
                },
                children: (((R = e.dest) == null ? void 0 : R.en) || ((N = e.dest) == null ? void 0 : N.name) || "").toLowerCase().replace(/^./, m => m.toUpperCase())
            }), s.jsxs("div", {
                style: {
                    fontSize: 13,
                    marginTop: 8,
                    color: t.ink2
                },
                children: [e.title || "", " —— ", (A = e.dest) == null ? void 0 : A.name, e.days, "日"]
            }), s.jsx("div", {
                style: {
                    height: .5,
                    background: t.ink,
                    margin: "14px 0"
                }
            }), s.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "1.1fr 1fr",
                    gap: 12
                },
                children: [l(n.photos[0], 168), s.jsx("div", {
                    style: {
                        fontSize: 12,
                        lineHeight: 1.8,
                        color: t.ink2
                    },
                    children: n.para ? s.jsxs(s.Fragment, {
                        children: [s.jsx("span", {
                            style: {
                                float: "left",
                                fontSize: 34,
                                lineHeight: .9,
                                margin: "2px 5px 0 0",
                                color: t.ink
                            },
                            children: n.para[0]
                        }), n.para.slice(1, 120)]
                    }) : `${((F=e.dest)==null?void 0:F.name)||""}，${e.days} 天。`
                })]
            }), c && s.jsxs("div", {
                style: {
                    margin: "16px 0",
                    padding: "12px 0",
                    borderTop: `.5px solid ${t.ink}33`,
                    borderBottom: `.5px solid ${t.ink}33`,
                    textAlign: "center"
                },
                children: [s.jsxs("div", {
                    style: {
                        fontSize: 16,
                        lineHeight: 1.5
                    },
                    children: ["“", c.him, "”"]
                }), s.jsx("div", {
                    style: {
                        marginTop: 5
                    },
                    children: j(`— ${a} · ${c.where} · ${c.time}`)
                })]
            }), s.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "1fr 1.1fr",
                    gap: 12
                },
                children: [s.jsx("div", {
                    style: {
                        fontSize: 12,
                        lineHeight: 1.8,
                        color: t.ink2
                    },
                    children: (n.para2 || r.postcard || "").slice(0, 110)
                }), l(n.photos[1], 124)]
            }), g, p, s.jsxs("div", {
                className: "tv-row",
                style: {
                    marginTop: 16
                },
                children: [j("P. 01"), j("Travel")]
            })]
        })
    }
    return t.layout === "collage" ? s.jsxs("div", {
        style: o,
        children: [j(`Journal · ${((W=e.dest)==null?void 0:W.en)||((z=e.dest)==null?void 0:z.name)} · ${v}`), s.jsx("div", {
            style: {
                fontSize: 26,
                fontWeight: 600,
                marginTop: 6,
                fontFamily: K[t.titleFont]
            },
            children: e.title || ((u = e.dest) == null ? void 0 : u.name)
        }), s.jsx("div", {
            style: {
                position: "relative",
                height: 250,
                marginTop: 14
            },
            children: [0, 1, 2].map(c => s.jsxs("div", {
                style: {
                    position: "absolute",
                    left: ["2%", "38%", "16%"][c],
                    top: [0, 20, 120][c],
                    width: "52%",
                    padding: 8,
                    paddingBottom: 22,
                    background: t.paper,
                    boxShadow: "0 4px 14px -6px rgba(0,0,0,.3)",
                    transform: `rotate(${[-4,5,-1][c]+t.tilt}deg)`
                },
                children: [l(n.photos[c], 100, {
                    borderRadius: Math.min(t.radius, 4)
                }), t.decor === "tape" && s.jsx("i", {
                    style: {
                        position: "absolute",
                        top: -7,
                        left: "35%",
                        width: 50,
                        height: 14,
                        background: t.accent,
                        opacity: .45
                    }
                })]
            }, c))
        }), s.jsx("div", {
            style: {
                marginTop: 6,
                display: "flex",
                flexDirection: "column",
                gap: 14
            },
            children: n.excerpts.map(x)
        }), g, p]
    }) : s.jsxs("div", {
        style: o,
        children: [j(`Journal · ${((M=e.dest)==null?void 0:M.en)||((b=e.dest)==null?void 0:b.name)} · ${v}`), s.jsx("div", {
            style: {
                fontSize: 26,
                fontWeight: 600,
                marginTop: 6,
                fontFamily: K[t.titleFont]
            },
            children: e.title || ((T = e.dest) == null ? void 0 : T.name)
        }), s.jsx("div", {
            className: "tv-row",
            style: {
                marginTop: 12
            },
            children: [
                [e.days, "Days"],
                [n.stops.length, "Stops"],
                [n.photos.length, "Photos"], ...n.km != null ? [
                    [n.km, "Km"]
                ] : []
            ].map(([c, m]) => s.jsxs("div", {
                children: [s.jsx("div", {
                    className: "tn",
                    style: {
                        fontSize: 18,
                        fontWeight: 600
                    },
                    children: c
                }), j(m)]
            }, m))
        }), s.jsxs("div", {
            style: {
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr",
                gridTemplateRows: "70px 70px",
                gap: 6,
                marginTop: 14
            },
            children: [l(n.photos[0], "100%", {
                gridRow: "span 2"
            }), l(n.photos[1], "100%"), l(n.photos[2], "100%")]
        }), g, n.excerpts.length > 0 && s.jsx("div", {
            style: {
                marginTop: 16,
                padding: "4px 14px",
                background: t.paper,
                borderRadius: t.radius,
                boxShadow: "0 0 0 .5px rgba(0,0,0,.1)"
            },
            children: n.excerpts.map(c => s.jsxs("div", {
                className: "tv-dlg",
                children: [s.jsxs("div", {
                    className: "where",
                    children: [c.where, s.jsxs("small", {
                        className: "tn",
                        children: ["DAY ", c.day, " · ", c.time]
                    })]
                }), s.jsxs("div", {
                    children: [s.jsxs("div", {
                        className: "tv-say mine",
                        children: [s.jsx("i", {
                            children: h.slice(0, 1)
                        }), c.me]
                    }), s.jsxs("div", {
                        className: "tv-say his",
                        children: [s.jsx("i", {
                            children: a.slice(0, 1)
                        }), c.him]
                    })]
                })]
            }, `${c.where}${c.time}`))
        }), p]
    })
}
const ps = ["draft", "invited", "planning", "ready", "ongoing"];

function Jt({
    onBack: e,
    onOpenChat: t,
    launch: a
}) {
    const {
        state: h,
        tv: d,
        update: n,
        putTrip: r
    } = Y(), o = h.characters || [], [i, l] = w.useState(() => {
        var c;
        return (a == null ? void 0 : a.charId) || d.charId || h.activeCharId || ((c = o[0]) == null ? void 0 : c.id) || null
    }), v = o.find(c => c.id === i) || o[0] || null, [j, g] = w.useState("home"), [p, x] = w.useState(null), [f, S] = w.useState(null), [y, D] = w.useState(!1), [C, $] = w.useState(!1), [P, R] = w.useState(null), [N, A] = w.useState(null);
    w.useEffect(() => {
        if (!(a != null && a.tripId)) return;
        const c = d.trips.find(m => m.id === a.tripId);
        c && (l(c.charId), x(c.id), g("plan"), R(a.scene || (a.live ? Ae(c) : null)), A(a.tab ? {
            tab: a.tab,
            at: Date.now()
        } : null))
    }, [a == null ? void 0 : a.at]);
    const F = w.useMemo(() => d.trips.filter(c => c.charId === (v == null ? void 0 : v.id)).sort((c, m) => m.createdAt - c.createdAt), [d.trips, v == null ? void 0 : v.id]),
        W = F.find(c => c.status === "ongoing") || F.filter(c => ps.includes(c.status)).sort((c, m) => String(c.startDate).localeCompare(String(m.startDate)))[0] || null,
        z = F.filter(c => c.status === "done"),
        u = p ? F.find(c => c.id === p) : null,
        M = c => {
            l(c), n(() => ({
                charId: c
            })), x(null), S(null), R(null), A(null)
        },
        b = c => {
            x(null), S(null), R(null), c === "plan" && F.length === 1 && x(F[0].id), g(c)
        },
        T = W ? F.filter(c => c.id !== W.id && ps.includes(c.status)).sort((c, m) => String(c.startDate).localeCompare(String(m.startDate))) : [];
    return v ? s.jsxs("div", {
        className: "tv tab-" + j,
        children: [s.jsxs("div", {
            className: "tv-top",
            children: [s.jsx("button", {
                className: "tv-round tv-press",
                onClick: e,
                "aria-label": "返回",
                children: s.jsx(Back, {})
            }), s.jsx("span", {
                style: {
                    flex: 1
                }
            }), s.jsx("button", {
                className: "tv-round tv-press",
                style: {
                    marginRight: 10
                },
                onClick: () => $(!0),
                "aria-label": "旅行设置",
                children: s.jsxs("svg", {
                    width: "17",
                    height: "17",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.5",
                    strokeLinecap: "round",
                    children: [s.jsx("path", {
                        d: "M4 7h10M18 7h2M4 17h4M12 17h8"
                    }), s.jsx("circle", {
                        cx: "16",
                        cy: "7",
                        r: "2"
                    }), s.jsx("circle", {
                        cx: "10",
                        cy: "17",
                        r: "2"
                    })]
                })
            }), s.jsxs("button", {
                className: "tv-press",
                onClick: () => D(!0),
                "aria-label": "切换同行者",
                style: {
                    display: "flex",
                    alignItems: "center",
                    gap: 8
                },
                children: [s.jsx("span", {
                    className: "tv-s",
                    children: X(v)
                }), s.jsxs("span", {
                    className: "tv-avs",
                    children: [s.jsx(V, {
                        char: v
                    })]
                })]
            })]
        }), j === "home" && s.jsx(zt, {
            state: h,
            char: v,
            current: W,
            done: z,
            trips: F,
            others: T,
            putTrip: r,
            onOpen: c => {
                x(c.id), g("plan")
            },
            onNew: () => g("new"),
            onJournal: c => {
                S(c.id), g("journal")
            }
        }), j === "plan" && (u ? s.jsx(ft, {
            trip: u,
            char: v,
            liveAt: P,
            openTab: N,
            onOpenChat: t,
            listCount: F.length > 1 ? F.length : 0,
            onList: () => {
                x(null), R(null)
            },
            onJournal: () => {
                S(u.id), g("journal")
            },
            onDeleted: () => {
                x(null), g("home")
            }
        }, u.id) : s.jsx(Et, {
            trips: F,
            onOpen: c => x(c.id),
            onNew: () => g("new")
        })), j === "new" && s.jsx(at, {
            key: v.id,
            char: v,
            onDone: (c, m) => {
                x(c), g("plan"), m && (t == null || t(v.id))
            },
            onCancel: () => g("home")
        }), j === "journal" && (f ? s.jsx(Ft, {
            tripId: f,
            char: v,
            onBack: () => S(null)
        }) : s.jsx(At, {
            trips: z,
            char: v,
            onOpen: c => S(c.id)
        })), j === "passport" && s.jsx(Bt, {
            trips: F,
            char: v,
            me: h.me
        }), !(j === "plan" && u) && s.jsx(Je, {
            tab: j,
            onTab: b
        }), s.jsx(Ht, {
            open: C,
            onClose: () => $(!1)
        }), s.jsx(Rt, {
            open: y,
            chars: o,
            current: v,
            me: h.me,
            trips: d.trips,
            onClose: () => D(!1),
            onPick: c => {
                M(c), D(!1)
            }
        })]
    }) : s.jsxs("div", {
        className: "tv tab-" + j,
        children: [s.jsx("div", {
            className: "tv-top",
            children: s.jsx("button", {
                className: "tv-round tv-press",
                onClick: e,
                "aria-label": "返回",
                children: s.jsx(Back, {})
            })
        }), s.jsxs("div", {
            className: "tv-empty-full",
            children: [s.jsx("span", {
                className: "tv-empty-ic",
                children: s.jsx("svg", {
                    width: "26",
                    height: "26",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "1.4",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    children: s.jsx("path", {
                        d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"
                    })
                })
            }), s.jsx("b", {
                children: "还没有可以同行的人"
            }), s.jsx("span", {
                children: "在联系人中添加角色后，即可规划一次旅行。"
            })]
        })]
    })
}

function zt({
    state: e,
    char: t,
    current: a,
    done: h,
    trips: d,
    others: n = [],
    putTrip: r,
    onOpen: o,
    onNew: i,
    onJournal: l
}) {
    var S, y, D, C, $, P, R, N, A, F, W, z;
    const v = a ? es(a) : null,
        j = a ? Bs(a) : null,
        x = a ? (((S = a.plan) == null ? void 0 : S.days) || []).flatMap(u => u.items).filter(u => !u.auto && u.status !== "cancelled" && u.kind === "sight").slice(0, 4) : [],
        f = d.flatMap(u => u.stamps || []);
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [s.jsx("div", {
            className: "tv-row",
            children: s.jsxs("span", {
                className: "tv-k",
                children: "TRAVEL"
            })
        }), s.jsx("div", {
            className: "tv-h",
            children: "旅行"
        }), a ? s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 16,
                overflow: "hidden"
            },
            children: [s.jsx(us, {
                cat: "dest",
                k: a.id,
                place: `${((y=a.dest)==null?void 0:y.name)||""} ${((D=a.dest)==null?void 0:D.en)||""}`,
                look: ((C = a.dest) == null ? void 0 : C.look) || Ts(($ = a.dest) == null ? void 0 : $.name, a.title),
                img: (P = a.cover) == null ? void 0 : P.img,
                shift: (R = a.cover) == null ? void 0 : R.shift,
                editable: !0,
                auto: ["ready", "ongoing", "done"].includes(a.status),
                desc: `${((N=a.dest)==null?void 0:N.name)||""}${(A=a.dest)!=null&&A.country?`（${a.dest.country}）`:""}最有代表性的风景，旅行封面`,
                style: {
                    height: 168
                },
                onChange: u => r(a.id, M => ({
                    cover: {
                        ...M.cover || {},
                        ...u
                    }
                }))
            }), s.jsxs("div", {
                style: {
                    position: "relative",
                    zIndex: 1,
                    marginTop: -168,
                    height: 168,
                    padding: 14,
                    color: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    pointerEvents: "none",
                    background: "linear-gradient(to top, rgba(0,0,0,.42), rgba(0,0,0,0) 58%)"
                },
                children: [s.jsx("span", {
                    className: "tv-chip",
                    style: {
                        color: "#fff",
                        boxShadow: "inset 0 0 0 .5px rgba(255,255,255,.6)",
                        alignSelf: "flex-start"
                    },
                    children: a.status === "ongoing" ? `DAY ${j.day}` : a.timeMode === "virtual" ? "READY" : `D-${Math.max(0,v)} · ${E(a.startDate)}`
                }), s.jsxs("div", {
                    children: [s.jsx("div", {
                        style: {
                            fontSize: 10,
                            letterSpacing: ".24em",
                            opacity: .85
                        },
                        children: [(F = a.dest) == null ? void 0 : F.en, (W = a.dest) == null ? void 0 : W.name].filter(Boolean).join(" · ")
                    }), s.jsx("div", {
                        style: {
                            fontSize: 21,
                            fontWeight: 600,
                            marginTop: 4,
                            lineHeight: 1.25
                        },
                        children: a.title || ((z = a.dest) == null ? void 0 : z.name) || "未命名的旅行"
                    })]
                })]
            }), s.jsxs("div", {
                style: {
                    padding: "12px 16px 16px"
                },
                children: [s.jsxs("div", {
                    className: "tv-row",
                    children: [s.jsxs("span", {
                        className: "tv-s",
                        children: [a.days, " 天 ", Math.max(0, a.days - 1), " 晚", x.length ? ` · ${x.length} 站` : ""]
                    }), s.jsxs("span", {
                        className: "tv-avs",
                        children: [s.jsx(V, {
                            char: t
                        }), s.jsx(V, {
                            me: e.me
                        })]
                    })]
                }), x.length > 0 && s.jsx("div", {
                    className: "tv-route",
                    children: x.map(u => s.jsxs("div", {
                        className: `st${u.status==="done"?" done":""}`,
                        children: [s.jsx("i", {}), (u.place || u.title).slice(0, 6)]
                    }, u.id))
                }), s.jsx("button", {
                    className: "tv-btn",
                    style: {
                        marginTop: 16
                    },
                    onClick: () => o(a),
                    children: a.status === "ongoing" ? "进入今日行程" : "查看行程"
                })]
            })]
        }) : s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 16,
                padding: "26px 18px",
                textAlign: "center"
            },
            children: [s.jsxs("div", {
                style: {
                    fontSize: 14,
                    fontWeight: 600
                },
                children: ["与", X(t), "的第一次旅行"]
            }), s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 6,
                    lineHeight: 1.7
                },
                children: "选择目的地与日期，向他发出邀请。行程、住宿与出行由你们共同决定。"
            }), s.jsx("button", {
                className: "tv-btn",
                style: {
                    marginTop: 16
                },
                onClick: i,
                children: "发起旅行"
            })]
        }), n.length > 0 && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "其他安排中的旅行"
                }), s.jsxs("span", {
                    className: "tv-k",
                    children: [n.length, " plans"]
                })]
            }), s.jsx("div", {
                className: "tv-card",
                style: {
                    padding: "2px 14px"
                },
                children: n.map(u => {
                    var M, b;
                    return s.jsxs("button", {
                        className: "tv-seg",
                        onClick: () => o(u),
                        children: [s.jsx("span", {
                            className: "tm tn",
                            children: E(u.startDate)
                        }), s.jsxs("div", {
                            children: [s.jsx("div", {
                                className: "ti",
                                children: u.title || ((M = u.dest) == null ? void 0 : M.name) || "未命名的旅行"
                            }), s.jsxs("div", {
                                className: "ty",
                                children: [(b = u.dest) == null ? void 0 : b.name, " · ", u.days, " 天"]
                            })]
                        }), s.jsxs("span", {
                            className: "go",
                            children: [me[u.status] || "", " ›"]
                        })]
                    }, u.id)
                })
            })]
        }), s.jsxs("div", {
            className: "tv-label",
            children: [s.jsx("b", {
                children: "护照"
            }), s.jsxs("span", {
                className: "tv-k",
                children: [f.length, " stamps"]
            })]
        }), s.jsxs("div", {
            style: {
                display: "flex",
                gap: 12,
                overflowX: "auto",
                padding: "4px 2px 6px"
            },
            children: [f.slice(-6).map((u, M) => s.jsx(gs, {
                en: u.en,
                name: u.name,
                date: u.date
            }, M)), s.jsx(gs, {
                empty: !0
            })]
        }), h.length > 0 && s.jsxs(s.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: "去过的地方"
                }), s.jsxs("span", {
                    className: "tv-k",
                    children: [h.length, " trips"]
                })]
            }), s.jsx("div", {
                className: "tv-card",
                style: {
                    padding: "2px 14px"
                },
                children: h.map(u => {
                    var M, b;
                    return s.jsxs("button", {
                        className: "tv-seg",
                        onClick: () => l(u),
                        children: [s.jsx("span", {
                            className: "tm tn",
                            children: E(u.startDate)
                        }), s.jsxs("div", {
                            children: [s.jsx("div", {
                                className: "ti",
                                children: u.title || ((M = u.dest) == null ? void 0 : M.name)
                            }), s.jsxs("div", {
                                className: "ty",
                                children: [(b = u.dest) == null ? void 0 : b.name, " · ", u.days, " 天"]
                            })]
                        }), s.jsx("span", {
                            className: "go",
                            children: "手账 ›"
                        })]
                    }, u.id)
                })
            })]
        })]
    })
}
const me = {
    draft: "草稿",
    invited: "等待回应",
    declined: "未接受",
    planning: "规划中",
    ready: "已出票",
    ongoing: "进行中",
    done: "已结束"
};

function Et({
    trips: e,
    onOpen: t,
    onNew: a
}) {
    if (!e.length) return s.jsxs("div", {
        className: "tv-scroll",
        children: [s.jsx("div", {
            className: "tv-k",
            children: "Plans"
        }), s.jsx("div", {
            className: "tv-h",
            children: "行程"
        }), s.jsxs("div", {
            className: "tv-empty",
            children: ["还没有行程。", s.jsx("br", {}), s.jsx("button", {
                className: "tv-chip on",
                style: {
                    marginTop: 14
                },
                onClick: a,
                children: "发起旅行"
            })]
        })]
    });
    const h = (n, r) => String(n.startDate).localeCompare(String(r.startDate)),
        d = [
            ["进行中", "On the road", e.filter(n => n.status === "ongoing")],
            ["即将出发", "Upcoming", e.filter(n => ps.includes(n.status) && n.status !== "ongoing").sort(h)],
            ["未成行", "Declined", e.filter(n => n.status === "declined")],
            ["已结束", "Past", e.filter(n => n.status === "done")]
        ].filter(([, , n]) => n.length);
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [s.jsxs("div", {
            className: "tv-k",
            children: ["Plans · ", s.jsx("span", {
                className: "tn",
                children: e.length
            })]
        }), s.jsx("div", {
            className: "tv-h",
            children: "行程"
        }), d.map(([n, r, o]) => s.jsxs(ds.Fragment, {
            children: [s.jsxs("div", {
                className: "tv-label",
                children: [s.jsx("b", {
                    children: n
                }), s.jsx("span", {
                    className: "tv-k",
                    children: r
                })]
            }), s.jsx("div", {
                className: "tv-card",
                style: {
                    padding: "2px 14px"
                },
                children: o.map(i => {
                    var l, v;
                    return s.jsxs("button", {
                        className: "tv-seg",
                        onClick: () => t(i),
                        children: [s.jsx("span", {
                            className: "tm tn",
                            children: E(i.startDate)
                        }), s.jsxs("div", {
                            children: [s.jsx("div", {
                                className: "ti",
                                children: i.title || ((l = i.dest) == null ? void 0 : l.name) || "未命名的旅行"
                            }), s.jsxs("div", {
                                className: "ty",
                                children: [(v = i.dest) == null ? void 0 : v.name, " · ", i.days, " 天 · ", i.timeMode === "virtual" ? "虚拟时间" : `${E(i.startDate)} — ${E(ts(i.startDate,i.days-1))}`]
                            })]
                        }), s.jsxs("span", {
                            className: "go",
                            children: [me[i.status] || "", " ›"]
                        })]
                    }, i.id)
                })
            })]
        }, n))]
    })
}

function Bt({
    trips: e,
    char: t,
    me: a
}) {
    const h = e.flatMap(n => (n.stamps || []).map(r => {
            var o;
            return {
                ...r,
                trip: n.title || ((o = n.dest) == null ? void 0 : o.name)
            }
        })),
        d = new Set(h.map(n => n.name));
    return s.jsxs("div", {
        className: "tv-scroll",
        children: [s.jsx("div", {
            className: "tv-k",
            children: "Passport"
        }), s.jsx("div", {
            className: "tv-h",
            children: "护照"
        }), s.jsxs("div", {
            className: "tv-s",
            children: ["与", X(t), "到访 ", s.jsx("b", {
                className: "tn",
                children: d.size
            }), " 座城市 · ", os(a) === "我" ? "" : os(a)]
        }), s.jsxs("div", {
            className: "tv-card",
            style: {
                marginTop: 16,
                padding: 18
            },
            children: [s.jsxs("div", {
                className: "tv-row",
                children: [s.jsx("span", {
                    className: "tv-k",
                    children: "Stamps"
                }), s.jsx("span", {
                    className: "tv-k tn",
                    children: h.length
                })]
            }), s.jsxs("div", {
                style: {
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 14,
                    marginTop: 16,
                    justifyItems: "center"
                },
                children: [h.map((n, r) => s.jsx(gs, {
                    en: n.en,
                    name: n.name,
                    date: n.date
                }, r)), s.jsx(gs, {
                    empty: !0
                })]
            }), !h.length && s.jsx("div", {
                className: "tv-s",
                style: {
                    marginTop: 14,
                    lineHeight: 1.7
                },
                children: "抵达一座城市后，在旅途现场选择「盖章」，印章将留在这里。"
            })]
        })]
    })
}

function Ht({
    open: e,
    onClose: t
}) {
    const {
        state: a,
        update: h
    } = Y(), d = Xs(a), r = l => h(v => ({
        prefs: {
            ...We,
            ...v.prefs || {},
            ...l
        }
    })), [o, i] = w.useState(d.imageStyleText);
    return w.useEffect(() => {
        e && i(Xs(a).imageStyleText)
    }, [e]), s.jsxs(ShopSheet, {
        open: e,
        onClose: t,
        title: "SETTINGS",
        children: [s.jsxs("div", {
                className: "tv-card",
                style: {
                    marginTop: 6,
                    padding: "2px 14px",
                    boxShadow: "0 0 0 .5px var(--tv-line)"
                },
                children: [s.jsxs("div", {
                    className: "tv-field",
                    children: [s.jsxs("span", {
                        style: {
                            color: "var(--tv-ink)",
                            flex: 1,
                            minWidth: 0
                        },
                        children: ["默认生图", s.jsx("div", {
                            className: "tv-s",
                            style: {
                                marginTop: 2
                            },
                            children: "出票后为行程封面与预订的住宿生成图片；其余图片可在图片上手动生成"
                        })]
                    }), s.jsx(ie, {
                        on: d.imageAuto,
                        onChange: l => r({
                            imageAuto: l
                        })
                    })]
                })]
            }), s.jsx("div", {
                className: "tv-card",
                style: {
                    marginTop: 6,
                    padding: "2px 12px",
                    boxShadow: "0 0 0 .5px var(--tv-line)"
                },
                children: Pe.map(([l, v, j]) => s.jsxs("button", {
                    className: "tv-seg",
                    style: {
                        gridTemplateColumns: "1fr auto"
                    },
                    onClick: () => r({
                        imageStyle: l
                    }),
                    children: [s.jsxs("div", {
                        children: [s.jsx("div", {
                            className: "ti",
                            children: v
                        }), s.jsx("div", {
                            className: "ty",
                            style: {
                                letterSpacing: 0,
                                lineHeight: 1.5
                            },
                            children: l === "custom" ? "填写你想要的画面风格" : j
                        })]
                    }), s.jsx("span", {
                        className: `tv-radio${d.imageStyle===l?" on":""}`
                    })]
                }, l))
            }), d.imageStyle === "custom" && s.jsx("textarea", {
                className: "tv-area",
                style: {
                    marginTop: 8
                },
                value: o,
                maxLength: 200,
                onChange: l => i(l.target.value),
                onBlur: () => r({
                    imageStyleText: o.trim()
                }),
                placeholder: "例如胶片相机、色调、颗粒、光线与构图"
            }), s.jsx(Books, {}),
            s.jsx("button", {
                className: "tv-btn",
                style: {
                    marginTop: 14
                },
                onClick: () => {
                    d.imageStyle === "custom" && r({
                        imageStyleText: o.trim()
                    }), t()
                },
                children: "Done"
            })
        ]
    })
}
export {
    Jt as
    default
};
