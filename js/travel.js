(() => {
    let root, timer, host, token = 0;
    function close() {
        token++;
        host?.cancelTasks();
        const view = document.getElementById('travel-view');
        if (view.contains(document.activeElement)) document.activeElement.blur();
        view.classList.remove('active');
        view.inert = true;
        view.setAttribute('aria-hidden', 'true');
        clearTimeout(timer);
        timer = setTimeout(() => {root?.unmount(); root = null}, 340);
    }
    async function open(){
        const id = ++token;
        const view = document.getElementById('travel-view');
        clearTimeout(timer);
        try {
            const [react, app, adapter] = await Promise.all([
                import('./travel/react.js'), import('./travel/index.js'), import('./travel/host.js')
            ]);
            if(id !== token)return;
            host = adapter;
            root?.unmount();
            root = null;
            await host.loadTravel();
            if(id !== token)return;
            root = react.c.createRoot(view);
            root.render(react.r.createElement(app.default, {onBack:close,onOpenChat:()=>window.showToast('尚未接入 iMessage')}));
            view.inert = false;
            view.setAttribute('aria-hidden','false');
            view.classList.add('active');
        } catch (error) {
            console.error(error);
            window.showToast?.('旅行加载失败，请重试');
        }
    }
    window.travelApp = {open,close};
})();
