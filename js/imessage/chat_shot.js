import { domToPng } from '../vendor/modern-screenshot.js';

function renderConversation(page, friend, messages, wall, bars) {
    const chat = page.cloneNode(false);
    chat.id = 'im-shot-chat';
    chat.classList.remove('batch-selection-active', 'app-keyboard-open');
    if (!wall) {
        chat.classList.remove('has-chat-bg');
        chat.style.removeProperty('--im-chat-bg-image');
    }
    if (bars) {
        const header = page.querySelector('.chat-sticky-container').cloneNode(false);
        const nav = page.querySelector('.chat-top-bar').cloneNode(true);
        nav.style.removeProperty('display');
        header.append(nav);
        chat.append(header);
    }
    const list = page.querySelector('.ins-chat-messages').cloneNode(false);
    chat.append(list);
    let previous;
    for (const message of messages) {
        const time = Number(message.timestamp);
        if (!previous || time - previous >= 300000) {
            window.imChat.renderTimestamp(time, list, friend, message);
        }
        window.imChat.renderMessageBubble(message, friend, list, time);
        previous = time;
    }
    list.querySelectorAll('.chat-checkbox-wrapper').forEach(node => node.remove());
    if (bars) {
        const footer = page.querySelector('.ins-chat-input-container').cloneNode(false);
        const input = page.querySelector('.ins-chat-input-wrapper').cloneNode(true);
        input.style.removeProperty('display');
        input.querySelector('.chat-input').value = '';
        footer.append(input);
        chat.append(footer);
    }
    chat.querySelectorAll('img').forEach(img => img.loading = 'eager');
    return chat;
}

async function makePng(page, friend, messages, wall, bars) {
    const host = document.createElement('div');
    host.className = 'im-shot-host';
    host.inert = true;
    const css = document.getElementById('custom-style-' + friend.id)?.textContent;
    if (css) {
        const style = document.createElement('style');
        style.textContent = css.replaceAll('#' + page.id, '#im-shot-chat');
        host.append(style);
    }
    const chat = renderConversation(page, friend, messages, wall, bars);
    host.append(chat);
    page.parentElement.append(host);
    try {
        await document.fonts.ready;
        await Promise.all(Array.from(chat.querySelectorAll('img'), img => img.decode().catch(() => {})));
        return await domToPng(chat, { width: 390, scale: Math.max(3, Math.min(4, devicePixelRatio || 3)) });
    } finally {
        host.remove();
    }
}

async function prepareSave(url) {
    const name = '聊天截图-' + Date.now() + '.png';
    if (navigator.canShare && navigator.share) {
        const blob = await (await fetch(url)).blob();
        const files = [new File([blob], name, { type: 'image/png' })];
        if (navigator.canShare({ files })) return () => navigator.share({ files });
    }
    const link = document.createElement('a');
    link.download = name;
    link.href = url;
    return () => link.click();
}

export function openChatShot(page, friend, selection) {
    if (!selection.size || document.querySelector('.im-shot-overlay')) return;
    const messages = friend.messages.filter(m => m && selection.has(
        m.id ? 'id:' + m.id : 'timestamp:' + m.timestamp,
    ));
    if (messages.length !== selection.size) throw new Error('所选消息已变化，请重新选择');
    const overlay = document.createElement('div');
    overlay.className = 'bottom-sheet-overlay detail-sheet-overlay wb-centered-modal-overlay im-shot-overlay active';
    overlay.innerHTML = `
        <section class="im-shot-card" role="dialog" aria-modal="true" aria-labelledby="im-shot-title">
            <header id="im-shot-title">截图 · ${messages.length} 条
                <button aria-label="关闭"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 6l8 8M6 14l8-8"/></svg></button>
            </header>
            <div class="im-shot-preview" aria-live="polite">正在生成</div>
            <div class="im-shot-options">
                <label>聊天背景<input type="checkbox" role="switch" checked></label>
                <label>顶栏和底栏<input type="checkbox" role="switch" checked></label>
            </div>
            <button class="im-shot-save" disabled>保存图片</button>
        </section>`;
    const preview = overlay.querySelector('.im-shot-preview');
    const save = overlay.querySelector('.im-shot-save');
    const [wall, bars] = overlay.querySelectorAll('input');
    const close = () => overlay.remove();
    overlay.querySelector('header button').onclick = close;
    overlay.onclick = event => { if (event.target === overlay) close(); };
    const modal = document.getElementById('custom-modal-overlay');
    (modal?.parentElement || document.body).append(overlay);

    let busy = false, saveImage;
    async function refresh() {
        if (busy) return;
        busy = true;
        save.disabled = true;
        preview.setAttribute('aria-busy', 'true');
        while (overlay.isConnected) {
            const background = wall.checked, showBars = bars.checked;
            try {
                const url = await makePng(page, friend, messages, background, showBars);
                if (!overlay.isConnected) break;
                saveImage = await prepareSave(url);
                if (background !== wall.checked || showBars !== bars.checked) continue;
                const image = new Image();
                image.alt = '聊天截图预览';
                image.src = url;
                preview.replaceChildren(image);
                save.disabled = false;
            } catch (error) {
                preview.textContent = '截图失败，请重试';
                console.error(error);
            }
            break;
        }
        preview.removeAttribute('aria-busy');
        busy = false;
    }
    overlay.onchange = refresh;
    save.onclick = async () => {
        save.disabled = true;
        try {
            await saveImage();
            close();
        } catch (error) {
            if (error.name !== 'AbortError') window.showToast?.('保存失败，请重试');
            if (!busy) save.disabled = false;
        }
    };
    refresh();
}
