(() => {
    const bindings = new WeakMap();

    function isSendEnter(event) {
        return event?.key === 'Enter' && !event.isComposing && event.keyCode !== 229 &&
            !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey;
    }

    function unregister(input) {
        bindings.get(input)?.();
    }

    function register({ input, onSend, enterKeyHint = 'send', allowEmpty = false, blurAfterSend = false }) {
        if (!input || typeof onSend !== 'function') return () => {};
        unregister(input);
        input.setAttribute('enterkeyhint', enterKeyHint);
        function submit(event) {
            if (!isSendEnter(event)) return;
            event.preventDefault();
            const text = input.value.trim();
            if (!text && !allowEmpty) return;
            try {
                const result = onSend({ event, input, text });
                result?.catch?.(error => console.error('Input action failed', error));
            } catch (error) {
                console.error('Input action failed', error);
            }
            if (blurAfterSend) input.blur();
        }
        function cleanup() {
            input.removeEventListener('keydown', submit);
            if (bindings.get(input) === cleanup) bindings.delete(input);
        }
        bindings.set(input, cleanup);
        input.addEventListener('keydown', submit);
        return cleanup;
    }

    window.inputActions = { register, unregister, isSendEnter };
})();
