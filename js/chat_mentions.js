(function () {
  window.createChatMentions = function ({
    input: localValue1,
    root: localValue2,
    mount: localValue3,
    getMembers: localValue4,
    getMemberSources: localValue5,
    getMemberById: localValue6,
    getAvatar: localValue7,
    getAvatarMember: localValue8,
    focus: localValue9,
    onStateChange: localValue10,
    delay = 500
  }) {
    const localValue11 = document.createElement("div");
    localValue11.className = "chat-mention-picker", localValue11.setAttribute("role", "listbox"), localValue11.setAttribute("aria-label", "选择艾特成员"), localValue11.id = "chat-mentions-" + Math.random().toString(36).slice(2), localValue11.hidden = true, localValue3.appendChild(localValue11), localValue1.setAttribute("aria-controls", localValue11.id), localValue1.setAttribute("aria-expanded", "false");
    const localValue12 = 8,
      localValue13 = 800,
      localValue14 = /\s/u,
      localValue15 = window.PointerEvent ? ["pointerdown"] : ["touchstart", "mousedown"];
    let localValue16 = null,
      localValue17 = [],
      localValue18 = 0,
      localValue19 = false,
      localValue20 = null,
      localValue21 = null,
      localValue22 = null,
      localValue23 = [],
      localValue24 = "",
      localValue25 = 0,
      localValue26 = null;
    const localValue27 = [];
    function localValue28(localValue29, localValue30, localValue31, localValue32 = false) {
      localValue29.addEventListener(localValue30, localValue31, localValue32), localValue27.push(() => localValue29.removeEventListener(localValue30, localValue31, localValue32));
    }
    function localValue33(localValue34) {
      if (localValue11.hidden === !localValue34) return;
      localValue11.hidden = !localValue34, localValue1.setAttribute("aria-expanded", String(localValue34));
    }
    function localValue35(localValue36) {
      if (!localValue2.isConnected) return localValue37();
      if (localValue36.target !== localValue1 && !localValue11.contains(localValue36.target)) localValue38();
    }
    function localValue38() {
      if (!localValue16) return;
      localValue15.forEach(localValue39 => document.removeEventListener(localValue39, localValue35, true)), localValue33(false), localValue16 = null, localValue17 = [], localValue22 = null, localValue23 = [], localValue25 = 0, localValue26 = null, localValue11.replaceChildren(), localValue10?.(-1);
    }
    function localValue40() {
      const localValue41 = document.createDocumentFragment(),
        localValue42 = Math.min(localValue17.length, localValue25 + localValue12);
      for (let localValue43 = localValue25; localValue43 < localValue42; localValue43++) {
        const localValue44 = localValue17[localValue43].member,
          localValue45 = document.createElement("button");
        localValue45.type = "button", localValue45.className = "chat-mention-option", localValue45.setAttribute("role", "option"), localValue45.dataset.mentionIndex = String(localValue43), localValue45.setAttribute("aria-selected", "false");
        const localValue46 = document.createElement(localValue44.avatar ? "img" : "span");
        localValue46.className = "chat-mention-avatar";
        if (localValue44.avatar) localValue46.src = localValue44.avatar, localValue46.alt = "", localValue46.loading = "lazy", localValue46.decoding = "async";else localValue46.textContent = localValue44.isAll ? "＠" : localValue44.name.slice(0, 1);
        const localValue47 = document.createElement("span");
        localValue47.textContent = localValue44.name;
        if (localValue44.handle) {
          const localValue48 = document.createElement("small");
          localValue48.textContent = localValue44.handle, localValue47.appendChild(localValue48);
        }
        localValue45.append(localValue46, localValue47), localValue41.appendChild(localValue45);
      }
      localValue25 = localValue42, localValue11.appendChild(localValue41);
    }
    function localValue49(localValue50 = false) {
      while (localValue18 >= localValue25 && localValue25 < localValue17.length) localValue40();
      localValue26?.setAttribute("aria-selected", "false"), localValue26 = localValue11.children[localValue18] || null, localValue26?.setAttribute("aria-selected", "true");
      if (localValue50) localValue26?.scrollIntoView?.({
        block: "nearest"
      });
    }
    function localValue51(localValue52, localValue53) {
      if (localValue19 || localValue1.disabled || localValue1.readOnly) return localValue38();
      if (!localValue52) return localValue38();
      const localValue54 = localValue53?.start ?? localValue1.selectionStart ?? localValue1.value.length,
        localValue55 = localValue53?.end ?? localValue1.selectionEnd ?? localValue54,
        localValue56 = "@" + localValue52.name + " ";
      if (localValue1.maxLength > 0 && localValue1.value.length - (localValue55 - localValue54) + localValue56.length > localValue1.maxLength) {
        window.showToast?.("输入内容已达到长度上限");
        return;
      }
      localValue1.value = localValue1.value.slice(0, localValue54) + localValue56 + localValue1.value.slice(localValue55), localValue38(), (localValue9 || (localValue57 => localValue57.focus({
        preventScroll: true
      })))(localValue1), localValue1.setSelectionRange(localValue54 + localValue56.length, localValue54 + localValue56.length), localValue1.dispatchEvent(new Event("input", {
        bubbles: true
      }));
    }
    function localValue58(localValue59, localValue60 = localValue16) {
      if (localValue19 || localValue1.disabled || localValue1.readOnly) return localValue38();
      const localValue61 = localValue6 ? localValue6(localValue59.id) : localValue4().find(localValue62 => String(localValue62.id) === String(localValue59.id));
      localValue51(localValue61, localValue60);
    }
    function localValue63(localValue64) {
      if (localValue19 || localValue64?.isComposing || localValue1.disabled || localValue1.readOnly) return localValue38();
      const localValue65 = localValue1.value,
        localValue66 = localValue1.selectionStart ?? localValue65.length;
      if (localValue1.selectionEnd !== localValue1.selectionStart) return localValue38();
      let localValue67 = localValue66 - 1;
      while (localValue67 >= 0 && localValue65[localValue67] !== "@" && !localValue14.test(localValue65[localValue67])) localValue67--;
      if (localValue65[localValue67] !== "@" || localValue67 > 0 && !localValue14.test(localValue65[localValue67 - 1])) return localValue38();
      const localValue68 = localValue65.slice(localValue67 + 1, localValue66).toLocaleLowerCase(),
        localValue69 = localValue16?.start !== localValue67;
      if (!localValue16) localValue15.forEach(localValue70 => document.addEventListener(localValue70, localValue35, {
        capture: true,
        passive: true
      }));
      localValue16 = {
        start: localValue67,
        end: localValue66
      };
      if (localValue69) localValue10?.(localValue67);
      const localValue71 = localValue5?.() || [],
        localValue72 = localValue69 || localValue71.length !== localValue23.length || localValue71.some((localValue73, localValue74) => localValue73 !== localValue23[localValue74]);
      localValue72 && (localValue23 = localValue71, localValue22 = localValue4().map(localValue75 => ({
        member: localValue75,
        search: (localValue75.name + " " + (localValue75.handle || "")).toLocaleLowerCase()
      })));
      if (!localValue72 && localValue68 === localValue24) return;
      const localValue76 = !localValue72 && localValue68.startsWith(localValue24) ? localValue17 : localValue22,
        localValue77 = localValue68 ? localValue76.filter(localValue78 => localValue78.member.isAll || localValue78.search.includes(localValue68)) : localValue22;
      localValue24 = localValue68;
      if (localValue77 === localValue17 || localValue77.length === localValue17.length && localValue77.every((localValue79, localValue80) => localValue79 === localValue17[localValue80])) return;
      localValue17 = localValue77, localValue11.replaceChildren(), localValue25 = 0, localValue18 = 0, localValue26 = null, localValue33(localValue17.length > 0), localValue17.length && (localValue40(), localValue49());
    }
    localValue28(localValue11, "pointerdown", localValue81 => {
      if (localValue81.target.closest("[data-mention-index]")) localValue81.preventDefault();
    }), localValue28(localValue11, "click", localValue82 => {
      const localValue83 = localValue82.target.closest("[data-mention-index]");
      if (localValue83) {
        const localValue84 = localValue17[Number(localValue83.dataset.mentionIndex)]?.member;
        if (localValue84) localValue58(localValue84);
      }
    }), localValue28(localValue11, "scroll", () => {
      if (!localValue11.hidden && localValue25 < localValue17.length && localValue11.scrollTop + localValue11.clientHeight >= localValue11.scrollHeight - 60) localValue40();
    }, {
      passive: true
    }), localValue28(localValue1, "input", localValue63), localValue28(localValue1, "compositionstart", () => {
      localValue19 = true, localValue85(), localValue38();
    }), localValue28(localValue1, "compositionend", () => {
      localValue19 = false, localValue63();
    }), localValue28(localValue1, "click", localValue63), localValue28(localValue1, "keyup", localValue86 => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(localValue86.key)) localValue63();
    }), localValue28(localValue1, "keydown", localValue87 => {
      if (localValue19 || localValue87.isComposing || localValue87.keyCode === 229 || localValue11.hidden) return;
      if (!["ArrowDown", "ArrowUp", "Enter", "Escape"].includes(localValue87.key)) return;
      localValue87.preventDefault(), localValue87.stopImmediatePropagation();
      if (localValue87.key === "Escape") return localValue38();
      if (localValue87.key === "Enter") return localValue58(localValue17[localValue18].member);
      localValue18 = Math.max(0, Math.min(localValue17.length - 1, localValue18 + (localValue87.key === "ArrowDown" ? 1 : -1))), localValue49(true);
    }, true);
    function localValue88() {
      if (localValue21 !== null) clearTimeout(localValue21);
      localValue21 = null;
    }
    function localValue85() {
      localValue88();
      if (localValue20 && !localValue20.handled) localValue20.invalid = true;
    }
    function localValue89() {
      localValue88(), localValue20 = null, localValue19 = false, localValue38();
    }
    function localValue90(localValue91) {
      return localValue91.pointerId == null || localValue91.pointerId < 0 || localValue20.pointerId == null || localValue91.pointerId === localValue20.pointerId;
    }
    function localValue92(localValue93) {
      return localValue20 && localValue90(localValue93) && localValue20.avatar.contains(localValue93.target) && (!localValue20.released || Date.now() - localValue20.releasedAt < localValue13);
    }
    function localValue94() {
      localValue88();
      if (!localValue20 || localValue20.invalid || localValue20.handled || !localValue2.isConnected || !localValue2.contains(localValue20.avatar) || localValue19 || localValue1.disabled || localValue1.readOnly) return;
      localValue20.handled = true, localValue51(localValue8?.(localValue20.avatar), null);
    }
    function localValue95(localValue96) {
      if (localValue96.isPrimary === false || localValue96.touches?.length > 1) return localValue85();
      if (localValue96.type === "mousedown" && (localValue96.sourceCapabilities?.firesTouchEvents || localValue20?.touch && localValue92(localValue96))) return;
      localValue88(), localValue20 = null;
      if (localValue19 || localValue1.disabled || localValue1.readOnly || localValue96.button != null && localValue96.button !== 0 && localValue96.button !== 2) return;
      const localValue97 = localValue7?.(localValue96.target);
      if (!localValue97) return;
      localValue96.stopPropagation();
      const localValue98 = localValue96.pointerType === "touch" || localValue96.type === "touchstart";
      if (!localValue98 && localValue96.button === 0 && document.activeElement === localValue1) localValue96.preventDefault();
      const localValue99 = localValue96.touches?.[0] || localValue96,
        localValue100 = {
          avatar: localValue97,
          touch: localValue98,
          pointerId: localValue96.pointerId,
          x: localValue99.clientX,
          y: localValue99.clientY
        };
      localValue20 = localValue100;
      if (localValue96.button !== 2) localValue21 = setTimeout(() => {
        if (localValue20 === localValue100 && !localValue100.released) localValue94();
      }, delay);
    }
    function localValue101(localValue102) {
      if (!localValue20 || localValue20.released || localValue20.handled || !localValue90(localValue102)) return;
      const localValue103 = localValue102.touches?.[0] || localValue102;
      if (localValue102.touches?.length > 1 || Math.hypot(localValue103.clientX - localValue20.x, localValue103.clientY - localValue20.y) > 10) localValue85();
    }
    function localValue104(localValue105) {
      if (!localValue20 || localValue20.released || !localValue90(localValue105)) return;
      localValue88(), localValue20.released = true, localValue20.releasedAt = Date.now();
    }
    function localValue106() {
      if (localValue20 && !localValue20.released) localValue85();
    }
    window.PointerEvent ? (localValue28(localValue2, "pointermove", localValue101, {
      capture: true,
      passive: true
    }), localValue28(localValue2, "pointerleave", localValue106), localValue28(window, "pointerup", localValue104, true), localValue28(window, "pointercancel", localValue104, true)) : (localValue28(localValue2, "touchmove", localValue101, {
      capture: true,
      passive: true
    }), localValue28(localValue2, "mousemove", localValue101, {
      capture: true,
      passive: true
    }), localValue28(window, "touchend", localValue104, true), localValue28(window, "touchcancel", localValue104, true), localValue28(window, "mouseup", localValue104, true), localValue28(localValue2, "mouseleave", localValue106));
    localValue15.forEach(localValue107 => localValue28(localValue2, localValue107, localValue95, localValue107 === "touchstart" ? {
      capture: true,
      passive: true
    } : true)), localValue28(window, "blur", localValue89), localValue28(localValue2, "scroll", localValue85, {
      capture: true,
      passive: true
    }), localValue28(localValue2, "contextmenu", localValue108 => {
      if (!localValue7?.(localValue108.target)) return;
      localValue108.preventDefault(), localValue108.stopImmediatePropagation();
      if (localValue92(localValue108)) localValue94();
    }, true), localValue28(localValue2, "click", localValue109 => {
      if (!localValue20?.handled || localValue20.clickSuppressed || localValue109.detail === 0 || !localValue92(localValue109)) return;
      localValue20.clickSuppressed = true, localValue109.preventDefault(), localValue109.stopImmediatePropagation();
    }, true);
    function localValue37() {
      localValue89(), localValue27.splice(0).forEach(localValue110 => localValue110()), localValue11.remove(), localValue1.removeAttribute("aria-controls"), localValue1.removeAttribute("aria-expanded");
    }
    return {
      hide: localValue38,
      reset: localValue89,
      refresh: localValue63,
      insert: localValue111 => localValue58(localValue111, null),
      destroy: localValue37
    };
  };
})();
