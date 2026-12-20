window.imAvatarFrames = (() => {
    const defaults = { size: 140, x: 0, y: 0 };
    const limits = { size: [80, 240], x: [-60, 60], y: [-60, 60] };
    const current = () => window.imData.currentSettingsFriend;
    const valid = src => /^(https?:\/\/|data:image\/(png|webp|jpeg|gif);base64,)/i.test(src);
    const selected = state => state?.draft || state?.items.find(item => item.id === state.selected);
    const uid = () => crypto.randomUUID?.() || Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
    function position(node, frame, prefix = 'af') {
        node.style.setProperty('--' + prefix + '-size', frame.size + '%');
        node.style.setProperty('--' + prefix + '-x', (50 + frame.x) + '%');
        node.style.setProperty('--' + prefix + '-y', (50 + frame.y) + '%');
    }
    function paint(node, frame, prefix = 'af') {
        const set = (key, value) => node.style.setProperty('--' + prefix + '-' + key, value);
        if (frame?.assetId) {
            set('image', '');
            position(node, frame, prefix);
            window.appStorage.getAssetUrl(frame.assetId).then(url => {
                if (url && (prefix === 'af' || applied.get(node)?.[prefix.slice(3)] === frame)) {
                    set('image', 'url("' + url + '")');
                }
            }).catch(() => {});
            return;
        }
        if (!frame || !valid(frame.src)) {
            for (const key of ['image', 'size', 'x', 'y']) set(key, '');
            return;
        }
        set('image', 'url("' + frame.src.replace(/["\\\n\r\f]/g, encodeURIComponent) + '")');
        position(node, frame, prefix);
    }
    const applied = new WeakMap();
    function sync(friend, container) {
        const item = friend?.showAvatar && friend.avatarDisplayMode === 'two' && friend.type === 'char' ? selected(friend.avatarFrames) : null;
        if (applied.has(container) && applied.get(container) === item) return;
        applied.set(container, item);
        const sides = ['char', 'user'].filter(key => item?.[key]);
        if (sides.length) container.dataset.framed = sides.join(' ');
        else container.removeAttribute('data-framed');
        for (const key of ['char', 'user']) paint(container, item?.[key], 'af-' + key);
    }
    function portrait(friend, key, frame, width) {
        const box = document.createElement('span');
        box.className = 'af-portrait';
        box.style.width = width + 'px';
        box.style.setProperty('--preview-size', width + 'px');
        const img = new Image();
        const account = window.imApp.getBoundAccountByFriend(friend) || window.userState;
        img.src = (key === 'char' ? friend.avatarUrl :
            window.imApp.getChatUserAvatarUrl?.(friend, account) || account?.avatarUrl) || 'assets/moren-thumb.jpg';
        img.alt = '';
        const shape = friend.avatarDisplayMode === 'two' && friend.avatarOptions?.shape;
        img.style.borderRadius = shape === 'square' ? '0' : shape === 'round' ? '22%' : '50%';
        box.append(img);
        paint(box, frame);
        return box;
    }
    function setup(sheet, commit, toast) {
        const toggle = document.getElementById('chat-frame-toggle');
        const row = toggle.parentElement;
        const list = document.getElementById('chat-frame-list');
        let busy = false;
        const state = () => current()?.avatarFrames || { items: [] };
        let animation;
        function expand(open, animate = true) {
            toggle.setAttribute('aria-expanded', String(open));
            const start = list.getBoundingClientRect().height;
            const opacity = list.hidden ? 0 : getComputedStyle(list).opacity;
            animation?.cancel();
            if (open && list.hidden) {
                list.hidden = false;
                refresh();
            }
            function finish() {
                animation = null;
                if (!open) {
                    list.hidden = true;
                    list.replaceChildren();
                }
            }
            if (!animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return finish();
            animation = list.animate([
                { height: start + 'px', opacity },
                { height: (open ? list.offsetHeight : 0) + 'px', opacity: open ? 1 : 0 }
            ], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
            animation.onfinish = finish;
        }
        row.onclick = e => {
            if (e.target.closest('label')) return;
            expand(toggle.getAttribute('aria-expanded') !== 'true');
        };
        async function update(next) {
            const friend = current();
            if (busy || friend?.type !== 'char') return;
            busy = true;
            try {
                next = await window.appStorage.storeFrameImages(next, friend.id);
                if (friend.id !== current()?.id) return;
                const saved = await commit(target => { target.avatarFrames = next; }, { silent: true });
                if (!saved) throw new Error();
                if (friend.id !== current()?.id) return;
                const messages = document.getElementById('chat-interface-' + friend.id)?.querySelector('.ins-chat-messages');
                if (messages) sync(current(), messages);
                refresh();
                return true;
            } catch {
                toast('头像框保存失败');
            } finally {
                busy = false;
            }
        }
        function remove(item) {
            if (!confirm('删除这个头像框？')) return;
            const s = state();
            return update({ ...s, items: s.items.filter(i => i.id !== item.id),
                selected: s.selected === item.id ? null : s.selected });
        }
        function discard() {
            if (!confirm('丢弃临时修改？')) return;
            const { items, draft } = state();
            return update({ items, selected: items.find(i => i.id === draft?.basedOn)?.id || null });
        }
        function duplicate(item) {
            const s = state();
            const copy = { ...item, id: uid(), name: item.name + ' 副本' };
            if (item.char) copy.char = { ...item.char };
            if (item.user) copy.user = { ...item.user };
            return update({ ...s, items: [...s.items, copy] });
        }
        function menu(title, actions) {
            const overlay = document.createElement('div');
            overlay.className = 'bottom-sheet-overlay af-menu';
            overlay.innerHTML = '<section class="bottom-sheet" role="dialog" aria-modal="true"><div class="sheet-handle"></div><div class="sheet-title"></div><div class="af-actions"></div></section>';
            overlay.querySelector('.sheet-title').textContent = title;
            const id = current().id;
            function close() {
                overlay.classList.remove('active');
                overlay.inert = true;
                setTimeout(() => overlay.remove(), 360);
            }
            overlay.onclick = e => { if (e.target === overlay) close(); };
            for (const [label, action] of actions) {
                const button = document.createElement('button');
                button.textContent = label;
                if (label === 'Detele' || label === 'Discard') button.className = 'af-danger';
                button.onclick = () => {
                    close();
                    if (current()?.id === id) action();
                };
                overlay.querySelector('.af-actions').append(button);
            }
            sheet.after(overlay);
            requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('active')));
        }
        function refresh() {
            const s = state();
            const friend = current();
            row.classList.toggle('af-on', !!(friend?.showAvatar && friend.avatarDisplayMode === 'two' && selected(s)));
            if (list.hidden) return;
            list.replaceChildren();
            function option(item, label, note, draft = false) {
                const line = document.createElement('div');
                line.innerHTML = '<button type="button"><span class="af-thumb"></span><span><b></b><small></small></span></button>';
                const pick = line.firstChild;
                for (const key of ['char','user']) pick.firstChild.append(portrait(current(), key, item?.[key], 22));
                pick.querySelector('b').textContent = label;
                pick.querySelector('small').textContent = note;
                const checked = selected(s) === item;
                pick.setAttribute('aria-pressed', String(checked));
                if (checked) pick.insertAdjacentHTML('beforeend', '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg>');
                pick.onclick = () => {
                    if (draft) return edit(item, true);
                    if (checked || (s.draft && !confirm('切换后将丢弃未保存的修改，继续？'))) return;
                    update({ items: s.items, selected: item?.id || null });
                };
                if (item) {
                    const more = document.createElement('button');
                    more.setAttribute('aria-label', '更多操作');
                    more.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.1"/><circle cx="12" cy="12" r="2.1"/><circle cx="19" cy="12" r="2.1"/></svg>';
                    more.onclick = () => menu('FRAME', draft
                        ? [['Edit', () => edit(item, true)], ['Discard', discard]]
                        : [['Edit', () => edit(item)], ['Copy', () => duplicate(item)], ['Detele', () => remove(item)]]);
                    line.append(more);
                }
                list.append(line);
            }
            if (s.draft) option(s.draft, s.draft.name, '未保存 · 点击编辑', true);
            option(undefined, '不使用', '不显示头像框');
            for (const item of s.items) option(item, item.name, item.char && item.user ? 'TA 和我' : item.char ? '只有 TA' : '只有我');
            list.insertAdjacentHTML('beforeend', '<div><button type="button"><span class="af-plus">+</span><b>新建头像框</b></button></div>');
            list.lastChild.firstChild.onclick = () => edit();
        }
        function edit(item = {}, draft = false) {
            if (document.querySelector('.af-editor')) return;
            const friend = current();
            const s = state();
            const page = document.createElement('section');
            page.className = 'af-editor';
            page.innerHTML = `
                <header><button aria-label="返回"><i></i></button>EDIT</header>
                <main>
                    <div class="af-card"><label>Name<button class="af-help" type="button">i</button><input placeholder="Avatar Frame"></label></div>
                    <div class="af-tabs"><button>TA</button><button>ME</button></div>
                    <div class="af-card">
                        <div class="af-preview"><div></div><aside></aside></div>
                        <button class="af-image"><span></span><span></span><i></i></button>
                        <label>URL<button class="af-help" type="button">i</button><input type="url" placeholder="https://…" autocomplete="off"></label>
                        <div class="af-fit"></div>
                    </div>
                    <div class="af-card af-manage"></div>
                </main>
                <footer><button>Apply</button><button>Save</button></footer>`;
            sheet.after(page);
            const get = selector => page.querySelector(selector);
            const close = () => page.remove();
            get('header button').onclick = close;
            const name = get('input');
            name.value = item.name || '';
            const frames = { char: item.char && {...item.char}, user: item.user && {...item.user} };
            mountControls(page, friend, frames, toast);
            async function finish(task) {
                if (current()?.id !== friend.id || busy) return;
                page.inert = true;
                if (await task()) close();
                else page.inert = false;
            }
            function collect() {
                if ((!frames.char && !frames.user) || Object.values(frames).some(f => f && !f.assetId && !valid(f.src))) {
                    toast('请上传头像框或填写有效的图片链接');
                    return;
                }
                return { ...frames, name: name.value.trim() || 'Avatar Frame' };
            }
            function save(apply) {
                const data = collect();
                if (!data) return;
                if (apply) return finish(() => update({ ...s, draft: { ...data, basedOn: item.id || item.basedOn } }));
                function store(id) {
                    const value = { ...data, id: id || uid() };
                    const items = id ? s.items.map(i => i.id === id ? value : i) : [...s.items, value];
                    finish(() => update(item.id ? { ...s, items } : { items, selected: value.id }));
                }
                if (draft && s.items.some(i => i.id === item.basedOn)) {
                    menu('FRAME', [['Overwrite', () => store(item.basedOn)], ['Save as New', () => store()]]);
                } else store(item.id);
            }
            get('footer button').onclick = () => save(true);
            get('footer button:last-child').onclick = () => save(false);
            const manage = get('.af-manage');
            if (item.id) {
                manage.innerHTML = '<button>Duplicate</button><button class="af-danger">Detele Frame</button>';
                manage.firstChild.onclick = () => {
                    const value = collect();
                    if (value) finish(() => duplicate(value));
                };
                manage.lastChild.onclick = () => finish(() => remove(item));
            } else if (draft) {
                manage.innerHTML = '<button class="af-danger">Discard</button>';
                manage.firstChild.onclick = () => finish(discard);
            }
        }
        return { refresh, reset(friend) {
            row.hidden = friend.type !== 'char';
            sheet.parentElement.querySelectorAll('.af-editor,.af-menu').forEach(el => el.remove());
            expand(false, false);
            refresh();
        }};
    }
    function mountControls(page, friend, frames, toast) {
        const get = selector => page.querySelector(selector);
        const tabs = [...page.querySelectorAll('.af-tabs button')];
        const stage = get('.af-preview div');
        const small = get('.af-preview aside');
        const image = get('.af-image');
        const url = get('[type=url]');
        const fit = get('.af-fit');
        const sliders = {};
        let key = 'char';
        function adjust(values) {
            const frame = frames[key];
            if (!frame) return;
            for (const [axis, value] of Object.entries(values)) {
                const [min, max] = limits[axis];
                frame[axis] = Math.min(max, Math.max(min, Math.round(value)));
            }
            for (const [axis, slider] of Object.entries(sliders)) {
                slider.value = frame[axis];
                slider.previousElementSibling.value = frame[axis] + '%';
                slider.style.setProperty('--fill', (frame[axis] - slider.min) * 100 / (slider.max - slider.min) + '%');
            }
            for (const box of page.querySelectorAll('.af-portrait')) position(box, frame);
        }
        for (const [axis, label] of Object.entries({ size: 'Size', x: 'Horizontal', y: 'Vertical' })) {
            const line = document.createElement('div');
            line.innerHTML = '<span>' + label + '</span><output></output><input type="range">';
            if (axis === 'size') line.firstChild.insertAdjacentHTML('beforeend', '<button class="af-help">i</button>');
            const slider = sliders[axis] = line.lastChild;
            slider.setAttribute('aria-label', label);
            [slider.min, slider.max] = limits[axis];
            slider.oninput = () => adjust({ [axis]: slider.valueAsNumber });
            fit.append(line);
        }
        fit.insertAdjacentHTML('beforeend','<button>Reset</button><button class="af-danger">Remove Frame</button>');
        fit.lastChild.previousSibling.onclick = () => adjust(defaults);
        fit.lastChild.onclick = () => { frames[key] = null; render(); };
        const tips = ['TA 和 ME 可分别设置。Apply 仅应用，Save 保存为预设。','可粘贴图片链接，或直接上传透明 PNG。','拖动头像框调整位置，双指捏合调整大小。'];
        page.querySelectorAll('.af-help').forEach((button, i) => {
            button.onclick = e => { e.preventDefault(); toast(tips[i]); };
        });
        function render() {
            const frame = frames[key];
            tabs.forEach((tab, i) => {
                const side = i ? 'user' : 'char';
                tab.setAttribute('aria-pressed', String(side === key));
                tab.classList.toggle('af-on', !!frames[side]);
            });
            const uploaded = frame?.assetId || frame?.src?.startsWith('data:');
            image.firstChild.textContent = uploaded ? 'Replace Image' : 'Image';
            image.children[1].textContent = uploaded ? 'Uploaded' : 'PNG';
            if (document.activeElement !== url || uploaded) url.value = uploaded ? '' : frame?.src || '';
            fit.hidden = !frame;
            stage.style.touchAction = frame ? 'none' : 'auto';
            stage.replaceChildren(portrait(friend, key, frame, 112));
            small.replaceChildren(...[56,40,34].map(width => portrait(friend, key, frame, width)));
            if (frame) adjust({});
        }
        tabs.forEach((tab, i) => tab.onclick = () => { key = i ? 'user' : 'char'; render(); });
        url.oninput = () => {
            const src = url.value.trim();
            if (frames[key]) delete frames[key].assetId;
            frames[key] = src ? { ...defaults, ...frames[key], src } : null;
            render();
        };
        image.onclick = () => {
            const file = document.createElement('input');
            const side = key;
            file.type = 'file';
            file.accept = 'image/*';
            file.onchange = async () => {
                if (!file.files.length) return;
                try {
                    const bitmap = await createImageBitmap(file.files[0]);
                    const scale = Math.min(1, 256 / Math.max(bitmap.width, bitmap.height));
                    const canvas = document.createElement('canvas');
                    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
                    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
                    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
                    bitmap.close();
                    if (frames[side]) delete frames[side].assetId;
                    frames[side] = { ...defaults, ...frames[side], src: canvas.toDataURL('image/png') };
                    if (side === key) render();
                } catch { toast('图片读取失败'); }
            };
            file.click();
        };
        const points = new Map();
        let start;
        function snapshot() {
            const [a,b] = points.values();
            return a && { ...frames[key], left: a.clientX, top: a.clientY,
                distance: b && Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) };
        }
        stage.onpointerdown = e => {
            if (!frames[key]) return;
            stage.setPointerCapture(e.pointerId);
            points.set(e.pointerId, e);
            start = snapshot();
        };
        stage.onpointermove = e => {
            if (!points.has(e.pointerId)) return;
            points.set(e.pointerId, e);
            if (points.size > 1) {
                if (start.distance) adjust({ size: start.size * snapshot().distance / start.distance });
            } else {
                const ratio = 100 / stage.firstChild.getBoundingClientRect().width;
                adjust({ x: start.x + (e.clientX - start.left) * ratio, y: start.y + (e.clientY - start.top) * ratio });
            }
        };
        stage.onlostpointercapture = e => { points.delete(e.pointerId); start = snapshot(); };
        render();
    }
    return { setup, sync };
})();
