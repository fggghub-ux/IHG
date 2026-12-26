/* MIT License

Copyright (c) 2026 imirenee

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
window.imFling = (() => {
    const NS = "http://www.w3.org/2000/svg";
    const RB = 150, DIM_MAX = .62, FLY_AT = 150;
    const opts = { fallbackFill: '#5b6f80', haptics: true };
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fillCache = new Map();
    const rubber = (d) => Math.sign(d) * RB * (1 - 1 / (1 + Math.abs(d) / RB));
    const buzz = (ms) => { if (!opts.haptics) return; try { navigator.vibrate && navigator.vibrate(ms); } catch (_) {} };
    function avatarUrl(av) {
      if (!av) return "";
      if (av.tagName === "IMG") return av.currentSrc || av.src || "";
      const im = av.querySelector && av.querySelector("img");
      if (im) return im.currentSrc || im.src || "";
      const bg = getComputedStyle(av).backgroundImage || "";
      const m = bg.match(/url\(["']?(.*?)["']?\)/);
      return m ? m[1] : "";
    }
    function geom(av) {
      const r = av.getBoundingClientRect();
      const rad = Math.min(r.width, r.height) / 2;
      return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, r: rad };
    }
    // average colour of the avatar → jelly colour (same-origin or data URLs only; tainted canvas falls back)
    function avatarFill(url, cb) {
      if (!url) return cb(opts.fallbackFill);
      if (fillCache.size >= 24) fillCache.clear();
      if (fillCache.has(url)) return cb(fillCache.get(url));
      const im = new Image();
      im.onload = () => {
        try {
          const c = document.createElement("canvas"); c.width = c.height = 16;
          const g = c.getContext("2d"); g.drawImage(im, 0, 0, 16, 16);
          const d = g.getImageData(0, 0, 16, 16).data; let r = 0, gg = 0, b = 0, n = 0;
          for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 128) continue; r += d[i]; gg += d[i + 1]; b += d[i + 2]; n++; }
          const mix = (v) => Math.round((v / Math.max(n, 1)) * 0.72 + 255 * 0.28);   // lift a bit so the jelly isn't muddy
          const col = n ? `rgb(${mix(r)},${mix(gg)},${mix(b)})` : opts.fallbackFill;
          fillCache.set(url, col); cb(col);
        } catch (_) { fillCache.set(url, opts.fallbackFill); cb(opts.fallbackFill); }
      };
      im.onerror = () => { fillCache.set(url, opts.fallbackFill); cb(opts.fallbackFill); };
      im.src = url;
    }

    // ---- SVG overlay ---------------------------------------------------------
    const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
    function pageBg() {
      const b = getComputedStyle(document.body).backgroundColor;
      return b && b !== "rgba(0, 0, 0, 0)" && b !== "transparent" ? b : "#fff";
    }
    function baseSvg() {
      const W = window.innerWidth, H = window.innerHeight;   // px, not vh: iOS 100vh ≠ innerHeight
      const svg = el("svg", { class: "af-goo", width: W, height: H, viewBox: `0 0 ${W} ${H}`, "aria-hidden": "true" });
      svg.style.cssText = `position:fixed;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:2147483000;overflow:visible`;
      return { svg, W, H };
    }
    let uid = 0;
    function buildOverlay(cx, cy, r, url) {
      const { svg, W, H } = baseSvg();
      const id = "af" + (++uid);
      const defs = el("defs", {});
      const f = el("filter", { id: id + "g", x: "-50%", y: "-50%", width: "200%", height: "200%", "color-interpolation-filters": "sRGB" });
      f.appendChild(el("feGaussianBlur", { in: "SourceGraphic", stdDeviation: String(Math.max(4, r * 0.28)), result: "blur" }));
      f.appendChild(el("feColorMatrix", { in: "blur", mode: "matrix", values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7", result: "goo" }));
      defs.appendChild(f);
      const clip = el("clipPath", { id: id + "c" }); const cc = el("circle", { cx, cy, r }); clip.appendChild(cc); defs.appendChild(clip);
      svg.appendChild(defs);
      const mask = el("circle", { cx, cy, r: r + 1.5, fill: pageBg() });   // disc covering the real avatar's spot
      svg.appendChild(mask);
      const dim = el("rect", { x: 0, y: 0, width: W, height: H, fill: "#141a22", opacity: "0" });   // scrim, deepens with stretch
      svg.appendChild(dim);
      const goo = el("g", { filter: `url(#${id}g)`, fill: opts.fallbackFill });
      const base = el("circle", { cx, cy, r: r * 0.98 });
      const neck = el("path", { d: "" });         // body↔blob neck, pinched in the middle; the filter rounds the seams
      const blob = el("circle", { cx, cy, r: r * 0.5 });
      goo.appendChild(base); goo.appendChild(neck); goo.appendChild(blob); svg.appendChild(goo);
      const hl = el("ellipse", { cx, cy, rx: r * 0.26, ry: r * 0.16, fill: "#fff", opacity: "0" });   // jelly highlight
      svg.appendChild(hl);
      const img = el("image", { href: url, x: cx - r, y: cy - r, width: r * 2, height: r * 2, preserveAspectRatio: "xMidYMid slice", "clip-path": `url(#${id}c)` });
      if (!url) img.setAttribute("opacity", "0");
      svg.appendChild(img);
      document.body.appendChild(svg);
      return { svg, goo, base, neck, blob, img, hl, mask, dim, clipCircle: cc, cx, cy, r };
    }
    // bx,by = blob offset from origin; body = body offset (default none); scale = body scale (shrinks while flying)
    function paint(o, bx, by, body, scale) {
      const { cx, cy, r } = o;
      const d = Math.hypot(bx, by), k = Math.min(d / RB, 1);
      if (!o.dimHold) o.dim.setAttribute("opacity", String(DIM_MAX * Math.pow(k, 0.8)));
      const br = r * (0.5 - 0.2 * k);
      o.blob.setAttribute("cx", cx + bx); o.blob.setAttribute("cy", cy + by); o.blob.setAttribute("r", Math.max(br, 2));
      const lx = body ? body.x : 0, ly = body ? body.y : 0;
      const sc = scale == null ? 1 : scale, rr = r * sc;
      const gx = bx - lx, gy = by - ly, gd = Math.hypot(gx, gy);
      if (gd > 1) {
        const ux = gx / gd, uy = gy / gd, nx = -uy, ny = ux;
        const ax = cx + lx, ay = cy + ly, ex = cx + bx, ey = cy + by;
        const wa = rr * 0.55 * (1 - 0.45 * k), wb = br * 0.62, wm = Math.min(wa, wb) * (0.55 - 0.42 * k);
        const mx = (ax + ex) / 2, my = (ay + ey) / 2;
        o.neck.setAttribute("d", `M${ax + nx * wa},${ay + ny * wa} Q${mx + nx * wm},${my + ny * wm} ${ex + nx * wb},${ey + ny * wb} L${ex - nx * wb},${ey - ny * wb} Q${mx - nx * wm},${my - ny * wm} ${ax - nx * wa},${ay - ny * wa} Z`);
      } else o.neck.setAttribute("d", "");
      o.base.setAttribute("cx", cx + lx); o.base.setAttribute("cy", cy + ly); o.base.setAttribute("r", rr * 0.98);
      o.img.setAttribute("x", cx - rr + lx); o.img.setAttribute("y", cy - rr + ly);
      o.img.setAttribute("width", rr * 2); o.img.setAttribute("height", rr * 2);
      o.clipCircle.setAttribute("cx", cx + lx); o.clipCircle.setAttribute("cy", cy + ly); o.clipCircle.setAttribute("r", rr);
      o.hl.setAttribute("cx", cx + bx - br * 0.3); o.hl.setAttribute("cy", cy + by - br * 0.35);
      o.hl.setAttribute("rx", br * 0.34); o.hl.setAttribute("ry", br * 0.2); o.hl.setAttribute("opacity", String(0.35 * Math.min(k * 2.5, 1)));
    }

    // ---- real avatar show/hide + pop back --------------------------------------
    function hideReal(av) { av.style.visibility = "hidden"; }
    function unhideReal(av) { av.style.visibility = ""; }
    function popBack(o) {
      try { o.svg.remove(); } catch (_) {}
      unhideReal(o.av);
      o.av.classList.add("af-return");
      const done = () => o.av.classList.remove("af-return");
      o.av.addEventListener("animationend", done, { once: true }); setTimeout(done, 800);
    }
    function teardown(o, keepDisc) {
      if (!keepDisc) { try { o.svg.remove(); } catch (_) {} unhideReal(o.av); return; }
      [o.goo, o.img, o.hl, o.dim].forEach((n) => { try { n.remove(); } catch (_) {} });   // disc stays to cover the spot
    }

    // ---- motion --------------------------------------------------------------
    function spring(from, to, { stiffness = 260, damping = 14, onFrame, onDone } = {}) {
      let x = from.x, y = from.y, vx = 0, vy = 0, last = performance.now();
      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.032); last = now;
        const ax = -stiffness * (x - to.x) - damping * vx, ay = -stiffness * (y - to.y) - damping * vy;
        vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt;
        onFrame(x, y);
        if (Math.hypot(x - to.x, y - to.y) < 0.4 && Math.hypot(vx, vy) < 8) { onFrame(to.x, to.y); onDone && onDone(); return; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    // ball physics: top/bottom are walls (bounce + tiny buzz), left/right open (gone once out); gravity on.
    function bouncePath(start, r, ux, uy, onFrame, onDone) {
      const W = window.innerWidth, H = window.innerHeight, SPEED = 1500, G = 2600, REST = 0.72, MAX_MS = 3200, VX_MIN = 250, VX_MAX = 380;
      let vy = uy * SPEED;
      let vx = Math.min(Math.max(Math.abs(ux) * SPEED, VX_MIN), VX_MAX) * (start.x < W / 2 ? 1 : -1);   // always toward the far side
      let x = start.x, y = start.y, last = performance.now(); const t0 = last; let done = false;
      const tick = (now) => {
        const dt = Math.min((now - last) / 1000, 0.032); last = now;
        vy += G * dt; x += vx * dt; y += vy * dt;
        if (y - r < 0 && vy < 0) { y = r; vy = -vy * REST; buzz(8); }
        if (y + r > H && vy > 0) { y = H - r; vy = -vy * REST; vx *= 0.96; buzz(8); }
        const prog = Math.min((now - t0) / 900, 1);
        onFrame(x, y, prog);
        if (x < -2 * r || x > W + 2 * r || now - t0 > MAX_MS) { if (!done) { done = true; onDone(); } return; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    // slingshot: blob snaps back into the body, then the whole thing launches along (ux,uy); avatar pops back ~0.5s after it's gone
    function runFly(o, bx, by, ux, uy) {
      const t0 = performance.now(), CATCH_MS = 150;
      let ended = false;
      const finish = () => { if (ended) return; ended = true; teardown(o, true); setTimeout(() => popBack(o), 520); };
      const catchTick = (now) => {
        const c = Math.min((now - t0) / CATCH_MS, 1), c2 = c * c;
        o.dimHold = true;
        paint(o, bx * (1 - c2), by * (1 - c2));
        if (c < 1) { requestAnimationFrame(catchTick); return; }
        bouncePath({ x: o.cx, y: o.cy }, o.r, ux, uy, (x, y, prog) => {
          const ox = x - o.cx, oy = y - o.cy;
          paint(o, ox, oy, { x: ox, y: oy }, 1 - 0.15 * prog);
          o.dim.setAttribute("opacity", String(DIM_MAX * (1 - prog)));
          o.hl.setAttribute("opacity", "0");
        }, finish);
      };
      requestAnimationFrame(catchTick);
      setTimeout(finish, 3600);
    }
    function runSnap(o, bx, by) {
      let done = false;
      const end = () => { if (!done) { done = true; teardown(o); } };
      spring({ x: bx, y: by }, { x: 0, y: 0 }, { stiffness: 220, damping: 11, onFrame: (x, y) => paint(o, x, y), onDone: end });
      setTimeout(end, 1500);
    }

    // ---- pointer handling ----------------------------------------------------
    const enabled = friend => friend?.type === 'char' && friend.fling?.enabled === true;
    const defaults = {user: '我心向user', char: '弹个char丸'};
    const selector = '.im-message-avatar, .chat-header-avatar';
    const side = av => av.matches('.is-user, .user-header .chat-header-avatar') ? 'user' : 'char';
    const bindings = new WeakMap();

    function sections() {
        return Object.keys(defaults).map(key => {
            const title = key === 'user' ? 'TA 弹你时' : '你弹 TA 时';
            return `<section class="puff-fields"><h3>${title}</h3>
                <label class="im-emoji-field"><input name="${key}" aria-label="${title}" placeholder="${defaults[key]}" maxlength="12"></label>
            </section>`;
        }).join('');
    }

    function prompt() {
        return `「弹一弹」是一种头像互动方式。拖拽头像并松手，头像会像被弹弓发射一样弹飞，在屏幕内弹跳后回到原位。这一行为可能表达无聊、放空、逗弄、撒娇、不满、想引起注意或亲昵等情绪，具体含义请结合当下语境理解。

你可以根据自身性格、情绪与聊天语境，主动弹一弹 User 或自己的头像。当 User 弹了你或自己的头像时，你也可以自然地对此作出回应。

在 chat_json 数组中用 {"type":"fling","target":"user"} 弹 User，用 {"type":"fling","target":"self"} 弹自己。可单独使用或搭配消息，提示文本由 User 设置。`;
    }

    function describe(friend, message) {
        if (!enabled(friend) || !message.payload) return '';
        const {actor, target} = message.payload;
        const who = role => role === 'user' ? 'User' : '你';
        return `[弹一弹：${who(actor)}把${actor === target ? '自己' : who(target)}的头像弹飞了。提示：${message.content}]`;
    }

    function record(friend, actor, target, run) {
        return window.imPat.append(friend, 'fling', {actor, target},
            friend.fling[target] || defaults[target], run);
    }

    function overlay(av) {
        const {cx, cy, r} = geom(av);
        const url = avatarUrl(av);
        const o = Object.assign(buildOverlay(cx, cy, r, url), {av});
        hideReal(av);
        avatarFill(url, color => { if (o.svg.isConnected) o.goo.setAttribute('fill', color); });
        return o;
    }

    function cancelPress(container) {
        const state = bindings.get(container);
        if (!state?.drag) return;
        if (state.drag.o) teardown(state.drag.o);
        state.drag = null;
    }

    function bind(friend, container) {
        const active = enabled(friend);
        const old = bindings.get(container);
        if (old && active && old.id === friend.id) return;
        if (old) {
            cancelPress(container);
            old.controller.abort();
            bindings.delete(container);
            container.classList.remove('fling-enabled');
        }
        if (!active) return;
        const controller = new AbortController();
        const state = {id:friend.id, controller, drag:null, consumed:false};
        bindings.set(container, state);
        container.classList.add('fling-enabled');
        const listen = (type, fn) => container.addEventListener(type, fn, {capture:true, signal:controller.signal});
        const cancel = () => cancelPress(container);
        listen('pointerdown', e => {
            cancel();
            state.consumed = false;
            if (e.button !== 0 || !e.isPrimary || window.imData.batchSelectMode) return;
            const av = e.target.closest(selector);
            if (!av?.closest('.chat-row')) return;
            state.drag = {av, id:e.pointerId, x:e.clientX, y:e.clientY};
            if (e.isTrusted) av.setPointerCapture(e.pointerId);
        });
        listen('pointermove', e => {
            const d = state.drag;
            if (!d || e.pointerId !== d.id) return;
            const dx = e.clientX - d.x, dy = e.clientY - d.y;
            if (!state.consumed) {
                if (Math.hypot(dx,dy) <= 8) return;
                state.consumed = true;
                if (!reduced()) d.o = overlay(d.av);
            }
            if (d.o) paint(d.o, rubber(dx), rubber(dy));
        });
        listen('pointerup', e => {
            const d = state.drag;
            if (!d || e.pointerId !== d.id) return;
            state.drag = null;
            if (!state.consumed) return;
            const dx = e.clientX - d.x, dy = e.clientY - d.y;
            const dist = Math.hypot(dx,dy);
            const live = window.imData.currentActiveFriend;
            if (live?.id !== state.id || !enabled(live) || !d.av.isConnected) {
                if (d.o) teardown(d.o);
                return;
            }
            if (dist <= FLY_AT) {
                buzz(12);
                if (d.o) runSnap(d.o, rubber(dx), rubber(dy));
                return;
            }
            buzz(30);
            if (d.o) runFly(d.o, rubber(dx), rubber(dy), -dx/dist, -dy/dist);
            record(live, 'user', side(d.av)).catch(() => false).then(ok => {
                if (!ok) window.showToast('弹一弹保存失败');
            });
        });
        for (const type of ['pointercancel','lostpointercapture','scroll']) listen(type, cancel);
        listen('contextmenu', e => { if (e.target.closest(selector)) e.preventDefault(); });
    }

    function parse(action, allowed) {
        if (!allowed || !['user','self'].includes(action.target)) return null;
        return {kind:'fling', action:{target:action.target}};
    }

    async function execute(friend, action, run) {
        if (!enabled(friend)) return false;
        const target = action.target === 'self' ? 'char' : 'user';
        if (!await record(friend,'char',target,run)) return false;
        if (reduced() || !enabled(friend) || window.imData.currentActiveFriend?.id !== friend.id) return true;
        const container = document.getElementById('chat-interface-' + friend.id)?.querySelector('.ins-chat-messages');
        if (!container || bindings.get(container)?.drag) return true;
        const bounds = container.getBoundingClientRect();
        const av = Array.from(container.querySelectorAll(selector)).reverse().find(a => {
            if (side(a) !== target || getComputedStyle(a).visibility !== 'visible') return false;
            const rect = a.getBoundingClientRect();
            return rect.width && rect.bottom > Math.max(0,bounds.top) && rect.top < Math.min(innerHeight,bounds.bottom);
        });
        if (!av) return true;
        const o = overlay(av);
        const dx = (o.cx > innerWidth / 2 ? -1 : 1) * RB * .62, dy = RB * .38;
        const dist = Math.hypot(dx,dy);
        const start = performance.now();
        buzz([14,60,14]);
        function tick(now) {
            const k = Math.min((now-start)/620, 1), t = 1-Math.pow(1-k,3);
            paint(o, dx*t, dy*t);
            if (k < 1) requestAnimationFrame(tick);
            else setTimeout(() => runFly(o,dx,dy,-dx/dist,-dy/dist),140);
        }
        requestAnimationFrame(tick);
        return true;
    }

    return { key:'fling', title:'弹一弹', enabled, sections, prompt, describe, parse, execute,
        bind, cancelPress, consumed: container => bindings.get(container)?.consumed };
})();
