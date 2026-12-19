import { R as React, a as ReactDOM, c as client, j as jsxRuntime } from '../travel/react.js';
import { occurrences as qT } from './dates.js';
const {
  jsx,
  jsxs
} = jsxRuntime;
let portal;
const readCalendar = key => window.appStorage.readDomain('calendar', {})[key];
function saveCalendar(key, value) {
  window.appStorage.commitDomain('calendar', state => ({
    ...state,
    [key]: value
  })).catch(error => {
    console.warn('Calendar save failed', error);
    window.showToast('保存失败，请重试');
  });
}
async function recognizeCourses(config, system, text, maxTokens) {
  const api = window.u2Api;
  const url = api.normalizeApiEndpoint(config.endpoint, config.provider);
  if (!url || !config.apiKey) throw new Error('请先在设置中配置 API');
  const response = await api.fetchChatCompletion(url, {
    method: 'POST',
    headers: api.buildApiHeaders(config),
    apiConfig: config,
    body: {
      model: config.model,
      messages: [{
        role: 'system',
        content: system
      }, {
        role: 'user',
        content: text
      }],
      max_tokens: maxTokens,
      temperature: Number(config.temperature ?? 0.8)
    },
    u2ApiTrace: {
      service: 'text',
      source: 'Calendar',
      purpose: '识别课程表'
    }
  });
  if (!response.ok) throw new Error('课表识别请求失败（HTTP ' + response.status + '）');
  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}
export function mount(container, onBackToDesktop) {
  portal = container.parentNode;
  const root = client.createRoot(container);
  root.render(React.createElement(Calendar, {
    settings: window.getApiConfig?.() || window.apiConfig || {},
    showToast: window.showToast,
    onBackToDesktop
  }));
  return root;
}
let monthSizeCache = null;
let uU = {
  color: void 0,
  size: void 0,
  className: void 0,
  style: void 0,
  attr: void 0
};
let pU = React.createContext && React.createContext(uU);
let YSt = ["attr", "size", "title"];
function KSt(t, e) {
  if (t == null) return {};
  var a,
    r,
    n = JSt(t, e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    for (r = 0; r < o.length; r++) a = o[r], e.indexOf(a) === -1 && {}.propertyIsEnumerable.call(t, a) && (n[a] = t[a]);
  }
  return n;
}
function JSt(t, e) {
  if (t == null) return {};
  var a = {};
  for (var r in t) if ({}.hasOwnProperty.call(t, r)) {
    if (e.indexOf(r) !== -1) continue;
    a[r] = t[r];
  }
  return a;
}
function GP() {
  return GP = Object.assign ? Object.assign.bind() : function (t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) ({}).hasOwnProperty.call(a, r) && (t[r] = a[r]);
    }
    return t;
  }, GP.apply(null, arguments);
}
function drt(t, e) {
  var a = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(t);
    e && (r = r.filter(function (n) {
      return Object.getOwnPropertyDescriptor(t, n).enumerable;
    })), a.push.apply(a, r);
  }
  return a;
}
function XP(t) {
  for (var e = 1; e < arguments.length; e++) {
    var a = arguments[e] != null ? arguments[e] : {};
    e % 2 ? drt(Object(a), !0).forEach(function (r) {
      ZSt(t, r, a[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(a)) : drt(Object(a)).forEach(function (r) {
      Object.defineProperty(t, r, Object.getOwnPropertyDescriptor(a, r));
    });
  }
  return t;
}
function ZSt(t, e, a) {
  return (e = $St(e)) in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t;
}
function $St(t) {
  var e = _St(t, "string");
  return typeof e == "symbol" ? e : e + "";
}
function _St(t, e) {
  if (typeof t != "object" || !t) return t;
  var a = t[Symbol.toPrimitive];
  if (a !== void 0) {
    var r = a.call(t, e || "default");
    if (typeof r != "object") return r;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
function urt(t) {
  return t && t.map((e, a) => React.createElement(e.tag, XP({
    key: a
  }, e.attr), urt(e.child)));
}
function Qt(t) {
  return e => React.createElement(tLt, GP({
    attr: XP({}, t.attr)
  }, e), urt(t.child));
}
function tLt(t) {
  var e = a => {
    var r = t.attr,
      n = t.size,
      o = t.title,
      s = KSt(t, YSt),
      i = n || a.size || "1em",
      l;
    return a.className && (l = a.className), t.className && (l = (l ? l + " " : "") + t.className), React.createElement("svg", GP({
      stroke: "currentColor",
      fill: "currentColor",
      strokeWidth: "0"
    }, a.attr, r, s, {
      className: l,
      style: XP(XP({
        color: t.color || a.color
      }, a.style), t.style),
      height: i,
      width: i,
      xmlns: "http://www.w3.org/2000/svg"
    }), o && React.createElement("title", null, o), t.children);
  };
  return pU !== void 0 ? React.createElement(pU.Consumer, null, a => e(a)) : e(uU);
}
function mrt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M18 6 6 18"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "m6 6 12 12"
      },
      child: []
    }]
  })(t);
}
function vrt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "m14 7 3 3"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M5 6v4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M19 14v4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M10 2v2"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M7 8H3"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M21 16h-4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M11 3H9"
      },
      child: []
    }]
  })(t);
}
function Ert(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      },
      child: []
    }, {
      tag: "polyline",
      attr: {
        points: "17 8 12 3 7 8"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "12",
        x2: "12",
        y1: "3",
        y2: "15"
      },
      child: []
    }]
  })(t);
}
function Zrt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
      },
      child: []
    }]
  })(t);
}
function ant(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M20 3v4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M22 5h-4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M4 17v2"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M5 18H3"
      },
      child: []
    }]
  })(t);
}
function snt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "line",
      attr: {
        x1: "21",
        x2: "14",
        y1: "4",
        y2: "4"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "10",
        x2: "3",
        y1: "4",
        y2: "4"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "21",
        x2: "12",
        y1: "12",
        y2: "12"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "8",
        x2: "3",
        y1: "12",
        y2: "12"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "21",
        x2: "16",
        y1: "20",
        y2: "20"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "12",
        x2: "3",
        y1: "20",
        y2: "20"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "14",
        x2: "14",
        y1: "2",
        y2: "6"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "8",
        x2: "8",
        y1: "10",
        y2: "14"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "16",
        x2: "16",
        y1: "18",
        y2: "22"
      },
      child: []
    }]
  })(t);
}
function ynt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "circle",
      attr: {
        cx: "11",
        cy: "11",
        r: "8"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "m21 21-4.3-4.3"
      },
      child: []
    }]
  })(t);
}
function Wnt(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M5 12h14"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 5v14"
      },
      child: []
    }]
  })(t);
}
function lot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M5 12h14"
      },
      child: []
    }]
  })(t);
}
function cot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "polyline",
      attr: {
        points: "4 14 10 14 10 20"
      },
      child: []
    }, {
      tag: "polyline",
      attr: {
        points: "20 10 14 10 14 4"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "14",
        x2: "21",
        y1: "10",
        y2: "3"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "3",
        x2: "10",
        y1: "21",
        y2: "14"
      },
      child: []
    }]
  })(t);
}
function dot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M19 10v2a7 7 0 0 1-14 0v-2"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "12",
        x2: "12",
        y1: "19",
        y2: "22"
      },
      child: []
    }]
  })(t);
}
function kot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "polyline",
      attr: {
        points: "15 3 21 3 21 9"
      },
      child: []
    }, {
      tag: "polyline",
      attr: {
        points: "9 21 3 21 3 15"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "21",
        x2: "14",
        y1: "3",
        y2: "10"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "3",
        x2: "10",
        y1: "21",
        y2: "14"
      },
      child: []
    }]
  })(t);
}
function Sot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M21 12a9 9 0 1 1-6.219-8.56"
      },
      child: []
    }]
  })(t);
}
function Fot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "circle",
      attr: {
        cx: "12",
        cy: "12",
        r: "10"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 16v-4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 8h.01"
      },
      child: []
    }]
  })(t);
}
function Vot(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "polyline",
      attr: {
        points: "22 12 16 12 14 15 10 15 8 12 2 12"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"
      },
      child: []
    }]
  })(t);
}
function nst(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M22 10v6"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5"
      },
      child: []
    }]
  })(t);
}
function Cst(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M14 2v4a2 2 0 0 0 2 2h4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 12v6"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "m15 15-3-3-3 3"
      },
      child: []
    }]
  })(t);
}
function Fst(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
      },
      child: []
    }, {
      tag: "polyline",
      attr: {
        points: "7 10 12 15 17 10"
      },
      child: []
    }, {
      tag: "line",
      attr: {
        x1: "12",
        x2: "12",
        y1: "15",
        y2: "3"
      },
      child: []
    }]
  })(t);
}
function bit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m7 15 5 5 5-5"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "m7 9 5-5 5 5"
      },
      child: []
    }]
  })(t);
}
function vit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m18 15-6-6-6 6"
      },
      child: []
    }]
  })(t);
}
function kit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m9 18 6-6-6-6"
      },
      child: []
    }]
  })(t);
}
function yit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m15 18-6-6 6-6"
      },
      child: []
    }]
  })(t);
}
function wit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "m6 9 6 6 6-6"
      },
      child: []
    }]
  })(t);
}
function Ait(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M20 6 9 17l-5-5"
      },
      child: []
    }]
  })(t);
}
function Eit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M8 2v4"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M16 2v4"
      },
      child: []
    }, {
      tag: "rect",
      attr: {
        width: "18",
        height: "18",
        x: "3",
        y: "4",
        rx: "2"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M3 10h18"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M8 14h.01"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 14h.01"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M16 14h.01"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M8 18h.01"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M12 18h.01"
      },
      child: []
    }, {
      tag: "path",
      attr: {
        d: "M16 18h.01"
      },
      child: []
    }]
  })(t);
}
function Bit(t) {
  return Qt({
    tag: "svg",
    attr: {
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    },
    child: [{
      tag: "path",
      attr: {
        d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"
      },
      child: []
    }, {
      tag: "rect",
      attr: {
        width: "20",
        height: "14",
        x: "2",
        y: "6",
        rx: "2"
      },
      child: []
    }]
  })(t);
}
let Gt = (t, e) => {
  let a = React.forwardRef(({
    size: r = 24,
    absoluteStrokeWidth: n,
    className: o,
    ...s
  }, i) => React.createElement(t, {
    size: r,
    className: ("lucide lucide-" + e.toLowerCase() + " " + (o || "")).trim(),
    ref: i,
    ...s
  }));
  return a.displayName = e, a;
};
let Zx = Gt(Eit, "CalendarDays");
let Ce = Gt(Ait, "Check");
let Bn = Gt(wit, "ChevronDown");
let Re = Gt(yit, "ChevronLeft");
let He = Gt(kit, "ChevronRight");
let ZP = Gt(vit, "ChevronUp");
let vU = Gt(bit, "ChevronsUpDown");
let as = Gt(Fst, "Download");
let qm = Gt(Cst, "FileUp");
let lE = Gt(nst, "GraduationCap");
let Ym = Gt(Vot, "Inbox");
let Km = Gt(Fot, "Info");
let Ca = Gt(Sot, "Loader2");
let pE = Gt(kot, "Maximize2");
let Qo = Gt(dot, "Mic");
let Klt = Gt(cot, "Minimize2");
let Hu = Gt(lot, "Minus");
let na = Gt(Wnt, "Plus");
let yr = Gt(ynt, "Search");
let xi = Gt(snt, "SlidersHorizontal");
let $a = Gt(ant, "Sparkles");
let Ji = Gt(Zrt, "Star");
let Un = Gt(Ert, "Upload");
let _h = Gt(vrt, "Wand2");
let Xt = Gt(mrt, "X");
let yct = Gt(Bit, "Briefcase");
let uLt = 3600 * 1e3;
let PE = new Map();
function MC(t) {
  let e = PE.get(t);
  if (e) {
    if (Date.now() - e.at > uLt) {
      PE.delete(t);
      return;
    }
    return e;
  }
}
function SC(t, e) {
  let a = PE.get(t);
  PE.set(t, {
    at: Date.now(),
    top: 0,
    ...(a || {}),
    ...e
  });
}
let pLt = "text-[15px] leading-[1.75] font-sans";
let ExpandedEditor = ({
  value: t,
  placeholder: e,
  readOnly: a,
  maxLength: r,
  onChange: n,
  onClose: o,
  memKey: s
}) => {
  let i = React.useRef(null),
    l = React.useRef(null),
    [c, d] = React.useState(""),
    [u, p] = React.useState(0),
    m = React.useMemo(() => {
      let w = c.trim() ? c : "";
      if (!w) return [];
      let S = t.toLowerCase(),
        L = w.toLowerCase(),
        M = [],
        T = S.indexOf(L);
      for (; T !== -1 && M.length < 2e3;) M.push(T), T = S.indexOf(L, T + Math.max(1, L.length));
      return M;
    }, [c, t]),
    f = c.length > 0,
    h = f && m.length === 0;
  React.useEffect(() => {
    p(0);
  }, [c]);
  let x = m.length ? Math.min(u, m.length - 1) : -1,
    g = React.useCallback(() => {
      let w = i.current,
        S = l.current;
      if (!w || !S) return;
      let L = S.querySelector('[data-cur="1"]');
      L && (w.scrollTop = Math.max(0, L.offsetTop - w.clientHeight / 3), S.scrollTop = w.scrollTop);
    }, []);
  React.useLayoutEffect(() => {
    x >= 0 && g();
  }, [x, c, m.length, g]), React.useLayoutEffect(() => {
    if (!s) return;
    let w = i.current,
      S = MC(`full:${s}`);
    if (!w || !S) return;
    let L = t.length;
    try {
      w.setSelectionRange(Math.min(S.selStart ?? 0, L), Math.min(S.selEnd ?? 0, L));
    } catch {}
    let M = () => {
      w.scrollTop = S.top, l.current && (l.current.scrollTop = S.top);
    };
    M();
    let T = requestAnimationFrame(M);
    return () => cancelAnimationFrame(T);
  }, []);
  let y = () => {
      let w = i.current;
      !s || !w || SC(`full:${s}`, {
        top: w.scrollTop,
        selStart: w.selectionStart,
        selEnd: w.selectionEnd
      });
    },
    b = w => {
      m.length && p(S => (Math.min(S, m.length - 1) + w + m.length) % m.length);
    },
    k = React.useMemo(() => {
      if (!m.length) return null;
      let w = c.length,
        S = [],
        L = 0;
      return m.forEach((M, T) => {
        M > L && S.push(t.slice(L, M));
        let A = T === (m.length ? Math.min(u, m.length - 1) : -1);
        S.push(jsx("mark", {
          "data-cur": A ? "1" : void 0,
          style: {
            color: "transparent",
            background: A ? "rgba(250,204,21,0.95)" : "rgba(250,204,21,0.4)",
            borderRadius: 2
          },
          children: t.slice(M, M + w)
        }, M)), L = M + w;
      }), S.push(t.slice(L)), S;
    }, [m, u, c, t]);
  React.useEffect(() => {
    let w = S => {
      S.key === "Escape" && o();
    };
    return window.addEventListener("keydown", w), () => window.removeEventListener("keydown", w);
  }, [o]), React.useEffect(() => {
    let w = document.body.style.overflow;
    return document.body.style.overflow = "hidden", () => {
      document.body.style.overflow = w;
    };
  }, []);
  let N = `absolute inset-0 w-full h-full px-4 py-3 ${pLt} whitespace-pre-wrap break-words overflow-y-scroll m-0 border-0`;
  return (0, ReactDOM.createPortal)(jsxs("div", {
    className: "fixed inset-0 z-[10000] flex flex-col bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100",
    style: {
      paddingTop: "env(safe-area-inset-top, 0px)",
      paddingBottom: "env(safe-area-inset-bottom, 0px)"
    },
    onClick: w => w.stopPropagation(),
    children: [jsxs("div", {
      className: "shrink-0 flex items-center gap-2 px-3 py-2 border-b border-neutral-200 dark:border-neutral-800",
      children: [jsxs("div", {
        className: "flex-1 min-w-0 flex items-center gap-2 h-9 px-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus-within:border-black dark:focus-within:border-white",
        children: [jsx(yr, {
          className: "w-4 h-4 shrink-0 text-neutral-400"
        }), jsx("input", {
          value: c,
          onChange: w => d(w.target.value),
          onKeyDown: w => {
            w.key === "Enter" && (w.preventDefault(), b(w.shiftKey ? -1 : 1));
          },
          placeholder: "搜索",
          className: "flex-1 min-w-0 bg-transparent outline-none text-[14px] text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400"
        }), f && jsx("span", {
          className: `shrink-0 text-[11px] tabular-nums ${h ? "text-red-500" : "text-neutral-500"}`,
          children: h ? "搜索不到" : `${x + 1}/${m.length}`
        })]
      }), jsx("button", {
        type: "button",
        onClick: () => b(-1),
        disabled: !m.length,
        "aria-label": "上一个",
        className: "p-2 rounded-lg text-neutral-500 disabled:opacity-30 cursor-pointer",
        children: jsx(ZP, {
          className: "w-4 h-4"
        })
      }), jsx("button", {
        type: "button",
        onClick: () => b(1),
        disabled: !m.length,
        "aria-label": "下一个",
        className: "p-2 rounded-lg text-neutral-500 disabled:opacity-30 cursor-pointer",
        children: jsx(Bn, {
          className: "w-4 h-4"
        })
      }), jsx("button", {
        type: "button",
        onClick: o,
        "aria-label": "收起",
        className: "p-2 rounded-lg text-neutral-700 dark:text-neutral-200 cursor-pointer",
        children: jsx(Klt, {
          className: "w-4 h-4"
        })
      })]
    }), jsxs("div", {
      className: "relative flex-1 min-h-0",
      children: [jsx("div", {
        ref: l,
        "aria-hidden": !0,
        className: `${N} pointer-events-none select-none`,
        style: {
          color: "transparent"
        },
        children: k
      }), jsx("textarea", {
        ref: i,
        value: t,
        onChange: n,
        readOnly: a,
        maxLength: r,
        placeholder: e,
        onScroll: w => {
          l.current && (l.current.scrollTop = w.currentTarget.scrollTop), y();
        },
        onSelect: y,
        className: `${N} resize-none bg-transparent outline-none text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400`
      })]
    })]
  }), portal);
};
let ExpandableTextarea = React.forwardRef(function ({
  wrapperClassName: e = "",
  className: a = "",
  noExpand: r = !1,
  ...n
}, o) {
  let s = n.id || n.name || ((n.placeholder || "").trim().slice(0, 48) ? `ph:${(n.placeholder || "").trim().slice(0, 48)}` : ""),
    [i, l] = React.useState(() => !!s && !!MC(`open:${s}`)?.open),
    c = g => {
      l(g), s && SC(`open:${s}`, {
        open: g
      });
    },
    d = React.useRef(null),
    u = g => {
      d.current = g, typeof o == "function" ? o(g) : o && (o.current = g);
    };
  React.useLayoutEffect(() => {
    let g = d.current,
      y = s ? MC(`inline:${s}`) : void 0;
    if (!g || !y) return;
    let b = g.value.length;
    try {
      g.setSelectionRange(Math.min(y.selStart ?? 0, b), Math.min(y.selEnd ?? 0, b));
    } catch {}
    let k = () => {
      g.scrollTop = y.top;
    };
    k();
    let C = requestAnimationFrame(k);
    return () => cancelAnimationFrame(C);
  }, []);
  let p = () => {
      let g = d.current;
      !s || !g || SC(`inline:${s}`, {
        top: g.scrollTop,
        selStart: g.selectionStart,
        selEnd: g.selectionEnd
      });
    },
    m = a || "",
    f = /\bflex-1\b/.test(m) ? "flex-1 min-h-0 flex flex-col" : "",
    h = /\bh-full\b/.test(m) ? "h-full" : "",
    x = typeof n.value == "string" ? n.value : n.value == null ? "" : String(n.value);
  return jsxs("div", {
    className: `relative w-full ${f} ${h} ${e}`,
    children: [jsx("textarea", {
      ref: u,
      ...n,
      onScroll: g => {
        p(), n.onScroll?.(g);
      },
      onSelect: g => {
        p(), n.onSelect?.(g);
      },
      onBlur: g => {
        p(), n.onBlur?.(g);
      },
      className: r ? m : `${m} pr-9`
    }), !r && jsx("button", {
      type: "button",
      tabIndex: -1,
      "aria-label": "放大",
      onMouseDown: g => g.preventDefault(),
      onClick: g => {
        g.stopPropagation(), c(!0);
      },
      className: "absolute top-1.5 right-1.5 z-[1] w-6 h-6 rounded-md flex items-center justify-center text-neutral-400 hover:text-black dark:hover:text-white bg-white/70 dark:bg-neutral-900/70 backdrop-blur-sm cursor-pointer",
      children: jsx(pE, {
        className: "w-3.5 h-3.5"
      })
    }), i && jsx(ExpandedEditor, {
      value: x,
      placeholder: n.placeholder,
      readOnly: n.readOnly,
      maxLength: n.maxLength,
      onChange: n.onChange,
      onClose: () => c(!1),
      memKey: s || void 0
    })]
  });
});
function GT(t, e) {
  let a = React.useRef(e);
  a.current = e, React.useEffect(() => {
    let r = t.current;
    if (!r) return;
    let n = !1,
      o = 1,
      s = "",
      i = (y, b) => {
        let k = r.getBoundingClientRect();
        return {
          cx: (y.clientX + b.clientX) / 2 - k.left,
          cy: (y.clientY + b.clientY) / 2 - k.top
        };
      },
      l = (y, b) => Math.max(1, Math.hypot(y.clientX - b.clientX, y.clientY - b.clientY)),
      c = (y, b) => {
        n = !0, s = r.style.overflowY, r.style.overflowY = "hidden", a.current.start(y, b);
      },
      d = () => {
        n && (n = !1, r.style.overflowY = s, a.current.end());
      },
      u = y => {
        if (y.touches.length === 2 && !n) {
          let [b, k] = [y.touches[0], y.touches[1]];
          o = l(b, k);
          let C = i(b, k);
          c(C.cx, C.cy);
        }
      },
      p = y => {
        if (n && y.touches.length >= 2) {
          y.cancelable && y.preventDefault();
          let [b, k] = [y.touches[0], y.touches[1]],
            C = i(b, k);
          a.current.move(l(b, k) / o, C.cx, C.cy);
        }
      },
      m = y => {
        n && y.touches.length < 2 && d();
      },
      f = y => {
        y.preventDefault();
      },
      h = 1,
      x = 0,
      g = y => {
        if (!y.ctrlKey) return;
        y.preventDefault();
        let b = r.getBoundingClientRect(),
          k = y.clientX - b.left,
          C = y.clientY - b.top;
        n || (h = 1, c(k, C)), h *= Math.exp(-y.deltaY * .012), a.current.move(h, k, C), window.clearTimeout(x), x = window.setTimeout(d, 160);
      };
    return r.addEventListener("touchstart", u, {
      passive: !0
    }), r.addEventListener("touchmove", p, {
      passive: !1
    }), r.addEventListener("touchend", m, {
      passive: !0
    }), r.addEventListener("touchcancel", m, {
      passive: !0
    }), r.addEventListener("gesturestart", f), r.addEventListener("gesturechange", f), r.addEventListener("wheel", g, {
      passive: !1
    }), () => {
      r.removeEventListener("touchstart", u), r.removeEventListener("touchmove", p), r.removeEventListener("touchend", m), r.removeEventListener("touchcancel", m), r.removeEventListener("gesturestart", f), r.removeEventListener("gesturechange", f), r.removeEventListener("wheel", g), window.clearTimeout(x), n && (r.style.overflowY = s);
    };
  }, [t]);
}
let scheduleKey = "schedule";
let defaultSchedule = {
  cals: [{
    id: "main",
    name: "日程",
    color: "#ff3b30",
    on: !0,
    group: "mine"
  }, {
    id: "work",
    name: "工作",
    color: "#ff9500",
    on: !0,
    group: "mine"
  }, {
    id: "life",
    name: "生活",
    color: "#34c759",
    on: !0,
    group: "mine"
  }, {
    id: "bday",
    name: "生日",
    color: "#af52de",
    on: !0,
    group: "mine"
  }, {
    id: "hol",
    name: "中国大陆节假日",
    color: "#c084fc",
    on: !0,
    group: "other",
    sub: "已订阅",
    system: !0
  }],
  events: [],
  viewMode: "compact"
};
let systemCalendars = [{
  id: "course",
  name: "课程表",
  color: "#14b8a6",
  on: !0,
  group: "other",
  system: !0
}, {
  id: "rem",
  name: "计划的提醒事项",
  color: "#3b82f6",
  on: !0,
  group: "other",
  system: !0
}];
function normalizeCalendars(t) {
  return t.map(e => ({
    ...e,
    group: e.group || (e.id === "hol" ? "other" : "mine")
  }));
}
function withSystemCalendars(t) {
  let e = normalizeCalendars(t.cals);
  for (let a of systemCalendars) e.some(r => r.id === a.id) || e.push({
    ...a
  });
  return {
    ...t,
    cals: e
  };
}
function loadSchedule() {
  try {
    let t = readCalendar(scheduleKey);
    if (t && Array.isArray(t.cals)) return withSystemCalendars({
      ...defaultSchedule,
      ...t
    });
  } catch {}
  return withSystemCalendars(defaultSchedule);
}
function saveSchedule(t) {
  saveCalendar(scheduleKey, t);
}
let sameDay = (t, e) => t.getFullYear() === e.getFullYear() && t.getMonth() === e.getMonth() && t.getDate() === e.getDate();
let startOfDay = t => new Date(t.getFullYear(), t.getMonth(), t.getDate());
let addDays = (t, e) => new Date(t.getFullYear(), t.getMonth(), t.getDate() + e);
let kp = t => String(t).padStart(2, "0");
let cm = t => {
  let e = new Date(t);
  return `${kp(e.getHours())}:${kp(e.getMinutes())}`;
};
let $Dt = ["", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
let Cq = t => `${$Dt[t + 1]}月`;
let pyt = (() => {
  try {
    return new Intl.DateTimeFormat("zh-u-ca-chinese", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  } catch {
    return null;
  }
})();
let gyt = ["", "初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
let _Dt = {
  子: "鼠",
  丑: "牛",
  寅: "虎",
  卯: "兔",
  辰: "龙",
  巳: "蛇",
  午: "马",
  未: "羊",
  申: "猴",
  酉: "鸡",
  戌: "狗",
  亥: "猪"
};
let Aq = new Map();
function lunarDate(t) {
  if (!pyt) return null;
  let e = t.getFullYear() * 1e4 + (t.getMonth() + 1) * 100 + t.getDate();
  if (Aq.has(e)) return Aq.get(e);
  let a = null;
  try {
    let r = pyt.formatToParts(t),
      n = (r.find(i => i.type === "month")?.value || "").replace("十一月", "冬月").replace("十二月", "腊月"),
      o = r.find(i => i.type === "yearName")?.value || "",
      s = parseInt(r.find(i => i.type === "day")?.value || "0", 10);
    s && n && (n.endsWith("月") || (n += "月"), a = {
      m: n,
      d: s,
      text: s === 1 ? n : gyt[s],
      first: s === 1,
      yearName: o
    });
  } catch {}
  return Aq.set(e, a), a;
}
function lunarLabel(t) {
  let e = lunarDate(t);
  return e ? `${e.yearName ? e.yearName + "年" : ""}${e.m}${gyt[e.d]}` : "";
}
function lunarYear(t) {
  let a = lunarDate(new Date(t, 6, 1))?.yearName || "";
  return a ? `${a}${_Dt[a.slice(1)] || ""}年` : "";
}
let tjt = ["小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪", "冬至"];
let ejt = [5.4055, 20.12, 3.87, 18.73, 5.63, 20.646, 4.81, 20.1, 5.52, 21.04, 5.678, 21.37, 7.108, 22.83, 7.5, 23.13, 7.646, 23.042, 8.318, 23.438, 7.438, 22.36, 7.18, 21.94];
function solarTerm(t) {
  let e = t.getFullYear(),
    a = t.getMonth(),
    r = e % 100;
  for (let n of [a * 2, a * 2 + 1]) {
    let o = Math.floor(r * .2422 + ejt[n]) - Math.floor((r - (n < 2 ? 1 : 0)) / 4);
    if (e === 2026 && n === 23 && (o = 22), o === t.getDate()) return tjt[n];
  }
  return null;
}
let rjt = {
  "1-1": "元旦",
  "2-14": "情人节",
  "3-8": "妇女节",
  "3-12": "植树节",
  "5-1": "劳动节",
  "5-4": "青年节",
  "6-1": "儿童节",
  "7-1": "建党节",
  "8-1": "建军节",
  "9-10": "教师节",
  "10-1": "国庆节",
  "12-25": "圣诞节"
};
let njt = {
  正月1: "春节",
  正月15: "元宵节",
  二月2: "龙抬头",
  五月5: "端午节",
  七月7: "七夕",
  七月15: "中元节",
  八月15: "中秋节",
  九月9: "重阳节",
  腊月8: "腊八节",
  腊月23: "小年"
};
let myt = (t, e, a, r) => {
  let n = new Date(t, e, 1).getDay();
  return 1 + (a - n + 7) % 7 + (r - 1) * 7;
};
function holidays(t) {
  let e = [],
    a = t.getMonth(),
    r = t.getDate(),
    n = rjt[`${a + 1}-${r}`];
  n && e.push({
    title: n,
    kind: "fest"
  }), a === 4 && r === myt(t.getFullYear(), 4, 0, 2) && e.push({
    title: "母亲节",
    kind: "fest"
  }), a === 5 && r === myt(t.getFullYear(), 5, 0, 3) && e.push({
    title: "父亲节",
    kind: "fest"
  });
  let o = lunarDate(t);
  if (o) {
    let i = njt[`${o.m}${o.d}`];
    if (i) e.push({
      title: i,
      kind: "fest"
    });else if (o.m === "腊月" && o.d >= 29) {
      let l = lunarDate(addDays(t, 1));
      l && l.first && l.m === "正月" && e.push({
        title: "除夕",
        kind: "fest"
      });
    }
  }
  let s = solarTerm(t);
  return s && e.push({
    title: s,
    kind: "term"
  }), e;
}
function holidayEvents(t, e) {
  if (!t.find(r => r.id === "hol")?.on) return [];
  let a = startOfDay(e).getTime();
  return holidays(e).map(r => ({
    id: `hol-${a}-${r.title}`,
    title: r.title,
    allDay: !0,
    start: a,
    end: a,
    calId: "hol",
    repeat: "none",
    readonly: !0,
    star: !0
  }));
}
let courseKey = "courses";
let defaultPeriods = [{
  s: "08:00",
  e: "08:45"
}, {
  s: "08:55",
  e: "09:40"
}, {
  s: "10:00",
  e: "10:45"
}, {
  s: "10:55",
  e: "11:40"
}, {
  s: "14:00",
  e: "14:45"
}, {
  s: "14:55",
  e: "15:40"
}, {
  s: "16:00",
  e: "16:45"
}, {
  s: "16:55",
  e: "17:40"
}, {
  s: "19:00",
  e: "19:45"
}, {
  s: "19:55",
  e: "20:40"
}, {
  s: "20:50",
  e: "21:35"
}, {
  s: "21:45",
  e: "22:30"
}];
let oN = ["#f87171", "#fb923c", "#fbbf24", "#a3e635", "#34d399", "#2dd4bf", "#38bdf8", "#818cf8", "#c084fc", "#f472b6", "#94a3b8", "#fb7185"];
let KT = ["", "周一", "周二", "周三", "周四", "周五", "周六", "周日"];
let JT = t => `${t.getFullYear()}-${kp(t.getMonth() + 1)}-${kp(t.getDate())}`;
let sjt = t => {
  let e = t.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
  return e ? new Date(+e[1], +e[2] - 1, +e[3]) : new Date();
};
let $g = t => {
  let e = startOfDay(t);
  return addDays(e, -((e.getDay() + 6) % 7));
};
let sN = (t, e) => Array.from({
  length: Math.max(0, e - t + 1)
}, (a, r) => t + r);
function kyt() {
  return {
    startDate: JT($g(new Date())),
    totalWeeks: 20,
    periods: defaultPeriods.map(t => ({
      ...t
    })),
    courses: []
  };
}
function loadCourses() {
  try {
    let t = readCalendar(courseKey);
    if (t && Array.isArray(t.courses)) {
      let e = kyt();
      return {
        startDate: typeof t.startDate == "string" ? t.startDate : e.startDate,
        totalWeeks: Math.max(1, Math.min(60, Number(t.totalWeeks) || 20)),
        periods: Array.isArray(t.periods) && t.periods.length ? t.periods : e.periods,
        courses: t.courses
      };
    }
  } catch {}
  return kyt();
}
function saveCourses(t) {
  saveCalendar(courseKey, t);
  window.dispatchEvent(new CustomEvent("u2:calendar-courses", {
    detail: t
  }));
}
function semesterWeek(t, e) {
  let a = $g(sjt(t.startDate)).getTime(),
    r = $g(e).getTime();
  return Math.round((r - a) / (7 * 864e5)) + 1;
}
function Pq(t) {
  let e = 0;
  for (let a of t) e = e * 31 + a.charCodeAt(0) >>> 0;
  return oN[e % oN.length];
}
let Zg = t => {
  let [e, a] = t.split(":").map(Number);
  return (e || 0) * 60 + (a || 0);
};
function coursesOnDay(t, e) {
  let a = semesterWeek(t, e);
  if (a < 1) return [];
  let r = e.getDay() === 0 ? 7 : e.getDay(),
    n = startOfDay(e).getTime(),
    o = [];
  for (let s of t.courses) {
    if (s.weekday !== r || !s.weeks.includes(a)) continue;
    let i = t.periods[s.start - 1],
      l = t.periods[s.end - 1] || i;
    !i || !l || o.push({
      course: s,
      start: n + Zg(i.s) * 6e4,
      end: n + Zg(l.e) * 6e4
    });
  }
  return o.sort((s, i) => s.start - i.start);
}
let ZT = t => {
  if (!t.length) return "";
  let e = [...new Set(t)].sort((i, l) => i - l),
    a = e.length > 1 && e.every(i => i % 2 === 1) && e.length >= 3,
    r = e.length > 1 && e.every(i => i % 2 === 0) && e.length >= 3;
  if (a || r) return `${e[0]}-${e[e.length - 1]}周(${a ? "单" : "双"})`;
  let n = [],
    o = e[0],
    s = e[0];
  for (let i = 1; i <= e.length; i++) {
    if (e[i] === s + 1) {
      s = e[i];
      continue;
    }
    n.push(o === s ? `${o}` : `${o}-${s}`), o = s = e[i];
  }
  return `${n.join(",")}周`;
};
function lN(t, e = 20) {
  let a = /单/.test(t || ""),
    r = /双/.test(t || ""),
    n = String(t || "").replace(/[单双]/g, "").replace(/[^0-9,，、;；\-~—–]/g, ""),
    o = new Set();
  for (let i of n.split(/[,，、;；]/)) {
    if (!i) continue;
    let l = i.match(/^(\d+)[-~—–](\d+)$/);
    l ? sN(+l[1], +l[2]).forEach(c => o.add(c)) : /^\d+$/.test(i) && o.add(+i);
  }
  let s = [...o].filter(i => i >= 1 && i <= 99).sort((i, l) => i - l);
  return s.length || (s = sN(1, e)), a && !r && (s = s.filter(i => i % 2 === 1)), r && !a && (s = s.filter(i => i % 2 === 0)), s;
}
let yyt = {
  一: 1,
  二: 2,
  三: 3,
  四: 4,
  五: 5,
  六: 6,
  日: 7,
  天: 7,
  末: 6
};
function $T(t) {
  let e = String(t || "").trim(),
    a = e.match(/(?:周|星期|礼拜)\s*([一二三四五六日天])/);
  if (a) return yyt[a[1]];
  if (/^[1-7]$/.test(e)) return +e;
  if (/^[一二三四五六日天]$/.test(e)) return yyt[e];
  let r = e.toLowerCase().slice(0, 3),
    n = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"].indexOf(r);
  return n >= 0 ? n + 1 : 0;
}
let ijt = 0;
let Myt = () => `c-${Date.now().toString(36)}${(ijt++).toString(36)}${Math.random().toString(36).slice(2, 4)}`;
let YT = (t, e) => String(t ?? "").trim().slice(0, e);
function D7(t, e) {
  let a = t.weekday || 0,
    r = Math.round(Number(t.start) || 0),
    n = Math.round(Number(t.end) || 0);
  return !t.name.trim() || a < 1 || a > 7 || r < 1 ? null : ((!n || n < r) && (n = r), {
    id: Myt(),
    name: YT(t.name, 30),
    teacher: YT(t.teacher, 20) || void 0,
    room: YT(t.room, 30) || void 0,
    weekday: a,
    start: r,
    end: Math.min(n, 20),
    weeks: t.weeks && t.weeks.length ? t.weeks : sN(1, e),
    color: t.color || Pq(t.name),
    note: YT(t.note, 80) || void 0
  });
}
function parseCourseJson(t, e = 20) {
  let a;
  try {
    a = JSON.parse(t);
  } catch {
    return null;
  }
  let r = Array.isArray(a) ? a : Array.isArray(a?.courses) ? a.courses : [];
  if (!r.length) return null;
  let n = r.map(o => D7({
    name: String(o.name ?? o.title ?? o.courseName ?? ""),
    teacher: o.teacher,
    room: o.room ?? o.location ?? o.address,
    note: o.note,
    weekday: typeof o.weekday == "number" ? o.weekday : $T(String(o.weekday ?? o.day ?? "")),
    start: o.start ?? o.startNode ?? o.startPeriod,
    end: o.end ?? o.endNode ?? o.endPeriod ?? (o.step ? Number(o.startNode ?? o.start) + Number(o.step) - 1 : void 0),
    weeks: Array.isArray(o.weeks) ? o.weeks.map(Number).filter(Boolean) : lN(String(o.weeks ?? ""), e),
    color: typeof o.color == "string" && /^#[0-9a-f]{6}$/i.test(o.color) ? o.color : void 0
  }, e)).filter(Boolean);
  return n.length ? {
    courses: n,
    periods: Array.isArray(a?.periods) && a.periods.length ? a.periods.filter(o => o?.s && o?.e) : void 0,
    startDate: typeof a?.startDate == "string" ? a.startDate : void 0,
    totalWeeks: Number(a?.totalWeeks) || void 0
  } : null;
}
function wyt(t, e) {
  let a = [],
    r = "",
    n = !1;
  for (let o = 0; o < t.length; o++) {
    let s = t[o];
    n ? s === '"' && t[o + 1] === '"' ? (r += '"', o++) : s === '"' ? n = !1 : r += s : s === '"' ? n = !0 : s === e ? (a.push(r), r = "") : r += s;
  }
  return a.push(r), a.map(o => o.trim());
}
function parseCourseCsv(t, e = 20) {
  let a = t.replace(/^﻿/, "").split(/\r?\n/).filter(h => h.trim());
  if (a.length < 2) return null;
  let r = a[0].includes("	") ? "	" : a[0].includes(",") ? "," : a[0].includes("，") ? "，" : ";",
    n = wyt(a[0], r).map(h => h.toLowerCase()),
    o = (...h) => n.findIndex(x => h.some(g => x.includes(g))),
    s = o("课程名", "课程", "名称", "name", "title", "subject"),
    i = o("星期", "周几", "上课日", "weekday", "day"),
    l = o("开始节", "起始节", "开始", "start"),
    c = o("结束节", "终止节", "结束", "end"),
    d = o("节次", "节数", "节"),
    u = o("周数", "周次", "上课周", "weeks", "week"),
    p = o("教室", "地点", "位置", "room", "location", "place"),
    m = o("教师", "老师", "任课", "teacher");
  if (s < 0 || i < 0) return null;
  let f = [];
  for (let h of a.slice(1)) {
    let x = wyt(h, r),
      g = l >= 0 ? parseInt(x[l], 10) : 0,
      y = c >= 0 ? parseInt(x[c], 10) : 0;
    if ((!g || isNaN(g)) && d >= 0) {
      let k = (x[d] || "").match(/(\d+)\s*[-~—–]?\s*(\d+)?/);
      k && (g = +k[1], y = k[2] ? +k[2] : +k[1]);
    }
    let b = D7({
      name: x[s] || "",
      weekday: $T(x[i] || ""),
      start: g,
      end: y,
      weeks: u >= 0 ? lN(x[u] || "", e) : void 0,
      room: p >= 0 ? x[p] : void 0,
      teacher: m >= 0 ? x[m] : void 0
    }, e);
    b && f.push(b);
  }
  return f.length ? {
    courses: f
  } : null;
}
let cjt = t => t.replace(/\r?\n[ \t]/g, "");
let Mq = t => {
  let e = t.match(/(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?)?(Z)?/);
  return e ? e[7] ? new Date(Date.UTC(+e[1], +e[2] - 1, +e[3], +(e[4] || 0), +(e[5] || 0), 0)) : new Date(+e[1], +e[2] - 1, +e[3], +(e[4] || 0), +(e[5] || 0)) : null;
};
let Sq = t => t.replace(/\\n/gi, " ").replace(/\\([,;\\])/g, "$1").trim();
function parseCourseIcs(t, e) {
  let r = cjt(t).split(/BEGIN:VEVENT/i).slice(1).map(g => g.split(/END:VEVENT/i)[0]);
  if (!r.length) return null;
  let n = [];
  for (let g of r) {
    let y = D => {
        let j = g.match(new RegExp(`^${D}[^:\\n]*:(.*)$`, "im"));
        return j ? j[1].trim() : "";
      },
      b = Mq(y("DTSTART")),
      k = Mq(y("DTEND")) || (b ? new Date(b.getTime() + 45 * 6e4) : null),
      C = Sq(y("SUMMARY"));
    if (!b || !k || !C) continue;
    let N = y("RRULE"),
      w = /FREQ=WEEKLY/i.test(N),
      S = parseInt(N.match(/INTERVAL=(\d+)/i)?.[1] || "1", 10) || 1,
      L = parseInt(N.match(/COUNT=(\d+)/i)?.[1] || "0", 10),
      M = N.match(/UNTIL=([0-9TZ]+)/i)?.[1],
      A = Sq(y("DESCRIPTION")).match(/(?:教师|老师|任课教师|teacher)[:：]\s*([^\s,，;；]+)/i);
    n.push({
      name: C,
      room: Sq(y("LOCATION")) || void 0,
      teacher: A?.[1],
      s: b,
      e: k,
      interval: S,
      count: L,
      until: M && Mq(M) || void 0,
      weekly: w
    });
  }
  if (!n.length) return null;
  let o = g => `${kp(g.getHours())}:${kp(g.getMinutes())}`,
    s = (g, y) => Math.abs(Zg(g) - Zg(y)) <= 6,
    i = n.every(g => e.periods.some(y => s(y.s, o(g.s))) && e.periods.some(y => s(y.e, o(g.e)))),
    l = e.periods;
  if (!i) {
    let g = new Map();
    n.forEach(y => g.set(`${o(y.s)}-${o(y.e)}`, {
      s: o(y.s),
      e: o(y.e)
    })), l = [...g.values()].sort((y, b) => Zg(y.s) - Zg(b.s));
  }
  let c = g => {
      let y = 0,
        b = 1e9;
      return l.forEach((k, C) => {
        let N = Math.abs(Zg(k.s) - Zg(g));
        N < b && (b = N, y = C);
      }), y + 1;
    },
    d = g => {
      let y = 0,
        b = 1e9;
      return l.forEach((k, C) => {
        let N = Math.abs(Zg(k.e) - Zg(g));
        N < b && (b = N, y = C);
      }), y + 1;
    },
    u = n.reduce((g, y) => y.s < g ? y.s : g, n[0].s),
    p = $g(u),
    m = g => Math.round(($g(g).getTime() - p.getTime()) / (7 * 864e5)) + 1,
    f = new Map();
  for (let g of n) {
    let y = g.s.getDay() === 0 ? 7 : g.s.getDay(),
      b = m(g.s),
      k = [];
    if (g.weekly) {
      let S = g.count || (g.until ? Math.floor(($g(g.until).getTime() - $g(g.s).getTime()) / 6048e5 / g.interval) + 1 : 16);
      for (let L = 0; L < Math.min(S, 60); L++) k.push(b + L * g.interval);
    } else k.push(b);
    let C = `${g.name}|${y}|${o(g.s)}|${o(g.e)}|${g.room || ""}`,
      N = f.get(C);
    if (N) {
      N.weeks = [...new Set([...N.weeks, ...k])].sort((S, L) => S - L);
      continue;
    }
    let w = D7({
      name: g.name,
      teacher: g.teacher,
      room: g.room,
      weekday: y,
      start: c(o(g.s)),
      end: d(o(g.e)),
      weeks: k
    }, 20);
    w && f.set(C, w);
  }
  let h = [...f.values()];
  if (!h.length) return null;
  let x = Math.max(...h.flatMap(g => g.weeks), 1);
  return {
    courses: h,
    periods: i ? void 0 : l,
    startDate: JT(p),
    totalWeeks: Math.max(e.totalWeeks, x)
  };
}
function parseCourseText(t, e = 20) {
  let a = [],
    r = t.split(/\r?\n/).map(n => n.trim()).filter(Boolean);
  for (let n of r) {
    let o = n,
      s = $T((o.match(/(?:周|星期|礼拜)[一二三四五六日天]/) || [""])[0]);
    if (!s) continue;
    o = o.replace(/(?:周|星期|礼拜)[一二三四五六日天]/, " ");
    let i = 0,
      l = 0,
      c = o.match(/(?:第\s*)?(\d{1,2})\s*(?:[-~—–到至]\s*(\d{1,2}))?\s*节/);
    if (c && (i = +c[1], l = c[2] ? +c[2] : +c[1], o = o.replace(c[0], " ")), !i) continue;
    let d,
      u = o.match(/(?:第\s*)?(\d[\d,，、\-~—–]*)\s*周\s*(?:[(（]?\s*([单双])\s*周?[)）]?)?/);
    u && (d = lN(`${u[1]}周${u[2] || ""}`, e), o = o.replace(u[0], " "));
    let p,
      m = o.match(/(?:教师|老师|任课教师|任课)[:：]?\s*([^\s,，;；]{2,6})/) || o.match(/([^\s,，;；]{2,4})\s*(?:老师|教授|讲师)/);
    m && (p = m[1], o = o.replace(m[0], " "));
    let f,
      h = o.match(/(?:教室|地点|@)[:：]?\s*([^\s,，;；]+)/) || o.match(/([A-Za-z]?[一-龥A-Za-z]*\d+[一-龥A-Za-z0-9\-]*(?:楼|室|馆|厅)?[一-龥A-Za-z0-9\-]*)/);
    h && /\d/.test(h[1]) && (f = h[1], o = o.replace(h[0], " "));
    let x = o.replace(/[|｜,，;；/、:：@()（）\[\]]+/g, " ").replace(/\s+/g, " ").trim().split(" ")[0],
      g = D7({
        name: x || "",
        weekday: s,
        start: i,
        end: l,
        weeks: d,
        room: f,
        teacher: p
      }, e);
    g && a.push(g);
  }
  return a.length ? {
    courses: a
  } : null;
}
async function parseCoursesWithAI(t, e, a) {
  let r = a.periods.map((c, d) => `第${d + 1}节 ${c.s}-${c.e}`).join("；"),
    o = (await recognizeCourses(t, "你是课程表整理助手，只输出一个 JSON 对象，不要解释、不要代码块标记。", `下面是用户从教务系统 / 课表 App 复制出来的课程表文字。请把里面每一门课、每一个上课时段整理成 JSON。

节次时间表（供你把具体时间换算成“第几节”）：${r}

课表原文：
${e.slice(0, 9e3)}

要求：
- 同一门课在不同星期 / 不同节次 / 不同周次上课，要拆成多条。
- weekday：1=周一 … 7=周日；start / end：起止节次（整数）；weeks：上课周次字符串，如 "1-16"、"1-16(单)"、"2,4,6-10"，不知道就写 "1-${a.totalWeeks}"。
- 只写原文里有的信息，教室、老师没有就留空，不要编造。
格式：{"courses":[{"name":"","teacher":"","room":"","weekday":1,"start":1,"end":2,"weeks":"1-16"}]}`, 4e3)).match(/\{[\s\S]*\}/);
  if (!o) throw new Error("没有识别出课程，换个格式或手动添加试试");
  let s = JSON.parse(o[0]),
    l = (Array.isArray(s?.courses) ? s.courses : []).map(c => D7({
      name: String(c?.name || ""),
      teacher: c?.teacher,
      room: c?.room,
      weekday: typeof c?.weekday == "number" ? c.weekday : $T(String(c?.weekday ?? "")),
      start: c?.start,
      end: c?.end,
      weeks: lN(String(c?.weeks ?? ""), a.totalWeeks)
    }, a.totalWeeks)).filter(Boolean);
  if (!l.length) throw new Error("没有识别出课程，换个格式或手动添加试试");
  return {
    courses: l
  };
}
function parseCourseFile(t, e, a) {
  let r = t.toLowerCase().split(".").pop() || "";
  return r === "ics" || /BEGIN:VCALENDAR/i.test(e) ? parseCourseIcs(e, a) : r === "json" || /^\s*[\[{]/.test(e) ? parseCourseJson(e, a.totalWeeks) || null : r === "csv" || r === "tsv" ? parseCourseCsv(e, a.totalWeeks) : parseCourseCsv(e, a.totalWeeks) || parseCourseText(e, a.totalWeeks);
}
function serializeCourses(t) {
  return JSON.stringify({
    startDate: t.startDate,
    totalWeeks: t.totalWeeks,
    periods: t.periods,
    courses: t.courses.map(({
      id: e,
      ...a
    }) => a)
  }, null, 2);
}
function Pyt() {
  return Myt();
}
let red = "#ff3b30";
let buttonStyle = {
  WebkitUserSelect: "none",
  userSelect: "none",
  WebkitTouchCallout: "none",
  WebkitTapHighlightColor: "transparent"
};
let calendarStyles = `
.cal2{--bg:#fff;--fg:#0b0b0c;--mut:#8e8e93;--mut2:#b4b4ba;--line:rgba(60,60,67,.17);--glass:rgba(255,255,255,.74);--glassb:rgba(255,255,255,.7);--card:#fff;--sheet:#f2f2f7;--chip:#efeff4;--red:#ff3b30;--shadow:0 6px 26px rgba(0,0,0,.10);
  color:var(--fg);background:var(--bg);font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC","Helvetica Neue","Noto Sans SC",sans-serif;-webkit-font-smoothing:antialiased}
.dark .cal2{--bg:#000;--fg:#f5f5f7;--mut:#98989d;--mut2:#636366;--line:rgba(235,235,245,.17);--glass:rgba(44,44,46,.72);--glassb:rgba(255,255,255,.14);--card:#1c1c1e;--sheet:#000;--chip:#2c2c2e;--shadow:0 6px 26px rgba(0,0,0,.5)}
.cal2 .glass{background:var(--glass);-webkit-backdrop-filter:blur(24px) saturate(1.8);backdrop-filter:blur(24px) saturate(1.8);box-shadow:var(--shadow),inset 0 0 0 .6px var(--glassb)}
.cal2 button{-webkit-tap-highlight-color:transparent;font-family:inherit}
.cal2 button:active{opacity:.6}
.cal2 .num{font-weight:800;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.cal2 .noscroll{scrollbar-width:none;overflow-x:hidden;overflow-anchor:none;overscroll-behavior-x:none}.cal2 .noscroll::-webkit-scrollbar{display:none}
.cal2 input,.cal2 textarea,.cal2 select{font-family:inherit;color:inherit}
.cal2 .sheet-in{animation:calSheet .28s cubic-bezier(.2,.9,.3,1)}
.cal2 .fade-in{animation:calFade .2s ease-out}
.cal2 .pop-in{animation:calPop .18s ease-out;transform-origin:top right}
@keyframes calSheet{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
@keyframes calFade{from{opacity:0}to{opacity:1}}
@keyframes calPop{from{transform:scale(.92);opacity:0}to{transform:none;opacity:1}}
`;
let Glass = ({
  className: t = "",
  style: e,
  children: a
}) => jsx("div", {
  className: `glass rounded-full flex items-center ${t}`,
  style: e,
  children: a
});
let Switch = ({
  on: t,
  onChange: e
}) => jsxs("button", {
  type: "button",
  style: buttonStyle,
  onClick: () => e(!t),
  className: "relative shrink-0 cursor-pointer",
  "aria-pressed": t,
  children: [jsx("span", {
    className: "block rounded-full transition-colors",
    style: {
      width: 51,
      height: 31,
      background: t ? "#34c759" : "var(--chip)",
      boxShadow: t ? void 0 : "inset 0 0 0 1.5px var(--line)"
    }
  }), jsx("span", {
    className: "absolute top-[2px] rounded-full bg-white transition-all",
    style: {
      width: 27,
      height: 27,
      left: t ? 22 : 2,
      boxShadow: "0 2px 6px rgba(0,0,0,.25)"
    }
  })]
});
let ViewIcon = ({
  mode: t,
  size: e = 24,
  color: a = "currentColor"
}) => {
  let r = {
    fill: "none",
    stroke: a,
    strokeWidth: 2.3,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  return jsxs("svg", {
    width: e,
    height: e,
    viewBox: "0 0 24 24",
    children: [t === "compact" && jsx("rect", {
      x: "2.5",
      y: "8.5",
      width: "19",
      height: "7",
      rx: "3.5",
      ...r
    }), t === "stack" && jsxs(jsxRuntime.Fragment, {
      children: [jsx("rect", {
        x: "4",
        y: "3.5",
        width: "16",
        height: "7",
        rx: "3.5",
        ...r
      }), jsx("rect", {
        x: "4",
        y: "13.5",
        width: "16",
        height: "7",
        rx: "3.5",
        ...r
      })]
    }), t === "detail" && jsxs(jsxRuntime.Fragment, {
      children: [jsx("rect", {
        x: "3.5",
        y: "3.5",
        width: "17",
        height: "7.5",
        rx: "2.6",
        ...r
      }), jsx("rect", {
        x: "3.5",
        y: "13",
        width: "17",
        height: "7.5",
        rx: "2.6",
        ...r
      }), jsx("path", {
        d: "M7 7.3h6M7 16.8h6",
        ...r,
        strokeWidth: 2
      })]
    }), t === "list" && jsxs(jsxRuntime.Fragment, {
      children: [jsx("rect", {
        x: "3.5",
        y: "3.5",
        width: "17",
        height: "9",
        rx: "2.6",
        ...r
      }), jsx("path", {
        d: "M3.5 17h.01M8 17h12.5M3.5 21h.01M8 21h12.5",
        ...r
      })]
    })]
  });
};
let Iq = (t, e, a) => `color-mix(in srgb, ${t} ${e}%, ${a})`;
let z7 = ({
  title: t,
  color: e,
  star: a,
  time: r,
  done: n,
  reminder: o
}) => jsxs("div", {
  className: "flex items-center gap-[3px] rounded-full overflow-hidden",
  style: {
    height: 20,
    padding: a ? "0 6px 0 2px" : "0 6px",
    background: Iq(e, 24, "transparent"),
    color: Iq(e, 62, "#000"),
    opacity: n ? .5 : 1
  },
  children: [a && jsx("span", {
    className: "shrink-0 rounded-full flex items-center justify-center",
    style: {
      width: 15,
      height: 15,
      background: e
    },
    children: jsx(Ji, {
      size: 9,
      color: "#fff",
      fill: "#fff",
      strokeWidth: 0
    })
  }), o && jsx("span", {
    className: "shrink-0 rounded-full",
    style: {
      width: 9,
      height: 9,
      border: `1.6px solid ${e}`
    }
  }), jsxs("span", {
    className: "truncate text-[11.5px] font-bold leading-none",
    style: {
      textDecoration: n ? "line-through" : void 0
    },
    children: [r ? `${r} ` : "", t]
  })]
});
let hh = Iq;
let rD = ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#00c7be", "#32ade6", "#007aff", "#5856d6", "#af52de", "#ff2d55", "#a2845e", "#8e8e93"];
let aD = t => {
  let e = new Date(t);
  return `${e.getFullYear()}-${kp(e.getMonth() + 1)}-${kp(e.getDate())}`;
};
let cN = t => {
  let e = new Date(t);
  return `${kp(e.getHours())}:${kp(e.getMinutes())}`;
};
let Byt = (t, e) => {
  let a = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (!a) return null;
  let r = e.match(/(\d{1,2}):(\d{2})/);
  return new Date(+a[1], +a[2] - 1, +a[3], r ? +r[1] : 0, r ? +r[2] : 0).getTime();
};
let Tq = t => {
  let e = new Date(t);
  return `${e.getFullYear()}年${e.getMonth() + 1}月${e.getDate()}日`;
};
let Sheet = ({
  onClose: t,
  children: e,
  z: a = 50
}) => jsx("div", {
  className: "absolute inset-0 fade-in",
  style: {
    zIndex: a,
    background: "rgba(0,0,0,.32)"
  },
  onClick: t,
  children: jsx("div", {
    className: "sheet-in absolute left-0 right-0 bottom-0 overflow-y-auto noscroll",
    onClick: r => r.stopPropagation(),
    style: {
      top: "calc(var(--sa-t,env(safe-area-inset-top,0px)) + 18px)",
      background: "var(--sheet)",
      borderTopLeftRadius: 38,
      borderTopRightRadius: 38,
      boxShadow: "0 -8px 40px rgba(0,0,0,.18)"
    },
    children: e
  })
});
let RoundButton = ({
  onClick: t,
  children: e,
  disabled: a,
  tint: r
}) => jsx("button", {
  type: "button",
  style: {
    ...buttonStyle,
    width: 46,
    height: 46,
    background: r || "var(--card)",
    boxShadow: "0 2px 10px rgba(0,0,0,.10)",
    opacity: a ? .5 : 1
  },
  onClick: t,
  className: "glass rounded-full flex items-center justify-center cursor-pointer",
  children: e
});
let Es = ({
  children: t,
  className: e = ""
}) => jsx("div", {
  className: `mx-4 mt-4 overflow-hidden ${e}`,
  style: {
    background: "var(--card)",
    borderRadius: 28
  },
  children: t
});
let Field = ({
  label: t,
  children: e,
  last: a
}) => jsxs("div", {
  className: "flex items-center justify-between gap-3 mx-5",
  style: {
    minHeight: 56,
    borderBottom: a ? void 0 : "1px solid var(--line)"
  },
  children: [jsx("span", {
    className: "text-[17px] font-semibold shrink-0",
    children: t
  }), jsx("div", {
    className: "min-w-0 flex items-center justify-end gap-2",
    children: e
  })]
});
let fh = ({
  type: t,
  value: e,
  text: a,
  onChange: r
}) => jsxs("label", {
  className: "relative inline-flex items-center justify-center px-4 text-[17px] font-semibold cursor-pointer",
  style: {
    background: "var(--chip)",
    borderRadius: 14,
    height: 40
  },
  children: [a, jsx("input", {
    type: t,
    value: e,
    onChange: n => n.target.value && r(n.target.value),
    onClick: n => {
      try {
        n.currentTarget.showPicker?.();
      } catch {}
    },
    className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
    style: {
      colorScheme: "light dark"
    }
  })]
});
let _g = ({
  value: t,
  text: e,
  options: a,
  onChange: r
}) => jsxs("label", {
  className: "relative inline-flex items-center gap-1 cursor-pointer min-w-0",
  style: {
    color: "var(--mut)"
  },
  children: [jsx("span", {
    className: "text-[17px] font-medium truncate",
    children: e
  }), jsx(vU, {
    size: 18,
    strokeWidth: 2.4,
    className: "shrink-0"
  }), jsx("select", {
    value: t,
    onChange: n => r(n.target.value),
    className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
    children: a.map(n => jsx("option", {
      value: n.v,
      children: n.t
    }, n.v))
  })]
});
let repeatChoices = [{
  v: "none",
  t: "永不"
}, {
  v: "day",
  t: "每天"
}, {
  v: "week",
  t: "每周"
}, {
  v: "month",
  t: "每月"
}, {
  v: "year",
  t: "每年"
}];
let Tyt = [0, 5, 10, 15, 30, 45, 60, 90, 120].map(t => ({
  v: String(t),
  t: t === 0 ? "无" : t < 60 ? `${t} 分钟` : t % 60 ? `${t / 60} 小时` : `${t / 60} 小时`
}));
let alertChoices = [{
  v: "-1",
  t: "无"
}, {
  v: "0",
  t: "日程发生时"
}, {
  v: "5",
  t: "5 分钟前"
}, {
  v: "10",
  t: "10 分钟前"
}, {
  v: "15",
  t: "15 分钟前"
}, {
  v: "30",
  t: "30 分钟前"
}, {
  v: "60",
  t: "1 小时前"
}, {
  v: "120",
  t: "2 小时前"
}, {
  v: "1440",
  t: "1 天前"
}];
let EventEditor = ({
  init: t,
  cals: e,
  onClose: a,
  onSave: r,
  onDelete: n
}) => {
  let s = !t.id,
    [i, l] = React.useState(t),
    [c, d] = React.useState(!1),
    u = b => l(k => ({
      ...k,
      ...b
    })),
    p = i.kind === "reminder",
    m = e.filter(b => p ? b.id === "rem" || !b.system && b.id !== "rem" : !b.system),
    f = e.find(b => b.id === i.calId) || m[0],
    h = !!i.title.trim(),
    x = b => {
      b !== (i.kind || "event") && u(b === "reminder" ? {
        kind: "reminder",
        calId: "rem",
        end: i.start
      } : {
        kind: "event",
        calId: "main",
        end: Math.max(i.end, i.start + 36e5)
      });
    },
    g = (b, k) => {
      let C = Byt(b, k);
      if (C === null) return;
      let N = Math.max(0, i.end - i.start);
      u({
        start: C,
        end: p ? C : C + (i.allDay ? 0 : N || 36e5)
      });
    },
    y = (b, k) => {
      let C = Byt(b, k);
      C !== null && u({
        end: Math.max(C, i.start)
      });
    };
  return jsxs(Sheet, {
    onClose: a,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: a,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: s ? "新项目" : p ? "提醒事项" : "日程详情"
      }), jsx(RoundButton, {
        onClick: () => h && r(i),
        tint: h ? red : "var(--chip)",
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3,
          color: h ? "#fff" : "var(--mut2)"
        })
      })]
    }), s && jsx("div", {
      className: "mx-4 mt-4 p-[3px] flex rounded-full",
      style: {
        background: "var(--chip)"
      },
      children: ["event", "reminder"].map(b => {
        let k = (i.kind || "event") === b;
        return jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => x(b),
          className: "flex-1 rounded-full text-[16px] font-bold cursor-pointer",
          children: jsx("span", {
            className: "flex items-center justify-center rounded-full transition-colors",
            style: {
              height: 38,
              background: k ? "var(--card)" : "transparent",
              boxShadow: k ? "0 1px 6px rgba(0,0,0,.12)" : void 0,
              color: k ? "var(--fg)" : "var(--mut)"
            },
            children: b === "event" ? "日程" : "提醒事项"
          })
        }, b);
      })
    }), jsxs(Es, {
      children: [jsx("div", {
        className: "px-5",
        style: {
          borderBottom: "1px solid var(--line)"
        },
        children: jsx("input", {
          value: i.title,
          onChange: b => u({
            title: b.target.value
          }),
          placeholder: "标题",
          className: "w-full bg-transparent outline-none text-[18px] font-semibold",
          style: {
            height: 58
          },
          autoFocus: s
        })
      }), jsx("div", {
        className: "px-5",
        children: jsx("input", {
          value: p ? i.note || "" : i.loc || "",
          onChange: b => u(p ? {
            note: b.target.value
          } : {
            loc: b.target.value
          }),
          placeholder: p ? "备注" : "位置或视频通话",
          className: "w-full bg-transparent outline-none text-[18px] font-semibold",
          style: {
            height: 58
          }
        })
      })]
    }), jsxs(Es, {
      children: [jsx(Field, {
        label: p ? "无具体时间" : "全天",
        children: jsx(Switch, {
          on: i.allDay,
          onChange: b => u({
            allDay: b
          })
        })
      }), jsxs(Field, {
        label: p ? "日期" : "开始",
        last: p && i.allDay,
        children: [jsx(fh, {
          type: "date",
          value: aD(i.start),
          text: Tq(i.start),
          onChange: b => g(b, cN(i.start))
        }), !i.allDay && jsx(fh, {
          type: "time",
          value: cN(i.start),
          text: cN(i.start),
          onChange: b => g(aD(i.start), b)
        })]
      }), !p && jsxs(Field, {
        label: "结束",
        last: i.allDay,
        children: [jsx(fh, {
          type: "date",
          value: aD(i.end),
          text: Tq(i.end),
          onChange: b => y(b, cN(i.end))
        }), !i.allDay && jsx(fh, {
          type: "time",
          value: cN(i.end),
          text: cN(i.end),
          onChange: b => y(aD(i.end), b)
        })]
      }), !p && !i.allDay && jsx(Field, {
        label: "行程时间",
        last: !0,
        children: jsx(_g, {
          value: String(i.travel || 0),
          text: i.travel ? Tyt.find(b => b.v === String(i.travel))?.t || `${i.travel} 分钟` : "无",
          options: Tyt,
          onChange: b => u({
            travel: +b || void 0
          })
        })
      })]
    }), jsx(Es, {
      children: jsx(Field, {
        label: "重复",
        last: !0,
        children: jsx(_g, {
          value: i.repeat,
          text: repeatChoices.find(b => b.v === i.repeat)?.t || "永不",
          options: repeatChoices,
          onChange: b => u({
            repeat: b
          })
        })
      })
    }), jsxs(Es, {
      children: [jsx(Field, {
        label: p ? "列表" : "日历",
        last: p,
        children: jsxs("label", {
          className: "relative inline-flex items-center gap-2 cursor-pointer min-w-0",
          style: {
            color: "var(--mut)"
          },
          children: [jsx("span", {
            className: "shrink-0 rounded-full",
            style: {
              width: 13,
              height: 13,
              background: f?.color || red
            }
          }), jsx("span", {
            className: "text-[17px] font-medium truncate",
            style: {
              maxWidth: 190
            },
            children: f?.name || "日程"
          }), jsx(vU, {
            size: 18,
            strokeWidth: 2.4,
            className: "shrink-0"
          }), jsx("select", {
            value: i.calId,
            onChange: b => u({
              calId: b.target.value
            }),
            className: "absolute inset-0 w-full h-full opacity-0 cursor-pointer",
            children: m.map(b => jsx("option", {
              value: b.id,
              children: b.name
            }, b.id))
          })]
        })
      }), !p && jsx(Field, {
        label: "受邀人",
        last: !0,
        children: jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => d(!0),
          className: "flex items-center gap-1 cursor-pointer",
          children: [jsx("span", {
            className: "text-[17px] font-medium truncate",
            style: {
              color: "var(--mut)",
              maxWidth: 200
            },
            children: i.invitees?.trim() || "无"
          }), jsx(He, {
            size: 20,
            strokeWidth: 2.4,
            style: {
              color: "var(--mut2)"
            }
          })]
        })
      })]
    }), jsx(Es, {
      children: jsx(Field, {
        label: "提醒",
        last: !0,
        children: jsx(_g, {
          value: String(i.alert ?? -1),
          text: alertChoices.find(b => b.v === String(i.alert ?? -1))?.t || "无",
          options: alertChoices,
          onChange: b => u({
            alert: +b < 0 ? void 0 : +b
          })
        })
      })
    }), !p && jsx(Es, {
      children: jsx("textarea", {
        value: i.note || "",
        onChange: b => u({
          note: b.target.value
        }),
        placeholder: "备注",
        rows: 3,
        className: "w-full bg-transparent outline-none resize-none px-5 py-4 text-[17px] font-medium"
      })
    }), !s && jsx("button", {
      type: "button",
      style: buttonStyle,
      onClick: () => n(i.id),
      className: "mx-4 mt-4 flex items-center justify-center text-[17px] font-bold cursor-pointer",
      children: jsx("span", {
        className: "w-full flex items-center justify-center",
        style: {
          background: "var(--card)",
          borderRadius: 28,
          height: 56,
          color: red
        },
        children: p ? "Delete" : "删除日程"
      })
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    }), c && jsx(TextEditor, {
      title: "受邀人",
      hint: "填写名字，用逗号分隔。这里只是记录，不会真的发出邀请。",
      value: i.invitees || "",
      onClose: () => d(!1),
      onDone: b => {
        u({
          invitees: b.trim() || void 0
        }), d(!1);
      }
    })]
  });
};
let TextEditor = ({
  title: t,
  hint: e,
  value: a,
  onClose: r,
  onDone: n
}) => {
  let [o, s] = React.useState(a);
  return jsx("div", {
    className: "fixed inset-0 flex items-end fade-in",
    style: {
      zIndex: 80,
      background: "rgba(0,0,0,.3)"
    },
    onClick: r,
    children: jsxs("div", {
      className: "sheet-in w-full p-4",
      style: {
        background: "var(--sheet)",
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        paddingBottom: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 20px)"
      },
      onClick: i => i.stopPropagation(),
      children: [jsxs("div", {
        className: "flex items-center justify-between mb-3",
        children: [jsx(RoundButton, {
          onClick: r,
          children: jsx(Xt, {
            size: 20,
            strokeWidth: 2.8
          })
        }), jsx("span", {
          className: "text-[18px] font-extrabold",
          children: t
        }), jsx(RoundButton, {
          onClick: () => n(o),
          tint: red,
          children: jsx(Ce, {
            size: 22,
            strokeWidth: 3,
            color: "#fff"
          })
        })]
      }), jsx("textarea", {
        autoFocus: !0,
        value: o,
        onChange: i => s(i.target.value),
        rows: 3,
        className: "w-full outline-none resize-none px-4 py-3 text-[17px] font-medium",
        style: {
          background: "var(--card)",
          borderRadius: 22
        }
      }), e && jsx("p", {
        className: "text-[12px] mt-2 px-2",
        style: {
          color: "var(--mut)"
        },
        children: e
      })]
    })
  });
};
let CalendarList = ({
  cals: t,
  showDeclined: e,
  showDone: a,
  onToggle: r,
  onInfo: n,
  onAdd: o,
  onFlag: s,
  onClose: i
}) => {
  let [l, c] = React.useState({});
  return jsxs(Sheet, {
    onClose: i,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: i,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: "日历"
      }), jsx(RoundButton, {
        onClick: o,
        children: jsx(na, {
          size: 24,
          strokeWidth: 2.8
        })
      })]
    }), [{
      id: "mine",
      name: "本机"
    }, {
      id: "other",
      name: "其他"
    }].map(u => {
      let p = t.filter(m => (m.group || "mine") === u.id);
      return p.length ? jsxs("div", {
        children: [jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => c(m => ({
            ...m,
            [u.id]: !m[u.id]
          })),
          className: "w-full flex items-center justify-between px-8 pt-6 pb-2 cursor-pointer",
          children: [jsx("span", {
            className: "text-[17px] font-bold",
            style: {
              color: "var(--mut)"
            },
            children: u.name
          }), jsx(Bn, {
            size: 22,
            strokeWidth: 2.8,
            color: red,
            style: {
              transform: l[u.id] ? "rotate(-90deg)" : void 0,
              transition: "transform .2s"
            }
          })]
        }), !l[u.id] && jsx(Es, {
          className: "!mt-0",
          children: p.map((m, f) => jsxs("div", {
            className: "flex items-center gap-4 pl-5 pr-4",
            style: {
              minHeight: 60,
              borderTop: f ? "1px solid var(--line)" : void 0
            },
            children: [jsx("button", {
              type: "button",
              style: buttonStyle,
              onClick: () => r(m.id),
              className: "shrink-0 rounded-full flex items-center justify-center cursor-pointer",
              children: jsx("span", {
                className: "rounded-full flex items-center justify-center",
                style: {
                  width: 32,
                  height: 32,
                  background: m.on ? m.color : "transparent",
                  boxShadow: `inset 0 0 0 2.5px ${m.color}`
                },
                children: m.on && jsx(Ce, {
                  size: 19,
                  strokeWidth: 3.4,
                  color: "#fff"
                })
              })
            }), jsxs("button", {
              type: "button",
              style: buttonStyle,
              onClick: () => r(m.id),
              className: "flex-1 min-w-0 text-left py-2 cursor-pointer",
              children: [jsx("div", {
                className: "text-[17px] font-semibold leading-snug",
                children: m.name
              }), m.sub && jsx("div", {
                className: "text-[13px] font-medium",
                style: {
                  color: "var(--mut)"
                },
                children: m.sub
              })]
            }), !(m.system && !m.sub) && jsx("button", {
              type: "button",
              style: buttonStyle,
              onClick: () => n(m.id),
              className: "shrink-0 cursor-pointer",
              children: jsx(Km, {
                size: 26,
                strokeWidth: 2,
                color: red
              })
            })]
          }, m.id))
        })]
      }, u.id) : null;
    }), jsxs(Es, {
      className: "!mt-8",
      children: [jsx(Field, {
        label: "显示已拒绝的日程",
        children: jsx(Switch, {
          on: e,
          onChange: u => s("showDeclined", u)
        })
      }), jsx(Field, {
        label: "显示完成的提醒事项",
        last: !0,
        children: jsx(Switch, {
          on: a,
          onChange: u => s("showDoneReminders", u)
        })
      })]
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    })]
  });
};
let CalendarEditor = ({
  cal: t,
  onClose: e,
  onSave: a,
  onDelete: r
}) => {
  let [n, o] = React.useState(t);
  return jsxs(Sheet, {
    onClose: e,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: e,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: n.name || "日历"
      }), jsx(RoundButton, {
        onClick: () => n.name.trim() && a({
          ...n,
          name: n.name.trim()
        }),
        tint: n.name.trim() ? red : "var(--chip)",
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3,
          color: n.name.trim() ? "#fff" : "var(--mut2)"
        })
      })]
    }), jsx(Es, {
      children: jsx("div", {
        className: "px-5",
        children: jsx("input", {
          value: n.name,
          disabled: n.system,
          onChange: s => o({
            ...n,
            name: s.target.value
          }),
          placeholder: "日历名称",
          className: "w-full bg-transparent outline-none text-[18px] font-semibold disabled:opacity-60",
          style: {
            height: 58
          }
        })
      })
    }), jsx(Es, {
      children: jsx("div", {
        className: "p-5 grid grid-cols-6 gap-4",
        children: rD.map(s => jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => o({
            ...n,
            color: s
          }),
          className: "rounded-full flex items-center justify-center cursor-pointer mx-auto",
          children: jsx("span", {
            className: "rounded-full flex items-center justify-center",
            style: {
              width: 40,
              height: 40,
              background: s,
              boxShadow: n.color === s ? `0 0 0 3px var(--card), 0 0 0 5px ${s}` : void 0
            },
            children: n.color === s && jsx(Ce, {
              size: 20,
              strokeWidth: 3.4,
              color: "#fff"
            })
          })
        }, s))
      })
    }), r && !n.system && jsx("button", {
      type: "button",
      style: buttonStyle,
      onClick: r,
      className: "mx-4 mt-4 w-[calc(100%-2rem)] cursor-pointer",
      children: jsx("span", {
        className: "w-full flex items-center justify-center text-[17px] font-bold",
        style: {
          background: "var(--card)",
          borderRadius: 28,
          height: 56,
          color: red
        },
        children: "删除日历"
      })
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    })]
  });
};
let Inbox = ({
  replied: t,
  onClose: e
}) => {
  let [a, r] = React.useState("new"),
    n = a === "done" ? t : [];
  return jsxs(Sheet, {
    onClose: e,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: e,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("div", {
        className: "glass rounded-full p-[3px] flex",
        children: [["new", "新邀请"], ["done", "已回复"]].map(([o, s]) => jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => r(o),
          className: "rounded-full text-[16px] font-bold px-5 cursor-pointer",
          children: jsx("span", {
            className: "flex items-center",
            style: {
              height: 38,
              borderRadius: 999,
              padding: "0 6px",
              background: a === o ? "var(--chip)" : "transparent"
            },
            children: s
          })
        }, o))
      }), jsx("span", {
        style: {
          width: 46
        }
      })]
    }), n.length === 0 ? jsx("div", {
      className: "flex items-center justify-center text-[20px] font-extrabold",
      style: {
        height: "60vh"
      },
      children: "无邀请"
    }) : jsx(Es, {
      children: n.map((o, s) => jsxs("div", {
        className: "px-5 py-3",
        style: {
          borderTop: s ? "1px solid var(--line)" : void 0
        },
        children: [jsx("div", {
          className: "text-[16px] font-bold",
          children: o.title
        }), jsxs("div", {
          className: "text-[13px]",
          style: {
            color: "var(--mut)"
          },
          children: [Tq(o.start), " · 受邀人：", o.invitees]
        })]
      }, o.id))
    })]
  });
};
let gv = 62;
let mjt = ["一", "二", "三", "四", "五", "六", "日"];
let Timetable = ({
  settings: t,
  showToast: e,
  onBack: a,
  focusId: r
}) => {
  let [n, o] = React.useState(() => loadCourses()),
    s = startOfDay(new Date()),
    [i, l] = React.useState(() => Math.max(1, semesterWeek(loadCourses(), new Date()))),
    [c, d] = React.useState(null),
    [u, p] = React.useState(!1),
    [m, f] = React.useState(!1),
    h = w => {
      o(w), saveCourses(w);
    },
    x = semesterWeek(n, s);
  React.useEffect(() => {
    if (!r) return;
    let w = n.courses.find(S => S.id === r);
    w && d(w);
  }, []);
  let g = addDays($g(new Date(n.startDate.replace(/-/g, "/"))), (i - 1) * 7),
    b = n.courses.some(w => w.weekday > 5) ? 7 : 5,
    k = Math.max(n.periods.length, ...n.courses.map(w => w.end), 8),
    C = React.useMemo(() => {
      let w = n.courses.filter(L => L.weeks.includes(i));
      return [...n.courses.filter(L => !L.weeks.includes(i) && !w.some(M => M.weekday === L.weekday && M.start <= L.end && L.start <= M.end)).map(L => ({
        c: L,
        on: !1
      })), ...w.map(L => ({
        c: L,
        on: !0
      }))].filter(({
        c: L
      }) => L.weekday <= b);
    }, [n.courses, i, b]),
    N = w => {
      let S = n.courses.some(L => L.id === w.id);
      h({
        ...n,
        courses: S ? n.courses.map(L => L.id === w.id ? w : L) : [...n.courses, w]
      }), d(null);
    };
  return jsxs("div", {
    className: "absolute inset-0 flex flex-col",
    children: [jsxs("div", {
      className: "absolute left-0 right-0 z-30 flex items-center justify-between px-4 pointer-events-none",
      style: {
        top: "calc(var(--sa-t,env(safe-area-inset-top,0px)) + 10px)"
      },
      children: [jsx(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 46,
          padding: "0 20px 0 10px"
        },
        children: jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: a,
          className: "flex items-center gap-1 cursor-pointer h-full",
          children: [jsx(Re, {
            size: 26,
            strokeWidth: 3
          }), jsx("span", {
            className: "text-[19px] font-extrabold",
            children: "日历"
          })]
        })
      }), jsxs(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 46,
          padding: "0 22px",
          gap: 24
        },
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => f(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "导入",
          children: jsx(Un, {
            size: 24,
            strokeWidth: 2.8
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => p(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "设置",
          children: jsx(xi, {
            size: 24,
            strokeWidth: 2.8
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => d(Hyt(1, 1, i, n)),
          className: "cursor-pointer flex items-center",
          "aria-label": "添加",
          children: jsx(na, {
            size: 27,
            strokeWidth: 3
          })
        })]
      })]
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-t,env(safe-area-inset-top,0px)) + 68px)"
      },
      className: "shrink-0"
    }), jsxs("div", {
      className: "px-5 pb-2 flex items-end justify-between shrink-0",
      children: [jsxs("div", {
        children: [jsx("div", {
          className: "text-[40px] leading-none font-black",
          children: "课程表"
        }), jsxs("div", {
          className: "text-[15px] font-bold mt-1.5",
          style: {
            color: i === x ? red : "var(--mut)"
          },
          children: ["第 ", i, " 周", i === x ? " · 本周" : i < x ? " · 已过" : ""]
        })]
      }), jsxs(Glass, {
        style: {
          height: 42,
          padding: "0 6px"
        },
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => l(w => Math.max(1, w - 1)),
          className: "w-10 h-full flex items-center justify-center cursor-pointer",
          children: jsx(Re, {
            size: 22,
            strokeWidth: 3
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => l(Math.max(1, x)),
          className: "px-1 text-[14px] font-extrabold cursor-pointer",
          children: "本周"
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => l(w => Math.min(Math.max(n.totalWeeks, 1), w + 1)),
          className: "w-10 h-full flex items-center justify-center cursor-pointer",
          children: jsx(He, {
            size: 22,
            strokeWidth: 3
          })
        })]
      })]
    }), jsxs("div", {
      className: "shrink-0 flex",
      style: {
        borderBottom: "1px solid var(--line)"
      },
      children: [jsx("div", {
        style: {
          width: 38
        },
        className: "text-center text-[11px] font-bold pt-3",
        children: jsxs("span", {
          style: {
            color: "var(--mut)"
          },
          children: [g.getMonth() + 1, "月"]
        })
      }), jsx("div", {
        className: "flex-1 grid pb-2",
        style: {
          gridTemplateColumns: `repeat(${b}, 1fr)`
        },
        children: Array.from({
          length: b
        }, (w, S) => {
          let L = addDays(g, S),
            M = sameDay(L, s);
          return jsxs("div", {
            className: "flex flex-col items-center",
            children: [jsxs("span", {
              className: "text-[13px] font-extrabold",
              style: {
                color: S > 4 ? "var(--mut)" : "var(--fg)"
              },
              children: ["周", mjt[S]]
            }), jsx("span", {
              className: "num text-[13px] flex items-center justify-center mt-0.5",
              style: {
                minWidth: 24,
                height: 24,
                borderRadius: 99,
                background: M ? red : void 0,
                color: M ? "#fff" : "var(--mut)",
                padding: "0 4px"
              },
              children: L.getDate()
            })]
          }, S);
        })
      })]
    }), jsxs("div", {
      className: "flex-1 overflow-y-auto noscroll",
      style: {
        paddingBottom: 100
      },
      children: [n.courses.length === 0 && jsxs("div", {
        className: "mx-5 mt-5 p-5 text-center",
        style: {
          background: "var(--chip)",
          borderRadius: 26
        },
        children: [jsx("div", {
          className: "text-[17px] font-extrabold",
          children: "还没有课程"
        }), jsx("div", {
          className: "text-[13px] font-semibold mt-1",
          style: {
            color: "var(--mut)"
          },
          children: "导入课程表文件 / 粘贴文字，或点格子手动添加"
        }), jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: red
          },
          onClick: () => f(!0),
          className: "mt-3 h-11 px-6 rounded-full text-white text-[16px] font-extrabold cursor-pointer",
          children: "导入课程表"
        })]
      }), jsxs("div", {
        className: "flex relative",
        style: {
          height: k * gv
        },
        children: [jsx("div", {
          style: {
            width: 38
          },
          className: "shrink-0",
          children: Array.from({
            length: k
          }, (w, S) => jsxs("div", {
            className: "flex flex-col items-center justify-center",
            style: {
              height: gv
            },
            children: [jsx("span", {
              className: "num text-[15px]",
              children: S + 1
            }), n.periods[S] && jsxs("span", {
              className: "text-[9.5px] font-semibold leading-tight text-center",
              style: {
                color: "var(--mut)"
              },
              children: [n.periods[S].s, jsx("br", {}), n.periods[S].e]
            })]
          }, S))
        }), jsxs("div", {
          className: "flex-1 relative",
          children: [Array.from({
            length: k
          }, (w, S) => jsx("div", {
            className: "absolute left-0 right-0",
            style: {
              top: S * gv,
              height: gv,
              borderTop: "1px solid var(--line)",
              background: void 0
            }
          }, S)), Array.from({
            length: b * k
          }, (w, S) => {
            let L = S % b,
              M = Math.floor(S / b);
            return jsx("button", {
              type: "button",
              "aria-label": "添加课程",
              style: {
                ...buttonStyle,
                position: "absolute",
                left: `${L / b * 100}%`,
                width: `${100 / b}%`,
                top: M * gv,
                height: gv
              },
              onClick: () => d(Hyt(L + 1, M + 1, i, n)),
              className: "cursor-pointer"
            }, S);
          }), C.map(({
            c: w,
            on: S
          }) => jsxs("button", {
            type: "button",
            onClick: () => d(w),
            style: {
              ...buttonStyle,
              position: "absolute",
              left: `calc(${(w.weekday - 1) / b * 100}% + 2px)`,
              width: `calc(${100 / b}% - 4px)`,
              top: (w.start - 1) * gv + 2,
              height: (w.end - w.start + 1) * gv - 4,
              background: S ? hh(w.color, 30, "var(--bg)") : "var(--chip)",
              color: S ? hh(w.color, 58, "#000") : "var(--mut)",
              borderRadius: 12,
              opacity: S ? 1 : .75
            },
            className: "text-left p-1.5 overflow-hidden cursor-pointer",
            children: [jsx("div", {
              className: "text-[12px] font-extrabold leading-tight",
              style: {
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
                overflow: "hidden"
              },
              children: w.name
            }), w.room && jsxs("div", {
              className: "text-[10.5px] font-bold leading-tight mt-0.5 opacity-85",
              style: {
                wordBreak: "break-all"
              },
              children: ["@", w.room]
            }), !S && jsx("div", {
              className: "text-[9.5px] font-bold mt-0.5",
              children: "非本周"
            })]
          }, w.id))]
        })]
      })]
    }), c && jsx(CourseEditor, {
      init: c,
      d: n,
      isNew: !n.courses.some(w => w.id === c.id),
      onClose: () => d(null),
      onSave: N,
      onDelete: () => {
        h({
          ...n,
          courses: n.courses.filter(w => w.id !== c.id)
        }), d(null);
      }
    }), u && jsx(CourseSettings, {
      d: n,
      onClose: () => p(!1),
      onSave: w => {
        h(w), p(!1);
      }
    }), m && jsx(ImportCourses, {
      d: n,
      settings: t,
      showToast: e,
      onClose: () => f(!1),
      onDone: (w, S) => {
        h(w), f(!1), l(Math.max(1, semesterWeek(w, new Date()))), e(S);
      }
    })]
  });
};
function Hyt(t, e, a, r) {
  return {
    id: Pyt(),
    name: "",
    weekday: t,
    start: e,
    end: Math.min(e + 1, Math.max(r.periods.length, e)),
    weeks: sN(1, r.totalWeeks),
    color: oN[Math.floor(Math.random() * oN.length)]
  };
}
let CourseEditor = ({
  init: t,
  d: e,
  isNew: a,
  onClose: r,
  onSave: n,
  onDelete: o
}) => {
  let [s, i] = React.useState(t),
    [l, c] = React.useState(ZT(t.weeks)),
    d = h => i(x => ({
      ...x,
      ...h
    })),
    u = Math.max(e.periods.length, 12),
    p = Array.from({
      length: u
    }, (h, x) => ({
      v: String(x + 1),
      t: `第 ${x + 1} 节`
    })),
    m = !!s.name.trim(),
    f = h => {
      c(h);
      let x = lN(h, e.totalWeeks);
      d({
        weeks: x
      });
    };
  return jsxs(Sheet, {
    onClose: r,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: r,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: a ? "添加课程" : "课程详情"
      }), jsx(RoundButton, {
        onClick: () => m && n({
          ...s,
          name: s.name.trim(),
          end: Math.max(s.start, s.end),
          weeks: s.weeks.length ? s.weeks : sN(1, e.totalWeeks)
        }),
        tint: m ? red : "var(--chip)",
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3,
          color: m ? "#fff" : "var(--mut2)"
        })
      })]
    }), jsx(Es, {
      children: [["name", "课程名称", s.name], ["room", "教室 / 地点", s.room || ""], ["teacher", "老师", s.teacher || ""]].map(([h, x, g], y) => jsx("div", {
        className: "px-5",
        style: {
          borderTop: y ? "1px solid var(--line)" : void 0
        },
        children: jsx("input", {
          value: g,
          onChange: b => d({
            [h]: b.target.value
          }),
          placeholder: x,
          className: "w-full bg-transparent outline-none text-[18px] font-semibold",
          style: {
            height: 56
          }
        })
      }, h))
    }), jsxs(Es, {
      children: [jsx(Field, {
        label: "星期",
        children: jsx(_g, {
          value: String(s.weekday),
          text: KT[s.weekday],
          options: KT.slice(1).map((h, x) => ({
            v: String(x + 1),
            t: h
          })),
          onChange: h => d({
            weekday: +h
          })
        })
      }), jsx(Field, {
        label: "开始",
        children: jsx(_g, {
          value: String(s.start),
          text: `第 ${s.start} 节${e.periods[s.start - 1] ? " · " + e.periods[s.start - 1].s : ""}`,
          options: p,
          onChange: h => d({
            start: +h,
            end: Math.max(s.end, +h)
          })
        })
      }), jsx(Field, {
        label: "结束",
        last: !0,
        children: jsx(_g, {
          value: String(s.end),
          text: `第 ${s.end} 节${e.periods[s.end - 1] ? " · " + e.periods[s.end - 1].e : ""}`,
          options: p,
          onChange: h => d({
            end: Math.max(+h, s.start)
          })
        })
      })]
    }), jsx(Es, {
      children: jsxs("div", {
        className: "px-5 pt-4 pb-4",
        children: [jsx("div", {
          className: "text-[17px] font-semibold mb-2",
          children: "上课周次"
        }), jsx("input", {
          value: l,
          onChange: h => f(h.target.value),
          placeholder: "如 1-16周、1-16周(单)、2,4,6-10",
          className: "w-full outline-none text-[17px] font-semibold px-4",
          style: {
            background: "var(--chip)",
            borderRadius: 14,
            height: 44
          }
        }), jsx("div", {
          className: "flex gap-2 mt-3 flex-wrap",
          children: [["全部", `1-${e.totalWeeks}`], ["单周", `1-${e.totalWeeks}(单)`], ["双周", `1-${e.totalWeeks}(双)`]].map(([h, x]) => jsx("button", {
            type: "button",
            style: {
              ...buttonStyle,
              background: "var(--chip)"
            },
            onClick: () => f(x),
            className: "px-4 h-9 rounded-full text-[14px] font-bold cursor-pointer",
            children: h
          }, h))
        }), jsxs("div", {
          className: "text-[12px] font-semibold mt-2",
          style: {
            color: "var(--mut)"
          },
          children: ["已选 ", s.weeks.length, " 周：", ZT(s.weeks) || "—"]
        })]
      })
    }), jsx(Es, {
      children: jsx("div", {
        className: "p-5 grid grid-cols-6 gap-4",
        children: oN.map(h => jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => d({
            color: h
          }),
          className: "mx-auto cursor-pointer",
          children: jsx("span", {
            className: "rounded-full flex items-center justify-center",
            style: {
              width: 38,
              height: 38,
              background: h,
              boxShadow: s.color === h ? `0 0 0 3px var(--card), 0 0 0 5px ${h}` : void 0
            },
            children: s.color === h && jsx(Ce, {
              size: 19,
              strokeWidth: 3.4,
              color: "#fff"
            })
          })
        }, h))
      })
    }), jsx(Es, {
      children: jsx("textarea", {
        value: s.note || "",
        onChange: h => d({
          note: h.target.value
        }),
        placeholder: "备注",
        rows: 2,
        className: "w-full bg-transparent outline-none resize-none px-5 py-4 text-[17px] font-medium"
      })
    }), !a && jsx("button", {
      type: "button",
      style: buttonStyle,
      onClick: o,
      className: "mx-4 mt-4 w-[calc(100%-2rem)] cursor-pointer",
      children: jsx("span", {
        className: "w-full flex items-center justify-center text-[17px] font-bold",
        style: {
          background: "var(--card)",
          borderRadius: 28,
          height: 56,
          color: red
        },
        children: "删除课程"
      })
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    })]
  });
};
let CourseSettings = ({
  d: t,
  onClose: e,
  onSave: a
}) => {
  let [r, n] = React.useState(t.startDate),
    [o, s] = React.useState(t.totalWeeks),
    [i, l] = React.useState(t.periods.map(d => ({
      ...d
    }))),
    c = (d, u, p) => l(m => m.map((f, h) => h === d ? {
      ...f,
      [u]: p
    } : f));
  return jsxs(Sheet, {
    onClose: e,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: e,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: "学期设置"
      }), jsx(RoundButton, {
        onClick: () => a({
          ...t,
          startDate: JT($g(new Date(r.replace(/-/g, "/")))),
          totalWeeks: o,
          periods: i
        }),
        tint: red,
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3,
          color: "#fff"
        })
      })]
    }), jsxs(Es, {
      children: [jsx(Field, {
        label: "第 1 周的日期",
        children: jsx(fh, {
          type: "date",
          value: r,
          text: r.replace(/-/g, "/"),
          onChange: n
        })
      }), jsx(Field, {
        label: "总周数",
        last: !0,
        children: jsxs("div", {
          className: "flex items-center gap-3",
          children: [jsx("button", {
            type: "button",
            style: {
              ...buttonStyle,
              background: "var(--chip)"
            },
            onClick: () => s(d => Math.max(1, d - 1)),
            className: "w-10 h-10 rounded-full text-[22px] font-bold cursor-pointer",
            children: "−"
          }), jsx("span", {
            className: "num text-[19px] w-8 text-center",
            children: o
          }), jsx("button", {
            type: "button",
            style: {
              ...buttonStyle,
              background: "var(--chip)"
            },
            onClick: () => s(d => Math.min(60, d + 1)),
            className: "w-10 h-10 rounded-full text-[22px] font-bold cursor-pointer",
            children: "+"
          })]
        })
      })]
    }), jsx("div", {
      className: "px-8 pt-3 text-[12.5px] font-semibold",
      style: {
        color: "var(--mut)"
      },
      children: "选学期第一周里的任意一天就行，会自动对齐到那周的周一。"
    }), jsx("div", {
      className: "px-8 pt-6 pb-2 text-[15px] font-bold",
      style: {
        color: "var(--mut)"
      },
      children: "节次时间"
    }), jsxs(Es, {
      className: "!mt-0",
      children: [i.map((d, u) => jsxs("div", {
        className: "flex items-center justify-between px-5 gap-2",
        style: {
          minHeight: 54,
          borderTop: u ? "1px solid var(--line)" : void 0
        },
        children: [jsxs("span", {
          className: "text-[16px] font-bold w-14",
          children: ["第 ", u + 1, " 节"]
        }), jsxs("div", {
          className: "flex items-center gap-2",
          children: [jsx(fh, {
            type: "time",
            value: d.s,
            text: d.s,
            onChange: p => c(u, "s", p)
          }), jsx("span", {
            style: {
              color: "var(--mut)"
            },
            children: "–"
          }), jsx(fh, {
            type: "time",
            value: d.e,
            text: d.e,
            onChange: p => c(u, "e", p)
          }), jsx("button", {
            type: "button",
            style: buttonStyle,
            onClick: () => l(p => p.filter((m, f) => f !== u)),
            className: "w-8 h-8 flex items-center justify-center cursor-pointer",
            "aria-label": "删除",
            children: jsx(Xt, {
              size: 18,
              color: red,
              strokeWidth: 3
            })
          })]
        })]
      }, u)), jsxs("div", {
        className: "flex gap-2 p-3",
        style: {
          borderTop: "1px solid var(--line)"
        },
        children: [jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: "var(--chip)"
          },
          onClick: () => l(d => [...d, d.length ? {
            s: d[d.length - 1].e,
            e: d[d.length - 1].e
          } : {
            s: "08:00",
            e: "08:45"
          }]),
          className: "flex-1 h-10 rounded-full text-[15px] font-bold cursor-pointer",
          children: "添加一节"
        }), jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: "var(--chip)"
          },
          onClick: () => l(defaultPeriods.map(d => ({
            ...d
          }))),
          className: "flex-1 h-10 rounded-full text-[15px] font-bold cursor-pointer",
          children: "恢复默认"
        })]
      })]
    }), jsx("button", {
      type: "button",
      style: buttonStyle,
      onClick: () => {
        confirm("清空所有课程？") && a({
          ...t,
          courses: []
        });
      },
      className: "mx-4 mt-4 w-[calc(100%-2rem)] cursor-pointer",
      children: jsx("span", {
        className: "w-full flex items-center justify-center text-[17px] font-bold",
        style: {
          background: "var(--card)",
          borderRadius: 28,
          height: 56,
          color: red
        },
        children: "清空所有课程"
      })
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    })]
  });
};
let ImportCourses = ({
  d: t,
  settings: e,
  showToast: a,
  onClose: r,
  onDone: n
}) => {
  let [o, s] = React.useState(""),
    [i, l] = React.useState(!1),
    [c, d] = React.useState(null),
    [u, p] = React.useState(t.courses.length ? "replace" : "append"),
    m = React.useRef(null),
    f = !!e?.apiKey,
    h = async k => {
      if (k) try {
        let C = await k.text(),
          N = parseCourseFile(k.name, C, t);
        if (!N) {
          s(C.slice(0, 6e3)), a("没能直接读懂这个文件，已放进下面的文字框，可以点“AI 识别”");
          return;
        }
        d(N);
      } catch {
        a("读取文件失败");
      }
    },
    x = () => {
      if (!o.trim()) {
        a("先粘贴课表文字");
        return;
      }
      let k = parseCourseFile("x.txt", o, t) || parseCourseText(o, t.totalWeeks);
      if (!k) {
        a(f ? "这种格式规则识别不了，试试“AI 识别”" : "没能识别出课程，请按示例每行写一门课");
        return;
      }
      d(k);
    },
    g = async () => {
      if (!o.trim()) {
        a("先粘贴课表文字");
        return;
      }
      if (!f || !e) {
        a("请先在设置里配置 API");
        return;
      }
      l(!0);
      try {
        d(await parseCoursesWithAI(e, o, t));
      } catch (k) {
        a(k?.message || "AI 识别失败");
      }
      l(!1);
    },
    y = () => {
      if (!c) return;
      let k = u === "append" ? t.courses : [],
        C = {
          ...t,
          startDate: c.startDate && u === "replace" || c.startDate && !t.courses.length ? c.startDate : t.startDate,
          totalWeeks: Math.max(t.totalWeeks, c.totalWeeks || 0, ...c.courses.flatMap(N => N.weeks), 1),
          periods: c.periods && c.periods.length ? c.periods : t.periods,
          courses: [...k, ...c.courses.map(N => ({
            ...N,
            color: N.color || Pq(N.name)
          }))]
        };
      n(C, `已导入 ${c.courses.length} 个课程时段`);
    },
    b = () => {
      try {
        let k = URL.createObjectURL(new Blob([serializeCourses(t)], {
            type: "application/json"
          })),
          C = document.createElement("a");
        C.href = k, C.download = "calendar-courses.json", C.click(), setTimeout(() => URL.revokeObjectURL(k), 2e3);
      } catch {
        a("导出失败");
      }
    };
  return jsxs(Sheet, {
    onClose: r,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-4 pt-4",
      children: [jsx(RoundButton, {
        onClick: r,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("span", {
        className: "text-[19px] font-extrabold",
        children: "导入课程表"
      }), jsx("span", {
        style: {
          width: 46
        }
      })]
    }), c ? jsxs(jsxRuntime.Fragment, {
      children: [jsxs("div", {
        className: "px-8 pt-5 text-[15px] font-bold",
        style: {
          color: "var(--mut)"
        },
        children: ["识别到 ", c.courses.length, " 个课程时段", c.periods ? "，并带有节次时间" : ""]
      }), jsxs(Es, {
        children: [c.courses.slice(0, 40).map((k, C) => jsxs("div", {
          className: "px-5 py-2.5 flex gap-3",
          style: {
            borderTop: C ? "1px solid var(--line)" : void 0
          },
          children: [jsx("span", {
            className: "w-1 rounded-full shrink-0",
            style: {
              background: k.color
            }
          }), jsxs("div", {
            className: "min-w-0",
            children: [jsx("div", {
              className: "text-[16px] font-extrabold truncate",
              children: k.name
            }), jsxs("div", {
              className: "text-[12.5px] font-semibold",
              style: {
                color: "var(--mut)"
              },
              children: [KT[k.weekday], " 第", k.start, "-", k.end, "节 · ", ZT(k.weeks), k.room ? ` · ${k.room}` : "", k.teacher ? ` · ${k.teacher}` : ""]
            })]
          })]
        }, k.id)), c.courses.length > 40 && jsxs("div", {
          className: "px-5 py-3 text-[13px] font-semibold",
          style: {
            color: "var(--mut)",
            borderTop: "1px solid var(--line)"
          },
          children: ["…还有 ", c.courses.length - 40, " 条"]
        })]
      }), t.courses.length > 0 && jsx("div", {
        className: "mx-4 mt-4 p-[3px] flex rounded-full",
        style: {
          background: "var(--chip)"
        },
        children: [["replace", "覆盖现有课表"], ["append", "追加到现有课表"]].map(([k, C]) => jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => p(k),
          className: "flex-1 cursor-pointer",
          children: jsx("span", {
            className: "flex items-center justify-center rounded-full text-[15px] font-bold",
            style: {
              height: 38,
              background: u === k ? "var(--card)" : "transparent",
              boxShadow: u === k ? "0 1px 6px rgba(0,0,0,.12)" : void 0,
              color: u === k ? "var(--fg)" : "var(--mut)"
            },
            children: C
          })
        }, k))
      }), jsxs("div", {
        className: "flex gap-3 px-4 mt-4",
        children: [jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: "var(--card)"
          },
          onClick: () => d(null),
          className: "flex-1 h-12 rounded-full text-[16px] font-extrabold cursor-pointer",
          children: "重新选择"
        }), jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: red
          },
          onClick: y,
          className: "flex-1 h-12 rounded-full text-white text-[16px] font-extrabold cursor-pointer",
          children: "确认导入"
        })]
      })]
    }) : jsxs(jsxRuntime.Fragment, {
      children: [jsxs(Es, {
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => m.current?.click(),
          className: "w-full flex items-center gap-4 px-5 text-left cursor-pointer",
          children: jsxs("span", {
            style: {
              height: 76,
              display: "flex",
              alignItems: "center",
              gap: 16,
              width: "100%"
            },
            children: [jsx("span", {
              className: "rounded-2xl flex items-center justify-center",
              style: {
                width: 46,
                height: 46,
                background: hh("#14b8a6", 20, "var(--card)")
              },
              children: jsx(qm, {
                size: 24,
                color: "#14b8a6"
              })
            }), jsxs("span", {
              className: "flex-1 min-w-0",
              children: [jsx("span", {
                className: "block text-[17px] font-extrabold",
                children: "选择课表文件"
              }), jsx("span", {
                className: "block text-[12.5px] font-semibold",
                style: {
                  color: "var(--mut)"
                },
                children: "支持 .ics（课表 App 导出的日历文件）、.csv、.json"
              })]
            }), jsx(He, {
              size: 20,
              style: {
                color: "var(--mut2)"
              }
            })]
          })
        }), jsx("input", {
          ref: m,
          type: "file",
          accept: ".ics,.csv,.tsv,.json,.txt,text/calendar,text/csv,application/json,text/plain",
          className: "hidden",
          onChange: k => {
            h(k.target.files?.[0]), k.target.value = "";
          }
        })]
      }), jsx("div", {
        className: "px-8 pt-6 pb-2 text-[15px] font-bold",
        style: {
          color: "var(--mut)"
        },
        children: "或者粘贴课表文字"
      }), jsx(Es, {
        className: "!mt-0",
        children: jsx(ExpandableTextarea, {
          value: o,
          onChange: k => s(k.target.value),
          rows: 7,
          className: "w-full bg-transparent outline-none resize-none px-5 py-4 text-[15px] font-medium leading-relaxed",
          placeholder: `一行一门课，例如：
高等数学 周一 1-2节 1-16周 教3-201 张老师
大学英语 周三 3-4节 1-16周(单) 外语楼305

教务系统里复制出来的乱格式也行，点“AI 识别”整理。`
        })
      }), jsxs("div", {
        className: "flex gap-3 px-4 mt-4",
        children: [jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: "var(--card)"
          },
          onClick: x,
          className: "flex-1 h-12 rounded-full text-[16px] font-extrabold cursor-pointer",
          children: "识别文字"
        }), jsxs("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: red,
            opacity: i ? .7 : 1
          },
          onClick: g,
          disabled: i,
          className: "flex-1 h-12 rounded-full text-white text-[16px] font-extrabold flex items-center justify-center gap-1.5 cursor-pointer",
          children: [i ? jsx(Ca, {
            size: 18,
            className: "animate-spin"
          }) : jsx($a, {
            size: 18
          }), "AI 识别"]
        })]
      }), jsx("div", {
        className: "px-8 pt-4 text-[12.5px] font-semibold leading-relaxed",
        style: {
          color: "var(--mut)"
        },
        children: "ICS 文件可以在大多数课表 App 里导出（“导出 / 分享为日历文件”）。AI 识别会把你粘贴的文字发给你设置的 API。"
      }), jsx("div", {
        className: "px-4 mt-5",
        children: jsxs("button", {
          type: "button",
          style: {
            ...buttonStyle,
            background: "var(--card)"
          },
          onClick: b,
          disabled: !t.courses.length,
          className: "w-full h-12 rounded-full text-[15px] font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40",
          children: [jsx(as, {
            size: 18
          }), "导出当前课表备份（.json）"]
        })
      })]
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 36px)"
      }
    })]
  });
};
let shiftKey = "shifts";
let nD = ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#00c7be", "#32ade6", "#007aff", "#5856d6", "#af52de", "#ff2d55", "#a2845e", "#8e8e93"];
let xjt = [{
  id: "st-day",
  name: "白班",
  short: "白",
  color: "#34c759",
  start: "09:00",
  end: "18:00"
}, {
  id: "st-early",
  name: "早班",
  short: "早",
  color: "#32ade6",
  start: "08:00",
  end: "16:00"
}, {
  id: "st-mid",
  name: "中班",
  short: "中",
  color: "#ff9500",
  start: "16:00",
  end: "00:00"
}, {
  id: "st-night",
  name: "晚班",
  short: "晚",
  color: "#5856d6",
  start: "00:00",
  end: "08:00"
}, {
  id: "st-off",
  name: "休息",
  short: "休",
  color: "#8e8e93",
  start: "00:00",
  end: "00:00",
  off: !0
}, {
  id: "st-leave",
  name: "请假",
  short: "假",
  color: "#ff2d55",
  start: "00:00",
  end: "00:00",
  off: !0
}];
function loadShifts() {
  try {
    let t = readCalendar(shiftKey);
    if (t && Array.isArray(t.types) && t.types.length) return {
      types: t.types,
      days: t.days && typeof t.days == "object" ? t.days : {}
    };
  } catch {}
  return {
    types: xjt.map(t => ({
      ...t
    })),
    days: {}
  };
}
function saveShifts(t) {
  saveCalendar(shiftKey, t);
}
let dN = t => String(t).padStart(2, "0");
let uN = t => `${t.getFullYear()}-${dN(t.getMonth() + 1)}-${dN(t.getDate())}`;
let O7 = t => {
  let e = t.match(/(\d{4})-(\d{2})-(\d{2})/);
  return e ? new Date(+e[1], +e[2] - 1, +e[3]) : new Date();
};
function oD(t) {
  if (t.off) return 0;
  let [e, a] = t.start.split(":").map(Number),
    [r, n] = t.end.split(":").map(Number),
    o = r * 60 + n - (e * 60 + a);
  return o <= 0 && (o += 1440), Math.round(o / 60 * 10) / 10;
}
let shiftPatterns = [{
  id: "52",
  name: "做五休二",
  desc: "周一到周五白班，周末休息",
  cycle: []
}, {
  id: "51",
  name: "做六休一",
  desc: "周一到周六白班，周日休息",
  cycle: []
}, {
  id: "big-small",
  name: "大小周",
  desc: "大周做六休一，小周做五休二（从起始日所在周算大周）",
  cycle: []
}, {
  id: "42",
  name: "做四休二",
  desc: "白白白白休休循环",
  cycle: ["st-day", "st-day", "st-day", "st-day", "st-off", "st-off"]
}, {
  id: "3shift",
  name: "三班倒",
  desc: "早早中中晚晚休休循环",
  cycle: ["st-early", "st-early", "st-mid", "st-mid", "st-night", "st-night", "st-off", "st-off"]
}, {
  id: "2shift",
  name: "两班倒",
  desc: "白白夜夜休休循环",
  cycle: ["st-day", "st-day", "st-night", "st-night", "st-off", "st-off"]
}, {
  id: "2on2off",
  name: "上二休二",
  desc: "白白休休循环",
  cycle: ["st-day", "st-day", "st-off", "st-off"]
}];
function Gyt(t) {
  let e = new Set(t.types.map(l => l.id)),
    a = e.has("st-day") ? "st-day" : t.types.find(l => !l.off)?.id,
    r = e.has("st-off") ? "st-off" : t.types.find(l => l.off)?.id,
    n = {},
    o = (l, c) => {
      c && e.has(c) && (n[uN(l)] = {
        t: c
      });
    },
    s = l => (l.getDay() + 6) % 7,
    i = l => new Date(l.getFullYear(), l.getMonth(), l.getDate() - s(l)).getTime();
  for (let l = 0; l < t.days; l++) {
    let c = new Date(t.start.getFullYear(), t.start.getMonth(), t.start.getDate() + l);
    if (t.presetId === "52") o(c, s(c) < 5 ? a : r);else if (t.presetId === "51") o(c, s(c) < 6 ? a : r);else if (t.presetId === "big-small") {
      let u = Math.round((i(c) - i(t.start)) / 6048e5) % 2 === 0;
      o(c, s(c) < (u ? 6 : 5) ? a : r);
    } else {
      let d = t.cycle && t.cycle.length ? t.cycle : shiftPatterns.find(u => u.id === t.presetId)?.cycle || [];
      d.length && o(c, d[l % d.length]);
    }
  }
  return n;
}
function Xyt(t, e, a) {
  let r = new Date(e, a + 1, 0).getDate(),
    n = new Map(),
    o = 0,
    s = 0,
    i = 0,
    l = 0;
  for (let c = 1; c <= r; c++) {
    let d = t.days[`${e}-${dN(a + 1)}-${dN(c)}`];
    if (!d) continue;
    let u = t.types.find(p => p.id === d.t);
    u && (n.set(u.id, (n.get(u.id) || 0) + 1), u.off ? s++ : (o++, i += oD(u)), l += d.ot || 0);
  }
  return {
    workDays: o,
    offDays: s,
    hours: Math.round(i * 10) / 10,
    overtime: Math.round(l * 10) / 10,
    byType: t.types.filter(c => n.has(c.id)).map(c => ({
      type: c,
      days: n.get(c.id)
    }))
  };
}
let qyt = () => `st-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
let Yyt = ["一", "二", "三", "四", "五", "六", "日"];
let Kyt = t => (t.getDay() + 6) % 7;
let pN = t => Number.isInteger(t) ? String(t) : t.toFixed(1);
let Jyt = t => t.off ? "休息 / 不上班" : `${t.start} - ${t.end}`;
let Shifts = ({
  showToast: t,
  onBack: e
}) => {
  let [a, r] = React.useState(() => loadShifts()),
    n = startOfDay(new Date()),
    [o, s] = React.useState({
      y: n.getFullYear(),
      m: n.getMonth()
    }),
    [i, l] = React.useState(null),
    [c, d] = React.useState(!1),
    [u, p] = React.useState(!1),
    m = N => {
      r(N), saveShifts(N);
    },
    f = React.useMemo(() => Xyt(a, o.y, o.m), [a, o]),
    h = new Date(o.y, o.m, 1),
    x = Kyt(h),
    g = new Date(o.y, o.m + 1, 0).getDate(),
    y = [...Array(x).fill(null), ...Array.from({
      length: g
    }, (N, w) => new Date(o.y, o.m, w + 1))];
  for (; y.length % 7;) y.push(null);
  let b = N => a.types.find(w => w.id === N),
    k = N => {
      let w = new Date(o.y, o.m + N, 1);
      s({
        y: w.getFullYear(),
        m: w.getMonth()
      });
    },
    C = o.y === n.getFullYear() && o.m === n.getMonth();
  return jsxs("div", {
    className: "absolute inset-0 flex flex-col",
    children: [jsxs("div", {
      className: "absolute left-0 right-0 z-30 flex items-center justify-between px-4 pointer-events-none",
      style: {
        top: "calc(var(--sa-t,env(safe-area-inset-top,0px)) + 10px)"
      },
      children: [jsx(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 46,
          padding: "0 20px 0 10px"
        },
        children: jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: e,
          className: "flex items-center gap-1 cursor-pointer h-full",
          children: [jsx(Re, {
            size: 26,
            strokeWidth: 3
          }), jsx("span", {
            className: "text-[19px] font-extrabold",
            children: "日历"
          })]
        })
      }), jsxs(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 46,
          padding: "0 22px",
          gap: 24
        },
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => p(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "批量排班",
          children: jsx(_h, {
            size: 24,
            strokeWidth: 2.6
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => d(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "班次设置",
          children: jsx(xi, {
            size: 24,
            strokeWidth: 2.8
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => l(uN(C ? n : h)),
          className: "cursor-pointer flex items-center",
          "aria-label": "排班",
          children: jsx(na, {
            size: 27,
            strokeWidth: 3
          })
        })]
      })]
    }), jsx("div", {
      style: {
        height: "calc(var(--sa-t,env(safe-area-inset-top,0px)) + 68px)"
      },
      className: "shrink-0"
    }), jsxs("div", {
      className: "px-5 pb-2 flex items-end justify-between shrink-0",
      children: [jsxs("div", {
        children: [jsx("div", {
          className: "text-[40px] leading-none font-black",
          children: "排班"
        }), jsxs("div", {
          className: "text-[15px] font-bold mt-1.5",
          style: {
            color: C ? red : "var(--mut)"
          },
          children: [o.y, "年", o.m + 1, "月", C ? " · 本月" : ""]
        })]
      }), jsxs(Glass, {
        style: {
          height: 40,
          padding: "0 6px",
          gap: 2
        },
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => k(-1),
          className: "w-9 h-full flex items-center justify-center cursor-pointer",
          "aria-label": "上个月",
          children: jsx(Re, {
            size: 22,
            strokeWidth: 3
          })
        }), jsx("button", {
          type: "button",
          onClick: () => s({
            y: n.getFullYear(),
            m: n.getMonth()
          }),
          className: "px-2 text-[15px] font-extrabold cursor-pointer",
          style: {
            ...buttonStyle,
            color: C ? "var(--mut)" : red
          },
          children: "今天"
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => k(1),
          className: "w-9 h-full flex items-center justify-center cursor-pointer",
          "aria-label": "下个月",
          children: jsx(He, {
            size: 22,
            strokeWidth: 3
          })
        })]
      })]
    }), jsxs("div", {
      className: "flex-1 min-h-0 overflow-y-auto noscroll pb-28",
      children: [jsx("div", {
        className: "grid grid-cols-7 px-2 pt-2 pb-1",
        children: Yyt.map((N, w) => jsx("div", {
          className: "text-center text-[12px] font-bold",
          style: {
            color: w > 4 ? red : "var(--mut)"
          },
          children: N
        }, N))
      }), jsx("div", {
        className: "grid grid-cols-7 px-2",
        style: {
          borderTop: "1px solid var(--line)"
        },
        children: y.map((N, w) => {
          if (!N) return jsx("div", {
            style: {
              height: 78,
              borderBottom: "1px solid var(--line)"
            }
          }, w);
          let S = uN(N),
            L = a.days[S],
            M = b(L?.t),
            T = sameDay(N, n);
          return jsxs("button", {
            type: "button",
            style: {
              ...buttonStyle,
              height: 78,
              borderBottom: "1px solid var(--line)"
            },
            onClick: () => l(S),
            className: "flex flex-col items-center pt-1 gap-1 cursor-pointer min-w-0 px-[2px]",
            children: [jsx("span", {
              className: "num text-[16px] leading-none flex items-center justify-center rounded-full",
              style: {
                width: 26,
                height: 26,
                background: T ? red : void 0,
                color: T ? "#fff" : w % 7 > 4 ? red : "var(--fg)"
              },
              children: N.getDate()
            }), M ? jsx("div", {
              className: "w-full",
              style: {
                opacity: M.off ? .75 : 1
              },
              children: jsx(z7, {
                title: M.name,
                color: M.color
              })
            }) : jsx("div", {
              style: {
                height: 20
              }
            }), L?.ot ? jsxs("span", {
              className: "text-[10px] font-extrabold leading-none",
              style: {
                color: "#ff9500"
              },
              children: ["加班 ", pN(L.ot), "h"]
            }) : L?.note ? jsx("span", {
              className: "text-[10px] leading-none truncate w-full text-center",
              style: {
                color: "var(--mut)"
              },
              children: L.note
            }) : null]
          }, w);
        })
      }), jsxs(Es, {
        children: [jsx("div", {
          className: "grid grid-cols-4 py-4",
          children: [["出勤", `${f.workDays}`, "天"], ["休息", `${f.offDays}`, "天"], ["工时", pN(f.hours), "小时"], ["加班", pN(f.overtime), "小时"]].map(([N, w, S]) => jsxs("div", {
            className: "flex flex-col items-center",
            children: [jsx("span", {
              className: "text-[12px] font-bold",
              style: {
                color: "var(--mut)"
              },
              children: N
            }), jsx("span", {
              className: "num text-[26px] leading-tight",
              style: {
                color: N === "加班" && f.overtime ? "#ff9500" : void 0
              },
              children: w
            }), jsx("span", {
              className: "text-[11px] font-semibold",
              style: {
                color: "var(--mut2)"
              },
              children: S
            })]
          }, N))
        }), f.byType.length > 0 && jsx("div", {
          className: "flex flex-wrap gap-2 px-5 pb-4",
          children: f.byType.map(({
            type: N,
            days: w
          }) => jsxs("span", {
            className: "inline-flex items-center gap-1.5 rounded-full px-3 text-[13px] font-bold",
            style: {
              height: 30,
              background: hh(N.color, 20, "transparent"),
              color: hh(N.color, 62, "#000")
            },
            children: [jsx("span", {
              className: "rounded-full",
              style: {
                width: 8,
                height: 8,
                background: N.color
              }
            }), N.name, " ", w, " 天"]
          }, N.id))
        })]
      }), f.workDays + f.offDays === 0 && jsx("div", {
        className: "text-center text-[14px] font-semibold px-10 mt-6",
        style: {
          color: "var(--mut)"
        },
        children: "这个月还没排班：点某一天选班次，或者点右上角的魔法棒按「做五休二 / 三班倒」一键排好"
      })]
    }), i && jsx(ShiftDay, {
      date: i,
      d: a,
      onClose: () => l(null),
      commit: m
    }), c && jsx(ShiftEditor, {
      d: a,
      onClose: () => d(!1),
      commit: m,
      showToast: t
    }), u && jsx(BatchShifts, {
      d: a,
      ym: o,
      onClose: () => p(!1),
      commit: m,
      showToast: t
    })]
  });
};
let ShiftDay = ({
  date: t,
  d: e,
  onClose: a,
  commit: r
}) => {
  let [n, o] = React.useState(t),
    s = O7(n),
    i = e.days[n],
    l = d => {
      let u = {
        ...e.days
      };
      if (d === null) delete u[n];else {
        let p = {
          t: i?.t || "",
          ...i,
          ...d
        };
        p.t ? (p.ot || delete p.ot, p.note || delete p.note, u[n] = p) : delete u[n];
      }
      r({
        ...e,
        days: u
      });
    },
    c = d => o(uN(addDays(s, d)));
  return jsxs(Sheet, {
    onClose: a,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-5 pt-5",
      children: [jsx(RoundButton, {
        onClick: a,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsxs("div", {
        className: "flex items-center gap-3",
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => c(-1),
          className: "cursor-pointer",
          children: jsx(Re, {
            size: 22,
            strokeWidth: 3
          })
        }), jsxs("div", {
          className: "text-center",
          children: [jsxs("div", {
            className: "text-[19px] font-extrabold",
            children: [s.getMonth() + 1, "月", s.getDate(), "日"]
          }), jsxs("div", {
            className: "text-[12px] font-bold",
            style: {
              color: "var(--mut)"
            },
            children: ["星期", Yyt[Kyt(s)]]
          })]
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => c(1),
          className: "cursor-pointer",
          children: jsx(He, {
            size: 22,
            strokeWidth: 3
          })
        })]
      }), jsx(RoundButton, {
        onClick: a,
        tint: red,
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3.2,
          color: "#fff"
        })
      })]
    }), jsx(Es, {
      children: e.types.map((d, u) => jsxs("button", {
        type: "button",
        style: {
          ...buttonStyle,
          minHeight: 60,
          borderBottom: u === e.types.length - 1 ? void 0 : "1px solid var(--line)"
        },
        onClick: () => i?.t === d.id ? l(null) : l({
          t: d.id
        }),
        className: "w-full flex items-center gap-3 px-5 cursor-pointer text-left",
        children: [jsx("span", {
          className: "rounded-full shrink-0 flex items-center justify-center text-[14px] font-black text-white",
          style: {
            width: 34,
            height: 34,
            background: d.color
          },
          children: d.short
        }), jsxs("span", {
          className: "flex-1 min-w-0",
          children: [jsx("span", {
            className: "block text-[17px] font-bold",
            children: d.name
          }), jsxs("span", {
            className: "block text-[13px] font-medium",
            style: {
              color: "var(--mut)"
            },
            children: [Jyt(d), d.off ? "" : ` · ${pN(oD(d))} 小时`]
          })]
        }), i?.t === d.id && jsx(Ce, {
          size: 24,
          strokeWidth: 3.2,
          color: red
        })]
      }, d.id))
    }), jsxs(Es, {
      children: [jsxs(Field, {
        label: "加班",
        last: !1,
        children: [jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            width: 36,
            height: 36,
            background: "var(--chip)"
          },
          onClick: () => l({
            ot: Math.max(0, (i?.ot || 0) - .5)
          }),
          disabled: !i,
          className: "rounded-full flex items-center justify-center cursor-pointer disabled:opacity-40",
          children: jsx(Hu, {
            size: 18,
            strokeWidth: 3
          })
        }), jsxs("span", {
          className: "num text-[19px] w-16 text-center",
          children: [pN(i?.ot || 0), " h"]
        }), jsx("button", {
          type: "button",
          style: {
            ...buttonStyle,
            width: 36,
            height: 36,
            background: "var(--chip)"
          },
          onClick: () => l({
            ot: Math.min(24, (i?.ot || 0) + .5)
          }),
          disabled: !i,
          className: "rounded-full flex items-center justify-center cursor-pointer disabled:opacity-40",
          children: jsx(na, {
            size: 18,
            strokeWidth: 3
          })
        })]
      }), jsx(Field, {
        label: "备注",
        last: !0,
        children: jsx("input", {
          value: i?.note || "",
          disabled: !i,
          onChange: d => l({
            note: d.target.value.slice(0, 20)
          }),
          placeholder: i ? "例如：代班 / 调休" : "先选班次",
          className: "text-right text-[17px] font-medium bg-transparent outline-none w-44 disabled:opacity-40"
        })
      })]
    }), i && jsx(Es, {
      children: jsx("button", {
        type: "button",
        style: buttonStyle,
        onClick: () => l(null),
        className: "w-full h-14 text-[17px] font-bold cursor-pointer",
        children: jsx("span", {
          style: {
            color: red
          },
          children: "清除这一天的排班"
        })
      })
    }), jsx("div", {
      className: "h-10"
    })]
  });
};
let ShiftEditor = ({
  d: t,
  onClose: e,
  commit: a,
  showToast: r
}) => {
  let [n, o] = React.useState(null),
    s = t.types.find(d => d.id === n),
    i = d => a({
      ...t,
      types: t.types.map(u => u.id === n ? {
        ...u,
        ...d
      } : u)
    }),
    l = () => {
      let d = {
        id: qyt(),
        name: "新班次",
        short: "新",
        color: nD[t.types.length % nD.length],
        start: "09:00",
        end: "18:00"
      };
      a({
        ...t,
        types: [...t.types, d]
      }), o(d.id);
    },
    c = () => {
      if (!s) return;
      if (t.types.length <= 1) return r("至少保留一个班次");
      let d = Object.fromEntries(Object.entries(t.days).filter(([, u]) => u.t !== s.id));
      a({
        types: t.types.filter(u => u.id !== s.id),
        days: d
      }), o(null);
    };
  return jsxs(Sheet, {
    onClose: e,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-5 pt-5",
      children: [s ? jsx(RoundButton, {
        onClick: () => o(null),
        children: jsx(Re, {
          size: 24,
          strokeWidth: 3
        })
      }) : jsx(RoundButton, {
        onClick: e,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("div", {
        className: "text-[19px] font-extrabold",
        children: s ? "编辑班次" : "班次设置"
      }), s ? jsx(RoundButton, {
        onClick: () => o(null),
        tint: red,
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3.2,
          color: "#fff"
        })
      }) : jsx(RoundButton, {
        onClick: l,
        children: jsx(na, {
          size: 24,
          strokeWidth: 3
        })
      })]
    }), !s && jsx(Es, {
      children: t.types.map((d, u) => jsxs("button", {
        type: "button",
        style: {
          ...buttonStyle,
          minHeight: 60,
          borderBottom: u === t.types.length - 1 ? void 0 : "1px solid var(--line)"
        },
        onClick: () => o(d.id),
        className: "w-full flex items-center gap-3 px-5 cursor-pointer text-left",
        children: [jsx("span", {
          className: "rounded-full shrink-0 flex items-center justify-center text-[14px] font-black text-white",
          style: {
            width: 34,
            height: 34,
            background: d.color
          },
          children: d.short
        }), jsxs("span", {
          className: "flex-1 min-w-0",
          children: [jsx("span", {
            className: "block text-[17px] font-bold",
            children: d.name
          }), jsx("span", {
            className: "block text-[13px] font-medium",
            style: {
              color: "var(--mut)"
            },
            children: Jyt(d)
          })]
        }), jsx(He, {
          size: 20,
          strokeWidth: 2.6,
          color: "var(--mut2)"
        })]
      }, d.id))
    }), s && jsxs(jsxRuntime.Fragment, {
      children: [jsxs(Es, {
        children: [jsx(Field, {
          label: "名称",
          children: jsx("input", {
            value: s.name,
            onChange: d => i({
              name: d.target.value.slice(0, 8)
            }),
            className: "text-right text-[17px] font-medium bg-transparent outline-none w-40"
          })
        }), jsx(Field, {
          label: "短名",
          last: !0,
          children: jsx("input", {
            value: s.short,
            onChange: d => i({
              short: d.target.value.slice(0, 2)
            }),
            className: "text-right text-[17px] font-medium bg-transparent outline-none w-40"
          })
        })]
      }), jsx(Es, {
        children: jsx("div", {
          className: "flex flex-wrap gap-3 p-5",
          children: nD.map(d => jsx("button", {
            type: "button",
            style: {
              ...buttonStyle,
              width: 36,
              height: 36,
              background: d,
              boxShadow: s.color === d ? `0 0 0 3px var(--card), 0 0 0 5px ${d}` : void 0
            },
            onClick: () => i({
              color: d
            }),
            className: "rounded-full cursor-pointer flex items-center justify-center",
            children: s.color === d && jsx(Ce, {
              size: 18,
              strokeWidth: 3.4,
              color: "#fff"
            })
          }, d))
        })
      }), jsxs(Es, {
        children: [jsx(Field, {
          label: "休息类（不算出勤）",
          last: !!s.off,
          children: jsx(Switch, {
            on: !!s.off,
            onChange: d => i({
              off: d
            })
          })
        }), !s.off && jsxs(jsxRuntime.Fragment, {
          children: [jsx(Field, {
            label: "上班",
            children: jsx(fh, {
              type: "time",
              value: s.start,
              text: s.start,
              onChange: d => i({
                start: d
              })
            })
          }), jsx(Field, {
            label: "下班",
            last: !0,
            children: jsx(fh, {
              type: "time",
              value: s.end,
              text: s.end,
              onChange: d => i({
                end: d
              })
            })
          })]
        })]
      }), !s.off && jsxs("div", {
        className: "text-[13px] font-semibold px-8 mt-2",
        style: {
          color: "var(--mut)"
        },
        children: ["时长 ", pN(oD(s)), " 小时", s.end <= s.start ? "（跨零点，下班算第二天）" : ""]
      }), jsx(Es, {
        children: jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: c,
          className: "w-full h-14 text-[17px] font-bold cursor-pointer",
          children: jsx("span", {
            style: {
              color: red
            },
            children: "删除这个班次"
          })
        })
      })]
    }), jsx("div", {
      className: "h-10"
    })]
  });
};
let BatchShifts = ({
  d: t,
  ym: e,
  onClose: a,
  commit: r,
  showToast: n
}) => {
  let [o, s] = React.useState("52"),
    [i, l] = React.useState(() => {
      let C = new Date();
      return uN(C.getFullYear() === e.y && C.getMonth() === e.m ? C : new Date(e.y, e.m, 1));
    }),
    [c, d] = React.useState(31),
    [u, p] = React.useState(!1),
    [m, f] = React.useState([]),
    h = o === "custom";
  React.useEffect(() => {
    if (!h) {
      let C = shiftPatterns.find(N => N.id === o);
      C?.cycle.length && f(C.cycle.filter(N => t.types.some(w => w.id === N)));
    }
  }, [o]);
  let x = () => Gyt({
      presetId: h ? void 0 : o,
      cycle: h ? m : void 0,
      start: O7(i),
      days: c,
      types: t.types
    }),
    g = () => {
      let C = x(),
        N = Object.keys(C);
      if (!N.length) return n(h ? "先在下面选几个班次组成循环" : "这个方案需要「白班 / 休息」等默认班次，可以改用自定义循环");
      let w = {
          ...t.days
        },
        S = 0;
      for (let L of N) (u || !w[L]) && (w[L] = {
        ...C[L],
        ...(u && w[L]?.note ? {
          note: w[L].note
        } : {})
      }, S++);
      r({
        ...t,
        days: w
      }), n(`已排好 ${S} 天`), a();
    },
    y = () => {
      let C = `${e.y}-${dN(e.m + 1)}-`;
      r({
        ...t,
        days: Object.fromEntries(Object.entries(t.days).filter(([N]) => !N.startsWith(C)))
      }), n(`已清空 ${e.m + 1} 月的排班`), a();
    },
    b = [...shiftPatterns.map(C => ({
      v: C.id,
      t: C.name
    })), {
      v: "custom",
      t: "自定义循环"
    }],
    k = h ? "按下面选的班次依次循环" : shiftPatterns.find(C => C.id === o)?.desc;
  return jsxs(Sheet, {
    onClose: a,
    z: 60,
    children: [jsxs("div", {
      className: "flex items-center justify-between px-5 pt-5",
      children: [jsx(RoundButton, {
        onClick: a,
        children: jsx(Xt, {
          size: 22,
          strokeWidth: 2.8
        })
      }), jsx("div", {
        className: "text-[19px] font-extrabold",
        children: "批量排班"
      }), jsx(RoundButton, {
        onClick: g,
        tint: red,
        children: jsx(Ce, {
          size: 24,
          strokeWidth: 3.2,
          color: "#fff"
        })
      })]
    }), jsxs(Es, {
      children: [jsx(Field, {
        label: "方案",
        children: jsx(_g, {
          value: o,
          text: b.find(C => C.v === o)?.t,
          options: b,
          onChange: s
        })
      }), jsx(Field, {
        label: "起始日",
        children: jsx(fh, {
          type: "date",
          value: i,
          text: `${O7(i).getMonth() + 1}月${O7(i).getDate()}日`,
          onChange: l
        })
      }), jsx(Field, {
        label: "排多久",
        children: jsx(_g, {
          value: String(c),
          text: `${c} 天`,
          options: [7, 14, 28, 31, 60, 90, 180, 365].map(C => ({
            v: String(C),
            t: `${C} 天`
          })),
          onChange: C => d(+C)
        })
      }), jsx(Field, {
        label: "覆盖已有排班",
        last: !0,
        children: jsx(Switch, {
          on: u,
          onChange: p
        })
      })]
    }), jsxs("div", {
      className: "text-[13px] font-semibold px-8 mt-2 leading-relaxed",
      style: {
        color: "var(--mut)"
      },
      children: [k, u ? "" : "。只填没排班的日子，已排的不动"]
    }), (h || m.length > 0) && jsxs(Es, {
      children: [jsxs("div", {
        className: "px-5 pt-4 text-[13px] font-bold",
        style: {
          color: "var(--mut)"
        },
        children: ["循环顺序", h ? "（点下面的班次添加，点这里的删除）" : "（可点击删除后改成自定义）"]
      }), jsxs("div", {
        className: "flex flex-wrap gap-2 px-5 py-3 min-h-[56px]",
        children: [m.length === 0 && jsx("span", {
          className: "text-[14px]",
          style: {
            color: "var(--mut2)"
          },
          children: "还没选"
        }), m.map((C, N) => {
          let w = t.types.find(S => S.id === C);
          return w ? jsx("button", {
            type: "button",
            style: {
              ...buttonStyle,
              height: 34,
              background: hh(w.color, 22, "transparent"),
              color: hh(w.color, 62, "#000")
            },
            onClick: () => {
              s("custom"), f(m.filter((S, L) => L !== N));
            },
            className: "rounded-full px-3 text-[14px] font-extrabold cursor-pointer",
            children: w.name
          }, N) : null;
        })]
      }), jsx("div", {
        className: "flex flex-wrap gap-2 px-5 pb-4",
        style: {
          borderTop: "1px solid var(--line)",
          paddingTop: 12
        },
        children: t.types.map(C => jsxs("button", {
          type: "button",
          style: {
            ...buttonStyle,
            height: 34,
            background: C.color
          },
          onClick: () => {
            s("custom"), f([...m, C.id]);
          },
          className: "rounded-full px-3 text-[14px] font-extrabold text-white cursor-pointer",
          children: ["+ ", C.name]
        }, C.id))
      })]
    }), jsx(Es, {
      children: jsx("button", {
        type: "button",
        style: buttonStyle,
        onClick: y,
        className: "w-full h-14 text-[17px] font-bold cursor-pointer",
        children: jsxs("span", {
          style: {
            color: red
          },
          children: ["清空 ", e.m + 1, " 月的全部排班"]
        })
      })
    }), jsx("div", {
      className: "h-10"
    })]
  });
};
let weekdays = ["日", "一", "二", "三", "四", "五", "六"];
let viewModes = [{
  id: "compact",
  name: "紧凑"
}, {
  id: "stack",
  name: "叠放"
}, {
  id: "detail",
  name: "详细信息"
}, {
  id: "list",
  name: "列表"
}];
let Cw = 46;
let Mw = 52;
let mN = "var(--sa-t,env(safe-area-inset-top,0px))";
let H7 = `calc(${mN} + 68px)`;
let _yt = t => t.getDay() === 0 || t.getDay() === 6;
let isCourse = t => t.startsWith("course:");
let Calendar = ({
  settings: t,
  onBackToDesktop: a,
  showToast: r
}) => {
  let [o, s] = React.useState(() => loadSchedule()),
    [i, l] = React.useState("month"),
    [c, d] = React.useState(startOfDay(new Date())),
    [u, p] = React.useState({
      y: new Date().getFullYear(),
      m: new Date().getMonth()
    }),
    [m, f] = React.useState(0),
    [h, x] = React.useState(!1),
    [g, y] = React.useState(!1),
    [b, k] = React.useState(null),
    [C, N] = React.useState(!1),
    [w, S] = React.useState(null),
    [L, M] = React.useState(null),
    [T, A] = React.useState(null),
    [D, j] = React.useState(!1),
    [E, Y] = React.useState(!1),
    [G, mt] = React.useState(() => new Date()),
    [$, O] = React.useState(() => loadCourses()),
    F = startOfDay(G);
  React.useEffect(() => {
    let ot = window.setInterval(() => mt(new Date()), 3e4),
      jt = event => O(event.detail);
    return window.addEventListener("u2:calendar-courses", jt), () => {
      window.clearInterval(ot), window.removeEventListener("u2:calendar-courses", jt);
    };
  }, []);
  let tt = ot => {
      s(ot), saveSchedule(ot);
    },
    it = ot => o.cals.find(jt => jt.id === ot)?.color || red,
    nt = !!o.cals.find(ot => ot.id === "course")?.on,
    J = (ot, jt = "sum") => {
      let Rt = holidayEvents(o.cals, ot),
        Nt = qT(o.events, o.cals, ot).filter(xt => !(xt.kind === "reminder" && xt.done && !o.showDoneReminders)),
        Oe = [...Rt];
      if (jt === "sum" && nt) {
        let xt = coursesOnDay($, ot).length;
        if (xt) {
          let Kt = startOfDay(ot).getTime();
          Oe.push({
            id: `coursesum:${Kt}`,
            title: `${xt} 节课`,
            allDay: !0,
            start: Kt,
            end: Kt,
            calId: "course",
            repeat: "none",
            readonly: !0
          });
        }
      }
      return [...Oe, ...Nt];
    },
    Z = (ot = c) => {
      let Rt = sameDay(ot, new Date()) ? Math.min(22, new Date().getHours() + 1) : 9,
        Nt = new Date(ot.getFullYear(), ot.getMonth(), ot.getDate(), Rt, 0).getTime();
      return {
        id: "",
        title: "",
        allDay: !1,
        start: Nt,
        end: Nt + 36e5,
        calId: "main",
        repeat: "none",
        kind: "event"
      };
    },
    rt = ot => {
      if (!ot.title.trim()) {
        r("请输入标题");
        return;
      }
      let jt = {
        ...ot,
        title: ot.title.trim()
      };
      jt.kind === "reminder" ? jt = {
        ...jt,
        end: jt.start
      } : jt.end < jt.start && (jt = {
        ...jt,
        end: jt.start
      }), jt.id || (jt = {
        ...jt,
        id: `ev-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`
      });
      let Rt = o.events.some(Nt => Nt.id === jt.id);
      tt({
        ...o,
        events: Rt ? o.events.map(Nt => Nt.id === jt.id ? jt : Nt) : [...o.events, jt]
      }), M(null);
    },
    P = ot => {
      tt({
        ...o,
        events: o.events.filter(jt => jt.id !== ot)
      }), M(null);
    },
    I = ot => tt({
      ...o,
      events: o.events.map(jt => jt.id === ot.id ? {
        ...jt,
        done: !jt.done
      } : jt)
    }),
    et = ot => {
      if (isCourse(ot.id)) {
        A({
          focus: ot.id.split(":")[1]
        });
        return;
      }
      if (ot.readonly) {
        ot.id.startsWith("coursesum:") && A({});
        return;
      }
      M(o.events.find(jt => jt.id === ot.id) || ot);
    },
    Bt = (ot, jt) => {
      d(new Date(ot, jt, 1)), p({
        y: ot,
        m: jt
      }), f(Rt => Rt + 1), l("month");
    },
    Yt = () => {
      p({
        y: c.getFullYear(),
        m: c.getMonth()
      }), f(ot => ot + 1), l("month");
    },
    ue = () => {
      d(F), (i === "month" || i === "year") && (p({
        y: F.getFullYear(),
        m: F.getMonth()
      }), f(ot => ot + 1));
    },
    Se = React.useMemo(() => {
      if (w === null) return [];
      let ot = w.trim().toLowerCase();
      if (!ot) return [];
      let jt = o.events.filter(Nt => (Nt.title + (Nt.loc || "") + (Nt.note || "")).toLowerCase().includes(ot)).sort((Nt, Oe) => Nt.start - Oe.start);
      return [...$.courses.filter(Nt => (Nt.name + (Nt.room || "") + (Nt.teacher || "")).toLowerCase().includes(ot)).map(Nt => ({
        kind: "course",
        id: Nt.id,
        title: Nt.name,
        sub: `${["", "周一", "周二", "周三", "周四", "周五", "周六", "周日"][Nt.weekday]} 第${Nt.start}-${Nt.end}节${Nt.room ? " · " + Nt.room : ""}`,
        color: Nt.color,
        start: 0
      })), ...jt.map(Nt => ({
        kind: "event",
        id: Nt.id,
        title: Nt.title,
        sub: Nt.allDay ? "全天" : `${cm(Nt.start)} – ${cm(Nt.end)}${Nt.loc ? " · " + Nt.loc : ""}`,
        color: it(Nt.calId),
        start: Nt.start
      }))];
    }, [w, o.events, $.courses]),
    re = i === "year" ? "桌面" : i === "month" ? `${u.y}年` : Cq(c.getMonth()),
    dt = () => {
      i === "year" ? a() : i === "month" ? (d(new Date(u.y, u.m, 1)), f(ot => ot + 1), l("year")) : Yt();
    },
    pt = i === "day" ? "list" : o.viewMode;
  return D ? jsxs("div", {
    className: "cal2 relative w-full h-full overflow-hidden",
    children: [jsx("style", {
      children: calendarStyles
    }), jsx(Shifts, {
      showToast: r,
      onBack: () => j(!1)
    })]
  }) : T ? jsxs("div", {
    className: "cal2 relative w-full h-full overflow-hidden",
    children: [jsx("style", {
      children: calendarStyles
    }), jsx(Timetable, {
      settings: t,
      showToast: r,
      focusId: T.focus,
      onBack: () => A(null)
    })]
  }) : jsxs("div", {
    className: "cal2 relative w-full h-full overflow-hidden select-none",
    style: buttonStyle,
    children: [jsx("style", {
      children: calendarStyles
    }), i === "year" && jsx(YearView, {
      base: c,
      today: F,
      onPick: Bt
    }, `y${m}`), i === "month" && o.viewMode !== "list" && jsx(MonthView, {
      base: c,
      today: F,
      viewMode: o.viewMode,
      itemsOn: J,
      colorOf: it,
      depA: o,
      depB: $,
      onPick: ot => {
        d(ot), l("day"), Y(!1);
      },
      onPinned: (ot, jt) => p({
        y: ot,
        m: jt
      })
    }, `m${m}-${o.viewMode}`), i === "month" && o.viewMode === "list" && jsx(ListView, {
      base: c,
      today: F,
      itemsOn: J,
      colorOf: it,
      onOpen: et,
      onPinned: (ot, jt) => p({
        y: ot,
        m: jt
      }),
      onPick: ot => {
        d(ot), l("day"), Y(!1);
      }
    }, `a${m}`), i === "day" && jsx(DayView, {
      cur: c,
      setCur: d,
      today: F,
      now: G,
      listMode: E,
      itemsOn: J,
      colorOf: it,
      slots: nt ? coursesOnDay($, c) : [],
      onOpen: et,
      onToggleDone: I,
      onNew: ot => M({
        ...Z(c),
        start: ot,
        end: ot + 36e5
      })
    }), (i === "year" || i === "month" && o.viewMode === "list") && jsx("div", {
      className: "absolute left-0 right-0 top-0 z-20 pointer-events-none",
      style: {
        height: `calc(${mN} + 74px)`,
        background: "linear-gradient(var(--bg) 62%, transparent)"
      }
    }), jsxs("div", {
      className: "absolute left-0 right-0 z-30 flex items-center justify-between px-4 pointer-events-none",
      style: {
        top: `calc(${mN} + 10px)`
      },
      children: [jsx(Glass, {
        className: "pointer-events-auto cursor-pointer",
        style: {
          height: 46,
          padding: "0 20px 0 10px",
          gap: 4
        },
        children: jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: dt,
          className: "flex items-center gap-1 cursor-pointer h-full",
          children: [jsx(Re, {
            size: 26,
            strokeWidth: 3
          }), jsx("span", {
            className: "text-[19px] font-extrabold",
            children: re
          })]
        })
      }), jsxs(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 46,
          padding: "0 22px",
          gap: 24
        },
        children: [i !== "year" && jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => i === "day" ? Y(ot => !ot) : x(ot => !ot),
          className: "cursor-pointer flex items-center",
          "aria-label": "视图",
          children: jsx(ViewIcon, {
            mode: pt,
            size: 25
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => S(""),
          className: "cursor-pointer flex items-center",
          "aria-label": "搜索",
          children: jsx(yr, {
            size: 25,
            strokeWidth: 3
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => M(Z(i === "year" ? F : c)),
          className: "cursor-pointer flex items-center",
          "aria-label": "新建",
          children: jsx(na, {
            size: 27,
            strokeWidth: 3
          })
        })]
      })]
    }), h && jsxs(jsxRuntime.Fragment, {
      children: [jsx("div", {
        className: "absolute inset-0 z-40",
        onClick: () => x(!1)
      }), jsxs("div", {
        className: "pop-in absolute right-4 z-50 glass py-2",
        style: {
          top: `calc(${mN} + 64px)`,
          width: 232,
          borderRadius: 30
        },
        children: [viewModes.filter(ot => ot.id !== "list").map(ot => jsx(MenuItem, {
          on: o.viewMode === ot.id,
          icon: jsx(ViewIcon, {
            mode: ot.id,
            size: 26
          }),
          text: ot.name,
          onClick: () => {
            tt({
              ...o,
              viewMode: ot.id
            }), x(!1);
          }
        }, ot.id)), jsx("div", {
          className: "mx-5 my-1.5",
          style: {
            height: 1,
            background: "var(--line)"
          }
        }), jsx(MenuItem, {
          on: o.viewMode === "list",
          icon: jsx(ViewIcon, {
            mode: "list",
            size: 26
          }),
          text: "列表",
          onClick: () => {
            tt({
              ...o,
              viewMode: "list"
            }), x(!1);
          }
        })]
      })]
    }), jsxs("div", {
      className: "absolute left-0 right-0 z-30 flex items-center justify-between px-4 pointer-events-none",
      style: {
        bottom: "calc(var(--sa-b,env(safe-area-inset-bottom,0px)) + 14px)"
      },
      children: [jsx(Glass, {
        className: "pointer-events-auto",
        style: {
          height: 52
        },
        children: jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: ue,
          className: "cal-today h-full text-[19px] font-extrabold cursor-pointer",
          children: "Today"
        })
      }), jsxs(Glass, {
        className: "cal-actions pointer-events-auto",
        style: {
          height: 52,
          padding: "0 26px",
          gap: 30
        },
        children: [jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => y(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "日历",
          children: jsx(Zx, {
            size: 27,
            strokeWidth: 2.6
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => A({}),
          className: "cursor-pointer flex items-center",
          "aria-label": "课程表",
          children: jsx(lE, {
            size: 28,
            strokeWidth: 2.4
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => j(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "排班",
          children: jsx(yct, {
            size: 26,
            strokeWidth: 2.4
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => N(!0),
          className: "cursor-pointer flex items-center",
          "aria-label": "收件箱",
          children: jsx(Ym, {
            size: 27,
            strokeWidth: 2.6
          })
        })]
      })]
    }), w !== null && jsx(Search, {
      value: w,
      onChange: S,
      onClose: () => S(null),
      results: Se,
      showToast: r,
      onPick: ot => {
        if (S(null), ot.kind === "course") A({
          focus: ot.id
        });else {
          let jt = o.events.find(Rt => Rt.id === ot.id);
          jt && (d(startOfDay(new Date(jt.start))), l("day"), Y(!1));
        }
      }
    }), g && jsx(CalendarList, {
      cals: o.cals,
      showDeclined: !!o.showDeclined,
      showDone: !!o.showDoneReminders,
      onToggle: ot => tt({
        ...o,
        cals: o.cals.map(jt => jt.id === ot ? {
          ...jt,
          on: !jt.on
        } : jt)
      }),
      onInfo: ot => k(o.cals.find(jt => jt.id === ot) || null),
      onAdd: () => k({
        id: "",
        name: "",
        color: rD[o.cals.length % rD.length],
        on: !0,
        group: "mine"
      }),
      onFlag: (ot, jt) => tt({
        ...o,
        [ot]: jt
      }),
      onClose: () => y(!1)
    }), b && jsx(CalendarEditor, {
      cal: b,
      onClose: () => k(null),
      onSave: ot => {
        let jt = ot.id ? o.cals.map(Rt => Rt.id === ot.id ? ot : Rt) : [...o.cals, {
          ...ot,
          id: `cal-${Date.now().toString(36)}`
        }];
        tt({
          ...o,
          cals: jt
        }), k(null);
      },
      onDelete: b.id ? () => {
        tt({
          ...o,
          cals: o.cals.filter(ot => ot.id !== b.id),
          events: o.events.filter(ot => ot.calId !== b.id)
        }), k(null);
      } : void 0
    }), C && jsx(Inbox, {
      replied: o.events.filter(ot => ot.invitees?.trim()),
      onClose: () => N(!1)
    }), L && jsx(EventEditor, {
      init: L,
      cals: o.cals,
      onClose: () => M(null),
      onSave: rt,
      onDelete: P
    })]
  });
};
let MenuItem = ({
  on: t,
  icon: e,
  text: a,
  onClick: r
}) => jsxs("button", {
  type: "button",
  style: buttonStyle,
  onClick: r,
  className: "w-full flex items-center gap-3 pl-4 pr-6 cursor-pointer",
  children: [jsx("span", {
    className: "w-6 shrink-0 flex justify-center",
    children: t && jsx(Ce, {
      size: 21,
      strokeWidth: 3.2
    })
  }), jsx("span", {
    className: "shrink-0 flex items-center justify-center w-8",
    children: e
  }), jsx("span", {
    className: "text-[19px] font-bold",
    style: {
      height: 52,
      display: "flex",
      alignItems: "center"
    },
    children: a
  })]
});
function wjt(t, e, a) {
  let r = [];
  for (let n = 0; n < a; n++) {
    let o = new Date(t.getFullYear(), t.getMonth() - e + n, 1),
      s = o.getFullYear(),
      i = o.getMonth(),
      l = new Date(s, i + 1, 0).getDate(),
      c = o.getDay(),
      d = [...Array(c).fill(null), ...Array.from({
        length: l
      }, (p, m) => new Date(s, i, m + 1))];
    for (; d.length % 7;) d.push(null);
    let u = [];
    for (let p = 0; p < d.length; p += 7) u.push(d.slice(p, p + 7));
    r.push({
      y: s,
      m: i,
      first: c,
      weeks: u
    });
  }
  return r;
}
let Ajt = 56;
let Njt = 260;
let $yt = t => t < 100 ? 0 : Math.max(1, Math.min(9, Math.floor((t - 52) / 22)));
let MonthView = ({
  base: t,
  today: e,
  viewMode: a,
  itemsOn: r,
  colorOf: n,
  onPick: o,
  onPinned: s,
  depA: i,
  depB: l
}) => {
  let c = React.useRef(t),
    d = React.useRef(r);
  d.current = r;
  let u = React.useRef(n);
  u.current = n;
  let p = React.useRef(o);
  p.current = o;
  let m = 12,
    f = React.useMemo(() => wjt(c.current, m, 40), []),
    h = React.useRef(null),
    x = React.useRef(null),
    g = React.useRef([]),
    [y, b] = React.useState(m),
    k = React.useRef(m),
    C = React.useRef(0),
    N = React.useRef(null),
    w = React.useRef(monthSizeCache && monthSizeCache.mode === a ? monthSizeCache.h : a === "stack" ? 78 : 120),
    S = React.useRef(w.current),
    [L, M] = React.useState(() => $yt(w.current)),
    T = React.useRef(L),
    A = Math.max(1, L),
    D = React.useRef(null);
  GT(h, {
    start: ($, O) => {
      let F = h.current;
      if (!F) return;
      let U = F.scrollTop + O,
        V = 0;
      for (let z = 0; z < g.current.length; z++) {
        let lt = g.current[z];
        if (lt && lt.offsetTop <= U) V = z;else break;
      }
      let _ = U - (g.current[V]?.offsetTop || 0);
      D.current = _ < Cw ? {
        si: V,
        inLabel: !0,
        off: _,
        frac: 0,
        cy: O
      } : {
        si: V,
        inLabel: !1,
        off: 0,
        frac: (_ - Cw) / w.current,
        cy: O
      };
    },
    move: ($, O, F) => {
      let U = h.current,
        V = D.current;
      if (!U || !V) return;
      V.cy = F;
      let _ = N.current ?? (N.current = w.current),
        z = Math.max(Ajt, Math.min(Njt, _ * $));
      w.current = z, U.style.setProperty("--rh", `${z}px`);
      let lt = g.current[V.si];
      lt && (U.scrollTop = Math.max(0, lt.offsetTop + (V.inLabel ? V.off : Cw + V.frac * z) - V.cy));
      let kt = $yt(z);
      kt !== T.current && (T.current = kt, M(kt));
    },
    end: () => {
      N.current = null, D.current = null, monthSizeCache = {
        mode: a,
        h: w.current
      };
    }
  }), React.useLayoutEffect(() => {
    let $ = h.current,
      O = g.current[m],
      F = x.current;
    if (!$ || !O || !F) return;
    let U = c.current,
      V = Math.floor((new Date(U.getFullYear(), U.getMonth(), 1).getDay() + U.getDate() - 1) / 7);
    $.scrollTop = O.offsetTop + Cw - F.offsetHeight + (sameDay(U, new Date(U.getFullYear(), U.getMonth(), 1)), 0), s(f[m].y, f[m].m);
  }, []);
  let j = () => {
      C.current || (C.current = requestAnimationFrame(() => {
        C.current = 0;
        let $ = h.current,
          O = x.current;
        if (!$ || !O) return;
        let F = $.scrollTop + O.offsetHeight + 2,
          U = 0;
        for (let V = 0; V < g.current.length; V++) {
          let _ = g.current[V];
          if (_) if (_.offsetTop + Cw <= F) U = V;else break;
        }
        U !== k.current && (k.current = U, b(U), s(f[U].y, f[U].m));
      }));
    },
    E = React.useMemo(() => f.map($ => $.weeks.map(O => O.map(F => F ? d.current(F) : []))), [f, i, l]),
    Y = e.getTime(),
    G = React.useMemo(() => f.map(($, O) => jsxs("div", {
      ref: F => {
        g.current[O] = F;
      },
      style: {
        marginTop: O === 0 ? -Cw : 0
      },
      children: [jsx("div", {
        className: "flex items-end",
        style: {
          height: Cw,
          paddingLeft: `calc(${$.first} * (100% / 7) + 15px)`
        },
        children: jsxs("span", {
          className: "text-[26px] leading-none font-black pb-1.5",
          style: {
            color: $.y === e.getFullYear() && $.m === e.getMonth() ? red : void 0
          },
          children: [$.m === 0 ? `${$.y}年` : "", `${$.m + 1}月`]
        })
      }), $.weeks.map((F, U) => jsx("div", {
        className: "grid grid-cols-7",
        style: {
          height: "var(--rh)"
        },
        children: F.map((V, _) => {
          if (!V) return jsx("div", {}, _);
          let z = sameDay(V, e),
            lt = _yt(V),
            kt = lunarDate(V),
            Pt = E[O][U][_];
          return jsxs("button", {
            type: "button",
            style: {
              ...buttonStyle,
              borderTop: "1px solid var(--line)"
            },
            onClick: () => p.current(V),
            className: "flex flex-col items-center overflow-hidden cursor-pointer pt-[5px] min-w-0",
            children: [jsxs("div", {
              className: "flex flex-col items-center justify-center shrink-0 rounded-full",
              style: {
                width: 44,
                height: 44,
                background: z ? red : void 0,
                color: z ? "#fff" : lt ? "var(--mut)" : "var(--fg)"
              },
              children: [jsx("span", {
                className: "num text-[21px] leading-[22px]",
                children: V.getDate()
              }), jsx("span", {
                className: "text-[10.5px] leading-[13px] font-bold",
                style: {
                  opacity: z ? .95 : .9,
                  borderBottom: kt?.first ? `2px solid ${z ? "#fff" : red}` : void 0,
                  paddingBottom: kt?.first ? 0 : 2
                },
                children: kt?.text
              })]
            }), L === 0 ? jsx("div", {
              className: "flex items-center justify-center gap-[3px] mt-1.5 flex-wrap px-1",
              children: Pt.slice(0, 4).map((Q, q) => jsx("span", {
                className: "rounded-full",
                style: {
                  width: 6,
                  height: 6,
                  background: u.current(Q.calId)
                }
              }, q))
            }) : jsxs("div", {
              className: "w-full mt-1 px-[2px] flex flex-col gap-[2px]",
              children: [Pt.slice(0, Pt.length > A ? A - 1 : A).map((Q, q) => jsx(z7, {
                title: Q.title,
                color: u.current(Q.calId),
                star: Q.star,
                reminder: Q.kind === "reminder",
                done: Q.done,
                time: a === "detail" && !Q.allDay ? cm(Q.start) : void 0
              }, q)), Pt.length > A && jsxs("div", {
                className: "text-[10px] font-bold text-center",
                style: {
                  color: "var(--mut)"
                },
                children: ["还有 ", Pt.length - A + 1, " 项"]
              })]
            })]
          }, _);
        })
      }, U))]
    }, `${$.y}-${$.m}`)), [f, E, a, L, Y, i, l]),
    mt = f[y];
  return jsxs("div", {
    ref: h,
    onScroll: j,
    className: "absolute inset-0 overflow-y-auto noscroll",
    style: {
      paddingBottom: 110,
      overscrollBehavior: "contain",
      touchAction: "pan-y",
      "--rh": `${S.current}px`
    },
    children: [jsxs("div", {
      ref: x,
      className: "sticky top-0 z-20",
      style: {
        background: "color-mix(in srgb, var(--bg) 90%, transparent)",
        WebkitBackdropFilter: "blur(16px)",
        backdropFilter: "blur(16px)"
      },
      children: [jsx("div", {
        style: {
          height: H7
        }
      }), jsx("div", {
        className: "px-4 flex items-end pb-1.5",
        style: {
          height: 64
        },
        children: jsx("span", {
          className: "text-[40px] leading-none font-black",
          style: {
            letterSpacing: "-0.02em"
          },
          children: Cq(mt.m)
        })
      }), jsx("div", {
        className: "grid grid-cols-7 text-center",
        style: {
          height: 30,
          borderBottom: "1px solid var(--line)"
        },
        children: weekdays.map(($, O) => jsx("div", {
          className: "text-[14px] font-extrabold",
          style: {
            color: O === 0 || O === 6 ? "var(--mut)" : "var(--fg)"
          },
          children: $
        }, $))
      })]
    }), G]
  });
};
let ListView = ({
  base: t,
  today: e,
  itemsOn: a,
  colorOf: r,
  onOpen: n,
  onPick: o,
  onPinned: s
}) => {
  let i = new Date(t.getFullYear(), t.getMonth() - 1, 1),
    l = React.useMemo(() => {
      let d = [];
      for (let u = 0; u < 14; u++) {
        let p = new Date(i.getFullYear(), i.getMonth() + u, 1),
          m = new Date(p.getFullYear(), p.getMonth() + 1, 0).getDate(),
          f = [];
        for (let h = 1; h <= m; h++) {
          let x = new Date(p.getFullYear(), p.getMonth(), h),
            g = a(x).filter(y => y.calId !== "hol");
          g.length && f.push({
            d: x,
            its: g
          });
        }
        d.push({
          y: p.getFullYear(),
          m: p.getMonth(),
          days: f
        });
      }
      return d;
    }, [a]);
  React.useEffect(() => {
    s(t.getFullYear(), t.getMonth());
  }, []);
  let c = React.useRef(null);
  return React.useLayoutEffect(() => {
    let d = c.current?.querySelector(`[data-ym="${t.getFullYear()}-${t.getMonth()}"]`);
    d && c.current && (c.current.scrollTop = d.offsetTop - 4);
  }, []), jsxs("div", {
    ref: c,
    className: "absolute inset-0 overflow-y-auto noscroll",
    style: {
      paddingBottom: 110
    },
    children: [jsx("div", {
      style: {
        height: H7
      }
    }), jsx("div", {
      className: "px-5 pt-1 pb-2 text-[40px] leading-none font-black",
      children: "列表"
    }), l.map(d => jsxs("div", {
      "data-ym": `${d.y}-${d.m}`,
      className: "relative",
      children: [jsxs("div", {
        className: "px-5 pt-5 pb-2 text-[22px] font-black",
        children: [d.y, "年", d.m + 1, "月"]
      }), !d.days.length && jsx("div", {
        className: "px-5 py-3 text-[14px] font-semibold",
        style: {
          color: "var(--mut)",
          borderTop: "1px solid var(--line)"
        },
        children: "没有日程"
      }), d.days.map(({
        d: u,
        its: p
      }) => jsxs("div", {
        className: "flex gap-4 px-5 py-3",
        style: {
          borderTop: "1px solid var(--line)"
        },
        children: [jsxs("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => o(u),
          className: "shrink-0 w-12 text-center cursor-pointer",
          children: [jsx("div", {
            className: "num text-[26px] leading-none",
            style: {
              color: sameDay(u, e) ? red : void 0
            },
            children: u.getDate()
          }), jsxs("div", {
            className: "text-[12px] font-bold mt-1",
            style: {
              color: "var(--mut)"
            },
            children: ["周", weekdays[u.getDay()]]
          })]
        }), jsx("div", {
          className: "flex-1 min-w-0 flex flex-col gap-2",
          children: p.map((m, f) => jsxs("button", {
            type: "button",
            style: buttonStyle,
            onClick: () => n(m),
            className: "flex items-stretch gap-3 text-left cursor-pointer",
            children: [jsx("span", {
              className: "w-[4px] rounded-full shrink-0",
              style: {
                background: r(m.calId)
              }
            }), jsxs("span", {
              className: "min-w-0",
              children: [jsx("span", {
                className: "block text-[16px] font-bold truncate",
                children: m.title
              }), jsxs("span", {
                className: "block text-[13px] font-semibold truncate",
                style: {
                  color: "var(--mut)"
                },
                children: [m.allDay ? "全天" : `${cm(m.start)} – ${cm(m.end)}`, m.loc ? ` · ${m.loc}` : ""]
              })]
            })]
          }, f))
        })]
      }, +u))]
    }, `${d.y}-${d.m}`))]
  });
};
let YearView = ({
  base: t,
  today: e,
  onPick: a
}) => {
  let r = [t.getFullYear() - 1, t.getFullYear(), t.getFullYear() + 1, t.getFullYear() + 2],
    n = React.useRef(null),
    o = React.useRef(null);
  return React.useLayoutEffect(() => {
    let s = n.current?.querySelector(`[data-year="${t.getFullYear()}"]`),
      i = o.current;
    s && n.current && (n.current.scrollTop = s.offsetTop - (i ? i.offsetHeight : 68));
  }, []), jsxs("div", {
    ref: n,
    className: "absolute inset-0 overflow-y-auto noscroll",
    style: {
      paddingBottom: 120
    },
    children: [jsx("div", {
      ref: o,
      style: {
        height: H7
      }
    }), r.map(s => jsxs("div", {
      "data-year": s,
      className: "px-4 pb-6",
      children: [jsxs("div", {
        className: "flex items-end justify-between pt-2 pb-1",
        style: {
          borderBottom: "1px solid var(--line)"
        },
        children: [jsxs("span", {
          className: "text-[44px] leading-none font-black pb-1",
          style: {
            color: s === e.getFullYear() ? red : void 0,
            letterSpacing: "-0.02em"
          },
          children: [s, "年"]
        }), jsxs("div", {
          className: "pb-2 text-[12px] font-semibold leading-tight text-left",
          style: {
            color: "var(--mut)"
          },
          children: [jsxs("div", {
            className: "flex items-center gap-1.5",
            children: [jsx("span", {
              style: {
                width: 11,
                height: 2,
                background: red
              }
            }), lunarYear(s)]
          }), jsxs("div", {
            className: "flex items-center gap-1.5",
            children: [jsx("span", {
              style: {
                width: 11,
                height: 2,
                background: "var(--mut2)"
              }
            }), "农历初一"]
          })]
        })]
      }), jsx("div", {
        className: "grid grid-cols-3 gap-x-3 gap-y-5 pt-5",
        children: Array.from({
          length: 12
        }, (i, l) => jsx(YearMonth, {
          y: s,
          m: l,
          today: e,
          onPick: a
        }, l))
      })]
    }, s))]
  });
};
let YearMonth = ({
  y: t,
  m: e,
  today: a,
  onPick: r
}) => {
  let n = new Date(t, e, 1),
    o = new Date(t, e + 1, 0).getDate(),
    s = [...Array(n.getDay()).fill(null), ...Array.from({
      length: o
    }, (l, c) => c + 1)];
  for (; s.length % 7;) s.push(null);
  let i = a.getFullYear() === t && a.getMonth() === e;
  return jsxs("button", {
    type: "button",
    style: buttonStyle,
    onClick: () => r(t, e),
    className: "text-left cursor-pointer min-w-0 flex flex-col justify-start items-stretch",
    children: [jsxs("div", {
      className: "text-[21px] font-black mb-1.5 px-1",
      style: {
        color: i ? red : void 0
      },
      children: [e + 1, "月"]
    }), jsx("div", {
      className: "grid grid-cols-7",
      children: s.map((l, c) => {
        if (!l) return jsx("div", {
          style: {
            height: 22
          }
        }, c);
        let d = new Date(t, e, l),
          u = sameDay(d, a),
          p = lunarDate(d);
        return jsx("div", {
          className: "flex items-center justify-center",
          style: {
            height: 22
          },
          children: jsx("span", {
            className: "year-day num text-[11px] leading-none flex items-center justify-center",
            style: {
              width: 19,
              height: 19,
              letterSpacing: 0,
              borderRadius: 99,
              background: u ? red : void 0,
              color: u ? "#fff" : void 0,
              fontWeight: 700
            },
            children: jsx("span", {
              style: {
                borderBottom: p?.first ? `1.5px solid ${u ? "#fff" : red}` : void 0,
                lineHeight: "13px",
                fontWeight: p?.first && p.m === "正月" ? 900 : void 0
              },
              children: l
            })
          })
        }, c);
      })
    })]
  });
};
function Pjt(t) {
  let e = [...t].sort((s, i) => s.start - i.start || i.end - s.end),
    a = [],
    r = [],
    n = -1,
    o = () => {
      let s = Math.max(1, ...r.map(i => i.col + 1));
      r.forEach(i => i.cols = s), a.push(...r), r = [];
    };
  for (let s of e) {
    let i = Math.max(s.end, s.start + 18e5);
    r.length && s.start >= n && (o(), n = -1);
    let l = new Set(r.filter(d => Math.max(d.e.end, d.e.start + 30 * 6e4) > s.start).map(d => d.col)),
      c = 0;
    for (; l.has(c);) c++;
    r.push({
      e: s,
      col: c,
      cols: 1
    }), n = Math.max(n, i);
  }
  return r.length && o(), a;
}
let DayView = ({
  cur: t,
  setCur: e,
  today: a,
  now: r,
  listMode: n,
  itemsOn: o,
  colorOf: s,
  slots: i,
  onOpen: l,
  onToggleDone: c,
  onNew: d
}) => {
  let u = addDays(t, -t.getDay()),
    p = o(t, "none"),
    m = i.map(L => ({
      id: `course:${L.course.id}:${L.start}`,
      title: L.course.name,
      loc: L.course.room,
      allDay: !1,
      start: L.start,
      end: L.end,
      calId: "course",
      repeat: "none"
    })),
    f = L => isCourse(L.id) ? i.find(M => L.id.split(":")[1] === M.course.id)?.course.color || s("course") : s(L.calId),
    h = p.filter(L => L.allDay),
    x = [...p.filter(L => !L.allDay), ...m],
    g = React.useMemo(() => Pjt(x), [x.map(L => L.id + L.start).join("|")]),
    y = React.useRef(null),
    b = React.useRef(null),
    k = sameDay(t, a);
  React.useLayoutEffect(() => {
    let L = y.current;
    if (!L) return;
    let M = 5,
      T = x.length ? Math.min(...x.map(A => new Date(A.start).getHours())) - 1 : 99;
    M = Math.max(0, Math.min(M, T)), k && r.getHours() < 5 && (M = Math.max(0, r.getHours() - 1)), L.scrollTop = M * Mw;
  }, [+t]);
  let C = L => M => {
      let T = b.current;
      if (b.current = null, !T) return;
      let A = M.changedTouches[0].clientX - T.x,
        D = M.changedTouches[0].clientY - T.y;
      Math.abs(A) > 60 && Math.abs(A) > Math.abs(D) * 1.6 && e(addDays(t, A < 0 ? L : -L));
    },
    N = L => {
      b.current = {
        x: L.touches[0].clientX,
        y: L.touches[0].clientY
      };
    },
    w = r.getHours() * 60 + r.getMinutes(),
    S = w / 60 * Mw;
  return jsxs("div", {
    className: "absolute inset-0 flex flex-col",
    children: [jsx("div", {
      style: {
        height: H7
      },
      className: "shrink-0"
    }), jsxs("div", {
      className: "shrink-0 px-1",
      onTouchStart: N,
      onTouchEnd: C(7),
      children: [jsx("div", {
        className: "grid grid-cols-7 text-center",
        children: weekdays.map((L, M) => jsx("div", {
          className: "text-[14px] font-extrabold",
          style: {
            color: M === 0 || M === 6 ? "var(--mut)" : "var(--fg)"
          },
          children: L
        }, L))
      }), jsx("div", {
        className: "grid grid-cols-7 text-center pt-1 pb-2",
        children: Array.from({
          length: 7
        }, (L, M) => addDays(u, M)).map(L => {
          let M = sameDay(L, t),
            T = sameDay(L, a),
            A = lunarDate(L);
          return jsx("button", {
            type: "button",
            style: buttonStyle,
            onClick: () => e(L),
            className: "flex flex-col items-center cursor-pointer",
            children: jsxs("div", {
              className: "flex flex-col items-center justify-center rounded-full",
              style: {
                width: 46,
                height: 46,
                background: M ? T ? red : "var(--fg)" : void 0,
                color: M ? T ? "#fff" : "var(--bg)" : _yt(L) ? "var(--mut)" : "var(--fg)"
              },
              children: [jsx("span", {
                className: "num text-[22px] leading-[23px]",
                children: L.getDate()
              }), jsx("span", {
                className: "text-[10.5px] leading-[13px] font-bold",
                style: {
                  color: M ? void 0 : T ? red : void 0,
                  opacity: M ? .95 : .9
                },
                children: A?.text
              })]
            })
          }, +L);
        })
      })]
    }), jsx("div", {
      className: "shrink-0",
      style: {
        borderTop: "1px solid var(--line)"
      }
    }), jsxs("div", {
      className: "shrink-0 text-center pt-3 pb-2",
      style: {
        borderBottom: "1px solid var(--line)"
      },
      children: [jsxs("div", {
        className: "text-[20px] font-black",
        children: [t.getFullYear(), "年", t.getMonth() + 1, "月", t.getDate(), "日 – 周", weekdays[t.getDay()]]
      }), jsx("div", {
        className: "text-[17px] font-extrabold",
        style: {
          color: "var(--mut)"
        },
        children: lunarLabel(t)
      })]
    }), h.length > 0 && !n && jsx("div", {
      className: "shrink-0 px-4 py-2 flex flex-col gap-1.5",
      style: {
        borderBottom: "1px solid var(--line)"
      },
      children: h.map((L, M) => jsxs("div", {
        className: "flex items-center gap-2",
        children: [L.kind === "reminder" && jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => c(L),
          className: "shrink-0 rounded-full flex items-center justify-center cursor-pointer",
          children: jsx("span", {
            className: "rounded-full flex items-center justify-center",
            style: {
              width: 22,
              height: 22,
              boxShadow: `inset 0 0 0 2px ${s(L.calId)}`,
              background: L.done ? s(L.calId) : "transparent"
            },
            children: L.done && jsx(Ce, {
              size: 14,
              color: "#fff",
              strokeWidth: 3.4
            })
          })
        }), jsx("button", {
          type: "button",
          style: buttonStyle,
          onClick: () => l(L),
          className: "flex-1 min-w-0 text-left cursor-pointer",
          children: jsx(z7, {
            title: L.title,
            color: s(L.calId),
            star: L.star,
            done: L.done
          })
        })]
      }, M))
    }), n ? jsxs("div", {
      className: "flex-1 overflow-y-auto noscroll px-5 pt-3",
      style: {
        paddingBottom: 120
      },
      onTouchStart: N,
      onTouchEnd: C(1),
      children: [[...h, ...x].length === 0 && jsx("div", {
        className: "text-center text-[16px] font-bold pt-24",
        style: {
          color: "var(--mut)"
        },
        children: "今天没有日程"
      }), [...h, ...x].map((L, M) => jsxs("button", {
        type: "button",
        style: buttonStyle,
        onClick: () => l(L),
        className: "w-full flex items-stretch gap-3 text-left py-2.5 cursor-pointer",
        children: [jsx("span", {
          className: "w-[4px] rounded-full shrink-0",
          style: {
            background: f(L)
          }
        }), jsxs("span", {
          className: "min-w-0 flex-1",
          children: [jsx("span", {
            className: "block text-[17px] font-bold truncate",
            children: L.title
          }), jsxs("span", {
            className: "block text-[13px] font-semibold truncate",
            style: {
              color: "var(--mut)"
            },
            children: [L.allDay ? "全天" : `${cm(L.start)} – ${cm(L.end)}`, L.loc ? ` · ${L.loc}` : ""]
          })]
        })]
      }, M))]
    }) : jsx("div", {
      ref: y,
      className: "flex-1 overflow-y-auto noscroll relative",
      style: {
        overscrollBehavior: "contain"
      },
      onTouchStart: N,
      onTouchEnd: C(1),
      children: jsxs("div", {
        className: "relative",
        style: {
          height: 24 * Mw + 24,
          paddingTop: 12
        },
        children: [Array.from({
          length: 24
        }, (L, M) => {
          let T = k && Math.abs(w - M * 60) < 28;
          return jsxs("div", {
            className: "absolute left-0 right-0",
            style: {
              top: 12 + M * Mw
            },
            onClick: () => d(new Date(t.getFullYear(), t.getMonth(), t.getDate(), M).getTime()),
            children: [!T && jsxs("span", {
              className: "absolute text-[13px] font-semibold tabular-nums",
              style: {
                left: 18,
                top: -9,
                color: "var(--mut)"
              },
              children: [kp(M), ":00"]
            }), jsx("div", {
              style: {
                marginLeft: 68,
                borderTop: "1px solid var(--line)",
                height: Mw
              }
            })]
          }, M);
        }), g.map(({
          e: L,
          col: M,
          cols: T
        }) => {
          let A = new Date(L.start),
            D = new Date(Math.max(L.end, L.start + 30 * 6e4)),
            j = 12 + (A.getHours() + A.getMinutes() / 60) * Mw,
            E = Math.max(24, (D.getTime() - L.start) / 36e5 * Mw - 2),
            Y = f(L),
            G = 100 / T;
          return jsxs("button", {
            type: "button",
            style: {
              ...buttonStyle,
              top: j,
              height: E,
              left: `calc(72px + (100% - 82px) * ${M / T})`,
              width: `calc((100% - 82px) * ${G / 100} - 2px)`,
              background: hh(Y, 22, "var(--bg)"),
              color: hh(Y, 60, "#000"),
              boxShadow: `inset 3.5px 0 0 ${Y}`
            },
            onClick: () => l(L),
            className: "absolute rounded-[10px] pl-3 pr-1.5 py-1 text-left overflow-hidden cursor-pointer",
            children: [jsx("div", {
              className: "text-[13px] font-extrabold leading-tight truncate",
              children: L.title
            }), E > 36 && jsxs("div", {
              className: "text-[11px] font-semibold opacity-80 truncate",
              children: [cm(L.start), " – ", cm(L.end), L.loc ? ` · ${L.loc}` : ""]
            })]
          }, L.id + L.start);
        }), k && jsxs("div", {
          className: "absolute left-0 right-0 flex items-center pointer-events-none",
          style: {
            top: 12 + S,
            transform: "translateY(-50%)"
          },
          children: [jsx("span", {
            className: "font-extrabold text-white tabular-nums text-[14px] flex items-center justify-center",
            style: {
              marginLeft: 12,
              background: red,
              borderRadius: 999,
              height: 24,
              padding: "0 9px"
            },
            children: cm(r.getTime())
          }), jsx("span", {
            className: "flex-1",
            style: {
              height: 2,
              background: red,
              marginLeft: 0
            }
          })]
        })]
      })
    })]
  });
};
let Search = ({
  value: t,
  onChange: e,
  onClose: a,
  results: r,
  onPick: n
}) => {
  return jsxs("div", {
    className: "absolute inset-0 z-[60] fade-in",
    style: {
      background: "color-mix(in srgb, var(--bg) 78%, #8e8e93)"
    },
    children: [jsxs("div", {
      className: "absolute left-0 right-0 flex items-center gap-3 px-4",
      style: {
        top: `calc(${mN} + 10px)`
      },
      children: [jsxs("div", {
        className: "glass flex-1 flex items-center gap-3 rounded-full px-5",
        style: {
          height: 52
        },
        children: [jsx(yr, {
          size: 24,
          strokeWidth: 3
        }), jsx("input", {
          autoFocus: !0,
          value: t,
          onChange: d => e(d.target.value),
          placeholder: "搜索",
          className: "flex-1 min-w-0 bg-transparent outline-none text-[19px] font-bold"
        }), jsx("span", {
          "aria-hidden": true,
          children: jsx(Qo, {
            size: 24,
            strokeWidth: 2.6
          })
        })]
      }), jsx("button", {
        type: "button",
        style: buttonStyle,
        onClick: a,
        className: "glass rounded-full flex items-center justify-center cursor-pointer shrink-0",
        children: jsx("span", {
          className: "flex items-center justify-center",
          style: {
            width: 52,
            height: 52
          },
          children: jsx(Xt, {
            size: 26,
            strokeWidth: 3
          })
        })
      })]
    }), jsxs("div", {
      className: "absolute left-0 right-0 bottom-0 overflow-y-auto noscroll px-4",
      style: {
        top: `calc(${mN} + 78px)`
      },
      children: [t.trim() && !r.length && jsx("div", {
        className: "text-center text-[17px] font-bold pt-24",
        style: {
          color: "var(--mut)"
        },
        children: "无结果"
      }), r.length > 0 && jsx("div", {
        className: "overflow-hidden mb-6",
        style: {
          background: "var(--card)",
          borderRadius: 26
        },
        children: r.map((d, u) => jsxs("button", {
          type: "button",
          style: {
            ...buttonStyle,
            borderTop: u ? "1px solid var(--line)" : void 0
          },
          onClick: () => n(d),
          className: "w-full flex items-stretch gap-3 text-left px-5 py-3 cursor-pointer",
          children: [jsx("span", {
            className: "w-[4px] rounded-full shrink-0",
            style: {
              background: d.color
            }
          }), jsxs("span", {
            className: "min-w-0",
            children: [jsx("span", {
              className: "block text-[17px] font-bold truncate",
              children: d.title
            }), jsxs("span", {
              className: "block text-[13px] font-semibold truncate",
              style: {
                color: "var(--mut)"
              },
              children: [d.start ? `${new Date(d.start).getFullYear()}年${new Date(d.start).getMonth() + 1}月${new Date(d.start).getDate()}日 · ` : "课程表 · ", d.sub]
            })]
          })]
        }, d.kind + d.id + u))
      })]
    })]
  });
};
