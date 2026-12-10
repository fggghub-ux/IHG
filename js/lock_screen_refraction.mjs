const lock = window.u2StartupLock;
const roundControls = '.startup-lock-round, .startup-lock-notice-cross, [data-digit]';
const circle = {
    blur: 4, bezelWidth: 30, ior: 1.5, thickness: 30,
    tint: { r: 0, g: 0, b: 0, a: .25 },
    shadowColor: { r: 0, g: 0, b: 0, a: .22 },
    shadowOffsetY: 8, shadowBlur: 22, specularOpacity: .54,
};
const notification = {
    blur: 12, bezelWidth: 18, tint: { r: .82, g: .92, b: .95, a: .22 },
    shadowColor: { r: 0, g: 0, b: 0, a: .2 },
    shadowOffsetY: 7, shadowBlur: 21, specularOpacity: .6,
};
const music = {
    lightDirection: -Math.PI / 6, bezelWidth: 44, tint: { r: 1, g: 1, b: 1, a: .12 },
    shadowColor: { r: 0, g: 0, b: 0, a: .1 },
    shadowOffsetY: 14, shadowBlur: 30, specularOpacity: .7, specularFalloff: 1,
    specularWidth: 1, specularStrength: 1, specularSharpness: 3, oppositeSpecularStrength: .5,
};

if (navigator.gpu && lock) {
    let gpu;
    let initializing;
    let unavailable = false;
    let surface;
    let wallpaper;
    let frame = 0;
    let settling = 0;
    const layers = new Map();
    const resize = new ResizeObserver(invalidate);
    const changes = new MutationObserver(invalidate);

    function invalidate() {
        if (!frame && !unavailable && !document.hidden) frame = requestAnimationFrame(update);
    }

    function destroyLayer(layer) {
        layer.canvas.remove();
        layer.context.unconfigure();
        layer.backdrop?.destroy();
        layer.core.destroy();
    }

    function clearSurface() {
        changes.disconnect();
        resize.disconnect();
        surface?.removeEventListener('scroll', invalidate, true);
        surface?.classList.remove('has-lock-refraction');
        for (const layer of layers.values()) destroyLayer(layer);
        layers.clear();
    }

    function fail() {
        unavailable = true;
        clearSurface();
    }

    async function initialize() {
        const adapter = await navigator.gpu.requestAdapter();
        if (!adapter) return fail();
        const [{ WebGpuGlassCore, Scene, Container, Glass }, device] = await Promise.all([
            import('./vendor/lock-glass-core.mjs?v=1'), adapter.requestDevice(),
        ]);
        device.lost.then(fail);
        device.addEventListener('uncapturederror', fail);
        gpu = { device, format: navigator.gpu.getPreferredCanvasFormat(), WebGpuGlassCore, Scene, Container, Glass };
        invalidate();
    }

    function switchSurface(next) {
        if (next === surface) return;
        clearSurface();
        surface = next;
        if (!surface) return;
        resize.observe(surface);
        changes.observe(surface, {
            subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden', 'style'],
        });
        surface.addEventListener('scroll', invalidate, true);
        settling = performance.now() + 550;
    }

    function createLayer(name) {
        const canvas = document.createElement('canvas');
        canvas.className = 'startup-lock-refraction';
        canvas.setAttribute('aria-hidden', 'true');
        const context = canvas.getContext('webgpu');
        if (!context) throw new Error('WebGPU canvas unavailable');
        context.configure({ device: gpu.device, format: gpu.format, alphaMode: 'premultiplied' });
        const core = new gpu.WebGpuGlassCore({ device: gpu.device, format: gpu.format });
        const source = document.createElement('canvas');
        const layer = { canvas, context, core, source, painter: source.getContext('2d') };
        surface.append(canvas);
        layers.set(name, layer);
        return layer;
    }

    function renderLayer(name, region, stage, groups, dpr, keypad) {
        const layer = layers.get(name) || createLayer(name);
        const { canvas, painter, source } = layer;
        const w = Math.max(1, Math.round(region.width * dpr));
        const h = Math.max(1, Math.round(region.height * dpr));
        const css = [region.x, region.y, region.width, region.height].map((n) => n + 'px').join(' ');
        if (css !== layer.css) {
            layer.css = css;
            canvas.style.left = region.x + 'px';
            canvas.style.top = region.y + 'px';
            canvas.style.width = region.width + 'px';
            canvas.style.height = region.height + 'px';
        }
        if (canvas.width !== w || canvas.height !== h || !layer.backdrop) {
            canvas.width = source.width = w;
            canvas.height = source.height = h;
            layer.backdrop?.destroy();
            layer.backdrop = gpu.device.createTexture({
                size: [w, h], format: 'rgba8unorm',
                usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
            });
            layer.image = null;
        }
        const crop = [stage.width, stage.height, region.x, region.y, dpr, keypad].join(':');
        if (layer.image !== wallpaper || layer.crop !== crop) {
            layer.image = wallpaper;
            layer.crop = crop;
            const scale = Math.max(stage.width / wallpaper.naturalWidth, stage.height / wallpaper.naturalHeight);
            const width = wallpaper.naturalWidth * scale;
            const height = wallpaper.naturalHeight * scale;
            painter.setTransform(dpr, 0, 0, dpr, 0, 0);
            painter.clearRect(0, 0, w / dpr, h / dpr);
            painter.filter = keypad ? 'blur(' + 1.5 * dpr + 'px)' : 'none';
            painter.drawImage(wallpaper, (stage.width - width) / 2 - region.x,
                (stage.height - height) / 2 - region.y, width, height);
            painter.filter = 'none';
            if (keypad) {
                painter.fillStyle = 'rgba(0, 0, 0, .38)';
                painter.fillRect(0, 0, w / dpr, h / dpr);
            }
            gpu.device.queue.copyExternalImageToTexture({ source }, {
                texture: layer.backdrop, premultipliedAlpha: true,
            }, [w, h]);
        }

        const scene = new gpu.Scene();
        for (const [material, shapes, opacity] of groups) {
            if (!shapes.length) continue;
            const group = new gpu.Container({ ...material, spacing: 0, blendSupportGating: false, opacity });
            for (const shape of shapes) {
                group.add(new gpu.Glass({ ...shape, x: shape.x - region.x, y: shape.y - region.y }));
            }
            scene.add(group);
        }
        layer.core.render({ scene, width: w, height: h, dpr,
            outputTexture: layer.context.getCurrentTexture(), backdropTexture: layer.backdrop });
    }

    function draw() {
        const width = surface.clientWidth;
        const height = surface.clientHeight;
        if (!width || !height) return;
        const bounds = surface.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const stage = { x: 0, y: 0, width, height };
        const scaleX = bounds.width / width;
        const scaleY = bounds.height / height;
        const keypad = surface.classList.contains('startup-lock-code');
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const measure = (element) => {
            const rect = element.getBoundingClientRect();
            return { x: (rect.x - bounds.x) / scaleX, y: (rect.y - bounds.y) / scaleY,
                width: rect.width / scaleX, height: rect.height / scaleY };
        };
        const shapes = (selector, rounded = false) => [...surface.querySelectorAll(selector)]
            .filter((el) => el.getClientRects().length > 0)
            .map((el) => {
                const shape = measure(el);
                const radius = rounded ? shape.width / 2 : parseFloat(getComputedStyle(el).borderTopLeftRadius);
                return { ...shape, cornerRadius: radius, cornerSmoothing: 0 };
            });

        const fixed = [
            [circle, shapes(roundControls, true), 1],
            [music, shapes('.startup-lock-music'), 1],
        ];
        renderLayer('screen', stage, stage, fixed, dpr, keypad);

        const list = surface.querySelector('.startup-lock-notice-list');
        if (list?.clientHeight) {
            const region = measure(list);
            const rows = [...list.querySelectorAll('.startup-lock-notice-card')].flatMap((el) => {
                const shape = measure(el);
                if (shape.y + shape.height <= region.y || shape.y >= region.y + region.height) return [];
                const style = getComputedStyle(el);
                return [[notification, [{ ...shape, cornerRadius: parseFloat(style.borderTopLeftRadius), cornerSmoothing: 0 }],
                    Number(style.opacity)]];
            });
            renderLayer('notifications', region, stage, rows, dpr, false);
        } else if (layers.has('notifications')) {
            destroyLayer(layers.get('notifications'));
            layers.delete('notifications');
        }
        if (!surface.classList.contains('has-lock-refraction')) surface.classList.add('has-lock-refraction');
    }

    function update(now) {
        frame = 0;
        const target = lock.getGlassScreen();
        switchSurface(target?.surface);
        if (!surface) return;
        wallpaper = target.wallpaper;
        if (!wallpaper) {
            if (surface.classList.contains('has-lock-refraction')) surface.classList.remove('has-lock-refraction');
            return;
        }
        if (!gpu) {
            initializing ||= initialize().catch(fail);
            return;
        }
        try {
            draw();
            if (now < settling && surface.getAnimations?.({ subtree: true }).some((item) =>
                item.playState === 'running')) invalidate();
        } catch (_) {
            fail();
        }
    }

    new MutationObserver(invalidate).observe(document.documentElement, {
        attributes: true, attributeFilter: ['data-startup-locked'],
    });
    document.addEventListener('u2:view-opened', invalidate);
    document.addEventListener('u2:view-closing', invalidate, true);
    document.addEventListener('visibilitychange', invalidate);
    window.addEventListener('resize', invalidate);
    window.addEventListener('u2:lock-glass-change', invalidate);
    invalidate();
}
