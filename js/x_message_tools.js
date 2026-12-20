(function () {
  'use strict';

  const localValue1 = new WeakMap(),
    localValue2 = (localValue3, localValue4 = 160) => typeof localValue3 === "string" ? localValue3.trim().slice(0, localValue4) : "",
    localValue5 = localValue6 => {
      if (!localValue1.has(localValue6)) localValue1.set(localValue6, new Map(localValue6.map(localValue7 => [String(localValue7.id), localValue7])));
      return localValue1.get(localValue6);
    },
    localValue8 = localValue9 => {
      const localValue10 = localValue2(localValue9?.replyToId);
      return {
        replyToId: localValue10,
        replySnapshot: localValue10 && localValue9?.replySnapshot ? {
          name: localValue2(localValue9.replySnapshot.name, 80),
          text: localValue2(localValue9.replySnapshot.text),
          type: localValue9.replySnapshot.type === "post-card" ? "post-card" : "text"
        } : null
      };
    },
    localValue11 = (localValue12, localValue13) => ({
      replyToId: String(localValue12.id),
      replySnapshot: {
        name: localValue2(localValue13, 80) || "成员",
        text: localValue2(localValue12.type === "post-card" ? localValue12.postSnapshot?.text || localValue12.text : localValue12.text) || "分享了一条帖子",
        type: localValue12.type === "post-card" ? "post-card" : "text"
      }
    });
  function localValue14(localValue15, localValue16, localValue17) {
    if (!localValue15?.replyToId) return null;
    const localValue18 = localValue5(localValue16).get(localValue15.replyToId);
    if (localValue18 && localValue18.id !== localValue15.id && localValue18.type !== "system") return {
      ...localValue11(localValue18, localValue17(localValue18)),
      target: localValue18
    };
    return {
      ...localValue8(localValue15),
      replySnapshot: {
        name: localValue15.replySnapshot?.name || "消息",
        text: "原消息已删除",
        type: "text"
      },
      target: null
    };
  }
  window.XMessageReplies = {
    index: localValue5,
    normalize: localValue8,
    capture: localValue11,
    resolve: localValue14,
    fromAi(localValue19, localValue20, localValue21) {
      const localValue22 = localValue2(localValue19?.replyToId);
      if (!localValue22) return localValue8(null);
      const localValue23 = localValue5(localValue20).get(localValue22);
      return localValue23 && localValue23.type !== "system" ? localValue11(localValue23, localValue21(localValue23)) : localValue8(null);
    },
    html(localValue24, localValue25, localValue26, localValue27) {
      const localValue28 = localValue14(localValue24, localValue25, localValue26);
      if (!localValue28) return "";
      return "<span class=\"x-chat-reply-quote\"><strong>回复 " + localValue27(localValue28.replySnapshot.name) + "</strong><span>" + localValue27(localValue28.replySnapshot.text) + "</span></span>";
    },
    context(localValue29, localValue30, localValue31) {
      const localValue32 = localValue14(localValue29, localValue30, localValue31);
      return localValue32 ? {
        replyToId: localValue32.target ? localValue32.replyToId : "",
        replySnapshot: localValue32.replySnapshot
      } : {};
    },
    composer(localValue33, localValue34, localValue35) {
      const localValue36 = document.createElement("div");
      return localValue36.className = "x-chat-reply-preview", localValue36.hidden = true, localValue33.querySelector(".x-chat-toolbar").after(localValue36), localValue36.innerHTML = "<span><strong></strong><span></span></span><button type=\"button\" aria-label=\"取消回复\">×</button>", localValue36.querySelector("button").addEventListener("click", () => {
        localValue35(), localValue34.focus?.({
          preventScroll: true
        });
      }), localValue37 => {
        localValue36.hidden = !localValue37;
        if (!localValue37) return;
        const localValue38 = localValue37.replyToId + ":" + localValue37.replySnapshot.name + ":" + localValue37.replySnapshot.text;
        if (localValue36.xReplyKey === localValue38) return;
        localValue36.xReplyKey = localValue38, localValue36.querySelector("strong").textContent = "回复 " + localValue37.replySnapshot.name, localValue36.querySelector("span > span").textContent = localValue37.replySnapshot.text;
      };
    }
  }, window.createXMessageTools = function ({
    view: localValue39,
    root: localValue40,
    getMessage: localValue41,
    edit: localValue42,
    remove: localValue43,
    reply: localValue44,
    canModify = () => true
  }) {
    const localValue45 = document.createElement("div");
    localValue45.className = "x-message-tools", localValue45.hidden = true, localValue45.innerHTML = "<section class=\"x-message-tools-panel\" role=\"dialog\" aria-modal=\"true\" aria-label=\"消息操作\">\n            <div class=\"x-message-tools-actions\"><button type=\"button\" data-tool=\"reply\"><i class=\"fas fa-reply\" aria-hidden=\"true\"></i><span>回复</span></button><button type=\"button\" data-tool=\"edit\"><i class=\"fas fa-pen\" aria-hidden=\"true\"></i><span>编辑</span></button><button type=\"button\" data-tool=\"delete\" class=\"danger\"><i class=\"far fa-trash-alt\" aria-hidden=\"true\"></i><span>删除</span></button></div>\n            <form hidden><label>原文<textarea name=\"text\" rows=\"4\"></textarea></label><label>中文翻译<textarea name=\"translation\" rows=\"2\"></textarea></label><p class=\"x-tools-error\" role=\"status\"></p><button type=\"submit\">保存修改</button></form>\n            <button type=\"button\" data-tool=\"close\">取消</button></section>", localValue39.appendChild(localValue45), window.mobileInputCompat?.registerFocusScope?.({
      selector: ".x-message-tools:not([hidden])",
      priority: 40,
      preferFocusScope: true,
      preferNativeResize: true,
      followViewportOrigin: true,
      resolveScrollContainer: (localValue46, localValue47) => localValue47.querySelector(".x-message-tools-panel"),
      scrollBehavior: "focus"
    });
    let localValue48 = null,
      localValue49 = null,
      localValue50 = null,
      localValue51 = 0,
      localValue52 = false,
      localValue53 = null,
      localValue54 = null;
    const localValue55 = [],
      localValue56 = (localValue57, localValue58, localValue59) => {
        localValue40.addEventListener(localValue57, localValue58, localValue59), localValue55.push(() => localValue40.removeEventListener(localValue57, localValue58, localValue59));
      },
      localValue60 = localValue45.querySelector("form"),
      localValue61 = localValue45.querySelector(".x-message-tools-actions"),
      localValue62 = localValue45.querySelector(".x-message-tools-panel");
    function localValue63() {
      if (localValue45.hidden || localValue45.classList.contains("is-editing") || !localValue54?.getBoundingClientRect || !localValue62.getBoundingClientRect) return;
      const localValue64 = localValue54.querySelector(".x-dm-chat-bubble, .x-fan-post-card, .x-dm-post-card"),
        localValue65 = localValue45.getBoundingClientRect(),
        localValue66 = localValue64?.getBoundingClientRect?.() || localValue54.getBoundingClientRect(),
        localValue67 = localValue62.getBoundingClientRect(),
        localValue68 = window.visualViewport,
        localValue69 = Math.max(12, (localValue68?.offsetTop || 0) - localValue65.top + 8),
        localValue70 = Math.min(localValue65.height - 12, (localValue68?.offsetTop || 0) + (localValue68?.height || window.innerHeight || localValue65.height) - localValue65.top - 12),
        localValue71 = Math.max(12, Math.min(localValue65.width - localValue67.width - 12, localValue66.left - localValue65.left + (localValue66.width - localValue67.width) / 2)),
        localValue72 = localValue66.top - localValue65.top - localValue67.height - 8,
        localValue73 = localValue66.bottom - localValue65.top + 8,
        localValue74 = localValue72 >= localValue69 ? localValue72 : localValue73;
      localValue62.style.left = localValue71 + "px", localValue62.style.top = Math.max(localValue69, Math.min(localValue70 - localValue67.height, localValue74)) + "px";
    }
    const localValue75 = () => {
      if (localValue52) return;
      localValue45.hidden = true, localValue48 = null, localValue54?.classList.remove("x-message-menu-target"), localValue54 = null, localValue53?.focus?.({
        preventScroll: true
      });
    };
    function localValue76() {
      if (localValue49 !== null) clearTimeout(localValue49);
      localValue49 = null, localValue50 = null;
    }
    function localValue77(localValue78) {
      const localValue79 = localValue41(localValue78);
      if (!localValue79) return;
      localValue54?.classList.remove("x-message-menu-target"), localValue54 = [...localValue40.querySelectorAll("[data-message-id]")].find(localValue80 => localValue80.dataset.messageId === localValue78) || null, localValue54?.classList.add("x-message-menu-target"), localValue53 = document.activeElement, localValue48 = {
        ...localValue79
      }, localValue52 = false, localValue61.hidden = false, localValue60.hidden = true, localValue45.hidden = false, localValue45.classList.remove("is-editing"), localValue45.querySelector("[data-tool=\"reply\"]").hidden = typeof localValue44 !== "function", localValue45.querySelector("[data-tool=\"edit\"]").hidden = localValue79.type === "post-card" || !canModify(localValue79), localValue45.querySelector("[data-tool=\"delete\"]").hidden = !canModify(localValue79), localValue45.querySelector("[data-tool=\"delete\"] span").textContent = "删除", localValue45.querySelector("[data-tool=\"close\"]").hidden = true, localValue63(), [...localValue61.querySelectorAll("button")].find(localValue81 => !localValue81.hidden)?.focus?.({
        preventScroll: true
      });
    }
    return localValue56("pointerdown", localValue82 => {
      if (localValue82.button && localValue82.button !== 0) return;
      const localValue83 = localValue82.target.closest("[data-message-id]");
      if (!localValue83) return;
      localValue76(), localValue50 = {
        x: localValue82.clientX,
        y: localValue82.clientY,
        id: localValue83.dataset.messageId
      }, localValue49 = setTimeout(() => {
        const localValue84 = localValue50?.id;
        localValue76(), localValue84 && (localValue51 = Date.now() + 700, localValue77(localValue84));
      }, 500);
    }), localValue56("pointermove", localValue85 => {
      if (localValue50 && Math.hypot(localValue85.clientX - localValue50.x, localValue85.clientY - localValue50.y) > 10) localValue76();
    }), ["pointerup", "pointercancel", "scroll"].forEach(localValue86 => localValue56(localValue86, localValue76, {
      passive: true
    })), localValue56("contextmenu", localValue87 => {
      const localValue88 = localValue87.target.closest("[data-message-id]");
      localValue88 && (localValue87.preventDefault(), localValue76(), localValue77(localValue88.dataset.messageId));
    }), localValue56("click", localValue89 => {
      Date.now() < localValue51 && (localValue89.preventDefault(), localValue89.stopImmediatePropagation());
    }, true), localValue45.addEventListener("click", async localValue90 => {
      if (localValue90.target === localValue45) {
        localValue75();
        return;
      }
      const localValue91 = localValue90.target.closest("[data-tool]")?.dataset.tool;
      if (localValue91 === "close") localValue75();
      if (!localValue48 || localValue52) return;
      if ((localValue91 === "edit" || localValue91 === "delete") && !canModify(localValue48)) return;
      if (localValue91 === "reply") {
        const localValue92 = localValue48;
        localValue75(), localValue44?.(localValue92);
        return;
      }
      localValue91 === "edit" && (localValue45.classList.add("is-editing"), localValue45.querySelector("[data-tool=\"close\"]").hidden = false, localValue61.hidden = true, localValue60.hidden = false, localValue60.querySelector("[name=\"text\"]").value = localValue48.text || "", localValue60.querySelector("[name=\"translation\"]").value = localValue48.translation || "", localValue60.querySelector(".x-tools-error").textContent = "", localValue60.querySelector("[name=\"text\"]").focus());
      if (localValue91 === "delete") {
        const localValue93 = localValue45.querySelector("[data-tool=\"delete\"]");
        if (localValue93.querySelector("span").textContent !== "确认删除") {
          localValue93.querySelector("span").textContent = "确认删除", localValue63();
          return;
        }
        localValue52 = true, localValue93.disabled = true;
        try {
          (await localValue43(localValue48)) && (localValue52 = false, localValue75());
        } finally {
          localValue52 = false, localValue93.disabled = false;
        }
      }
    }), localValue60.addEventListener("submit", async localValue94 => {
      localValue94.preventDefault();
      if (!localValue48 || localValue52) return;
      const localValue95 = localValue60.querySelector("[name=\"text\"]").value.trim();
      if (!localValue95) {
        localValue60.querySelector(".x-tools-error").textContent = "消息不能为空";
        return;
      }
      let localValue96 = localValue60.querySelector("[name=\"translation\"]").value.trim();
      if (localValue95 !== localValue48.text && localValue96 === (localValue48.translation || "")) localValue96 = "";
      localValue52 = true;
      const localValue97 = localValue60.querySelector("[type=\"submit\"]");
      localValue97.disabled = true;
      try {
        if (await localValue42(localValue48, {
          text: localValue95,
          translation: localValue96,
          editedAt: Date.now()
        })) localValue52 = false, localValue75();else localValue60.querySelector(".x-tools-error").textContent = "保存失败或消息已改变，请重试";
      } finally {
        localValue52 = false, localValue97.disabled = false;
      }
    }), localValue45.addEventListener("keydown", localValue98 => {
      if (localValue98.key === "Escape") localValue75();
    }), window.addEventListener?.("resize", localValue63), window.visualViewport?.addEventListener?.("resize", localValue63), {
      open: localValue77,
      reset() {
        localValue52 = false, localValue76(), localValue75();
      },
      destroy() {
        localValue52 = false, localValue76(), localValue55.forEach(localValue99 => localValue99()), window.removeEventListener?.("resize", localValue63), window.visualViewport?.removeEventListener?.("resize", localValue63), localValue54?.classList.remove("x-message-menu-target"), localValue48 = localValue53 = localValue54 = null, localValue45.remove();
      }
    };
  };
})();
