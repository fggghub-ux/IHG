const lock = window.u2StartupLock;
const roundControls = '.startup-lock-round, .startup-lock-notice-cross, [data-digit]';
const glassControls = roundControls + ', .startup-lock-notice-card, .startup-lock-music';
const whiteTint = (alpha) => ({ r: 1, g: 1, b: 1, a: alpha });
const circle = {
    blur: 4, bezelWidth: 30, ior: 1.5, thickness: 30,
    tint: { r: 0, g: 0, b: 0, a: .25 }, specularOpacity: .54,
};
const notification = { blur: 12, bezelWidth: 18, tint: whiteTint(.12), specularOpacity: .6 };
const music = {
    lightDirection: -Math.PI / 6, bezelWidth: 44, tint: whiteTint(.12),
    specularOpacity: .7, specularFalloff: 1, specularWidth: 1,
    specularStrength: 1, specularSharpness: 3, oppositeSpecularStrength: .5,
};

if (navigator.gpu && lock) {
    let gpu;
    let initializing;
    let unavailable = false;
    let surface;
    let wallpaper;
    let frame = 0;
    let scrollDelay;
    const tiles = new Map();
    const targets = new Map();
    const source = document.createElement('canvas');
    const painter = source.getContext('2d');
    const probe = document.createElement('canvas');
    probe.width = probe.height = 6;
    const probePainter = probe.getContext('2d', { willReadFrequently: true });
    const resize = new ResizeObserver(invalidate);
    const changes = new MutationObserver(invalidate);

    function invalidate() {
        if (!frame && !scrollDelay && !unavailable && !document.hidden) frame = requestAnimationFrame(update);
    }

    function onScroll() {
        clearTimeout(scrollDelay);
        scrollDelay = setTimeout(() => {
            scrollDelay = null;
            invalidate();
        }, 90);
    }

    function removeTile(element) {
        const tile = tiles.get(element);
        if (!tile) return;
        tile.layer.remove();
        tile.context.unconfigure();
        element.classList.remove('has-lock-refraction');
        delete element.dataset.lockInk;
        tiles.delete(element);
    }

    function clearSurface() {
        changes.disconnect();
        resize.disconnect();
        clearTimeout(scrollDelay);
        scrollDelay = null;
        surface?.removeEventListener('scroll', onScroll, true);
        surface?.removeEventListener('animationend', invalidate);
        for (const element of tiles.keys()) removeTile(element);
    }

    function destroyTarget(target) {
        target.backdrop.destroy();
        target.core.destroy();
    }

    function fail() {
        unavailable = true;
        clearSurface();
        for (const target of targets.values()) destroyTarget(target);
        targets.clear();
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
            subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'class'],
        });
        surface.addEventListener('scroll', onScroll, true);
        surface.addEventListener('animationend', invalidate);
    }

    function createTile(element) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('webgpu');
        if (!context) throw new Error('WebGPU canvas unavailable');
        context.configure({ device: gpu.device, format: gpu.format, alphaMode: 'premultiplied' });
        const layer = document.createElement('span');
        layer.className = 'startup-lock-refraction';
        layer.setAttribute('aria-hidden', 'true');
        layer.append(canvas);
        element.prepend(layer);
        const tile = { layer, canvas, context };
        tiles.set(element, tile);
        return tile;
    }

    function targetFor(width, height) {
        const key = width + ':' + height;
        let target = targets.get(key);
        if (target) {
            targets.delete(key);
        } else {
            const backdrop = gpu.device.createTexture({
                size: [width, height], format: 'rgba8unorm',
                usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST | GPUTextureUsage.RENDER_ATTACHMENT,
            });
            target = { backdrop, core: new gpu.WebGpuGlassCore({ device: gpu.device, format: gpu.format }) };
        }
        targets.set(key, target);
        if (targets.size > 6) {
            const oldest = targets.keys().next().value;
            destroyTarget(targets.get(oldest));
            targets.delete(oldest);
        }
        return target;
    }

    function paintWallpaper(box, stage, dpr, padding, pixelWidth, pixelHeight) {
        if (source.width !== pixelWidth) source.width = pixelWidth;
        if (source.height !== pixelHeight) source.height = pixelHeight;
        const scale = Math.max(stage.width / wallpaper.naturalWidth, stage.height / wallpaper.naturalHeight);
        const width = wallpaper.naturalWidth * scale;
        const height = wallpaper.naturalHeight * scale;
        painter.setTransform(dpr, 0, 0, dpr, 0, 0);
        painter.clearRect(0, 0, pixelWidth / dpr, pixelHeight / dpr);
        painter.filter = stage.keypad ? 'blur(' + 1.5 * dpr + 'px)' : 'none';
        painter.drawImage(wallpaper, (stage.width - width) / 2 - box.x + padding,
            (stage.height - height) / 2 - box.y + padding, width, height);
        painter.filter = 'none';
        if (stage.keypad) {
            painter.fillStyle = 'rgba(0, 0, 0, .38)';
            painter.fillRect(0, 0, pixelWidth / dpr, pixelHeight / dpr);
        }
    }

    function brightness(box, padding, dpr) {
        probePainter.clearRect(0, 0, 6, 6);
        probePainter.drawImage(source, padding * dpr, padding * dpr,
            box.width * dpr, box.height * dpr, 0, 0, 6, 6);
        const pixels = probePainter.getImageData(0, 0, 6, 6).data;
        let total = 0;
        for (let i = 0; i < pixels.length; i += 4) {
            total += (pixels[i] * .2126 + pixels[i + 1] * .7152 + pixels[i + 2] * .0722) * pixels[i + 3] / 255;
        }
        return total / (36 * 255);
    }

    function renderTile(element, box, stage, dpr) {
        const tile = tiles.get(element) || createTile(element);
        const isRound = element.matches(roundControls);
        const style = getComputedStyle(element);
        const radius = isRound ? Math.min(box.width, box.height) / 2 : parseFloat(style.borderTopLeftRadius);
        const material = isRound ? circle : element.matches('.startup-lock-music') ? music : notification;
        const padding = Math.ceil(Math.max(24, material.bezelWidth + 8));
        const width = Math.ceil((box.width + padding * 2) * dpr);
        const height = Math.ceil((box.height + padding * 2) * dpr);
        const key = [box.x, box.y, box.width, box.height, stage.width, stage.height, stage.light, dpr, radius].join(':');
        if (tile.key === key && tile.wallpaper === wallpaper) return;
        tile.key = key;
        tile.wallpaper = wallpaper;
        const { canvas } = tile;
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        canvas.style.left = -padding + 'px';
        canvas.style.top = -padding + 'px';
        canvas.style.width = width / dpr + 'px';
        canvas.style.height = height / dpr + 'px';

        paintWallpaper(box, stage, dpr, padding, width, height);
        const light = brightness(box, padding, dpr);
        const tint = isRound && (stage.light || light > .61) ? whiteTint(.12) : material.tint;
        const outputLight = light * (1 - tint.a) + tint.r * tint.a;
        element.dataset.lockInk = outputLight > .56 ? 'dark' : 'light';

        const { core, backdrop } = targetFor(width, height);
        gpu.device.queue.copyExternalImageToTexture({ source }, {
            texture: backdrop, premultipliedAlpha: true,
        }, [width, height]);
        const scene = new gpu.Scene();
        const group = new gpu.Container({
            ...material, tint, spacing: 0, blendSupportGating: false, shadowColor: { r: 0, g: 0, b: 0, a: 0 },
        });
        group.add(new gpu.Glass({
            x: padding, y: padding, width: box.width, height: box.height,
            cornerRadius: radius, cornerSmoothing: 0,
        }));
        scene.add(group);
        core.render({ scene, width, height, dpr, outputTexture: tile.context.getCurrentTexture(), backdropTexture: backdrop });
        if (!element.classList.contains('has-lock-refraction')) element.classList.add('has-lock-refraction');
    }

    function draw() {
        const width = surface.clientWidth;
        const height = surface.clientHeight;
        if (!width || !height) return;
        const bounds = surface.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const stage = { width, height, keypad: surface.classList.contains('startup-lock-code'),
            light: Boolean(surface.closest('[data-lock-glass="light"]')) };
        const scaleX = bounds.width / width;
        const scaleY = bounds.height / height;
        const dpr = Math.min(devicePixelRatio || 1, 2);
        const list = surface.querySelector('.startup-lock-notice-list')?.getBoundingClientRect();
        const keep = new Set();
        for (const element of surface.querySelectorAll(glassControls)) {
            const rect = element.getBoundingClientRect();
            if (!rect.width || !rect.height) continue;
            if (list && element.matches('.startup-lock-notice-card') &&
                (rect.bottom <= list.top || rect.top >= list.bottom)) continue;
            keep.add(element);
            renderTile(element, {
                x: (rect.x - bounds.x) / scaleX, y: (rect.y - bounds.y) / scaleY,
                width: rect.width / scaleX, height: rect.height / scaleY,
            }, stage, dpr);
        }
        for (const element of tiles.keys()) if (!keep.has(element)) removeTile(element);
    }

    function update() {
        frame = 0;
        const target = lock.getGlassScreen();
        switchSurface(target.surface);
        if (!surface) return;
        wallpaper = target.wallpaper;
        if (!wallpaper) {
            for (const element of tiles.keys()) removeTile(element);
            return;
        }
        if (!gpu) {
            initializing ||= initialize().catch(fail);
            return;
        }
        try {
            draw();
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
