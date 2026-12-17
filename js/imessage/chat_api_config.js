(function () {
  function localValue1(localValue2, localValue3) {
    return localValue3 === "offline" && localValue2?.offlineApiEnabled == null ? !!String(localValue2?.offlineApiPresetId || "").trim() : localValue2?.[localValue3 + "ApiEnabled"] === true;
  }
  function localValue4(localValue5, localValue6 = "online") {
    const localValue7 = localValue1(localValue5, localValue6),
      localValue8 = String(localValue5?.[localValue6 + "ApiPresetId"] || "").trim(),
      localValue9 = localValue7 ? (window.getApiPresets?.() || []).find(localValue10 => String(localValue10.id) === localValue8) : null,
      localValue11 = localValue6 === "offline" ? "线下" : "线上";
    if (localValue7 && !localValue9) throw new Error("请在" + localValue11 + "单独配置 API 中选择有效的 API 预设");
    const localValue12 = localValue9 || (window.getApiConfig ? window.getApiConfig() : window.apiConfig || {}),
      localValue13 = {
        ...localValue12,
        provider: localValue12.provider || "openai-compatible",
        endpoint: String(localValue12.endpoint || "").trim(),
        apiKey: String(localValue12.apiKey || "").trim(),
        model: String(localValue12.model || "").trim(),
        temperature: localValue12.temperature ?? localValue12.temp ?? 0.7,
        frequencyPenalty: localValue12.frequencyPenalty ?? 0,
        maxTokens: localValue12.maxTokens ?? null,
        streamEnabled: localValue12.streamEnabled === true
      };
    if (!localValue13.endpoint || !localValue13.apiKey || (localValue9 || localValue6 === "offline") && !localValue13.model) throw new Error(localValue9 ? localValue11 + " API 预设“" + (localValue9.name || "未命名预设") + "”配置不完整，请检查接口地址、密钥和模型" : "请先配置 API 接口地址、密钥和模型");
    return localValue13;
  }
  function localValue14(localValue15, localValue16, localValue17, localValue18) {
    const localValue19 = {};
    localValue15.apiControlToken = localValue19;
    const localValue20 = localValue17 + "ApiEnabled",
      localValue21 = localValue17 + "ApiPresetId",
      localValue22 = localValue17 === "offline" ? "offline-chat" : "chat-online",
      localValue23 = localValue17 === "offline";
    localValue15.dataset.conversationApiControls = localValue17;
    const featureValue46 = localValue23 ? "<span class=\"offline-settings-worldbook-main\"><i class=\"fas fa-server\" aria-hidden=\"true\"></i><span><strong>单独配置 API</strong></span></span>" : "<span class=\"settings-icon conversation-api-icon\"><i class=\"fas fa-server\" aria-hidden=\"true\"></i></span><span class=\"settings-text\">单独配置 API</span>";
    localValue15.innerHTML = "<label class=\"conversation-api-toggle " + (localValue23 ? "offline-settings-streaming" : "settings-item") + "\" for=\"" + localValue22 + "-api-enabled\">" + featureValue46 + "<span class=\"toggle-switch\"><input type=\"checkbox\" id=\"" + localValue22 + "-api-enabled\" aria-label=\"单独配置" + (localValue23 ? "线下" : "线上") + " API\"><span class=\"slider\"></span></span></label><label class=\"conversation-api-select " + (localValue23 ? "offline-theme-preset-controls" : "settings-item") + "\" for=\"" + localValue22 + "-api-preset-select\">" + (localValue23 ? "" : "<span class=\"settings-icon conversation-api-icon\"><i class=\"fas fa-layer-group\" aria-hidden=\"true\"></i></span>") + "<span class=\"" + (localValue23 ? "conversation-api-select-label" : "settings-text") + "\">API 预设</span><select class=\"" + (localValue23 ? "offline-theme-preset-select" : "conversation-api-preset-select") + "\" id=\"" + localValue22 + "-api-preset-select\" aria-label=\"选择" + (localValue23 ? "线下" : "线上聊天及语音通话") + " API 预设\"></select>" + (localValue23 ? "" : "<i class=\"fas fa-chevron-right arrow\" aria-hidden=\"true\"></i>") + "</label><p class=\"conversation-api-notice\" role=\"status\" hidden></p>";
    const localValue24 = localValue15.querySelector("input"),
      localValue25 = localValue15.querySelector("select"),
      localValue26 = localValue25.parentElement,
      localValue27 = localValue15.querySelector("[role=\"status\"]"),
      localValue28 = () => window.imApp.getFriendById?.(localValue16.id) || localValue16;
    function localValue29() {
      if (localValue15.apiControlToken !== localValue19) return;
      const localValue30 = localValue28(),
        localValue31 = localValue1(localValue30, localValue17),
        localValue32 = String(localValue30[localValue21] || "");
      localValue24.checked = localValue31, localValue26.hidden = !localValue31, localValue25.replaceChildren();
      const localValue33 = document.createElement("option");
      localValue33.value = "", localValue33.textContent = "请选择 API 预设", localValue25.appendChild(localValue33);
      const localValue34 = window.getApiPresets?.() || [];
      for (const localValue35 of localValue34) {
        const localValue36 = document.createElement("option");
        localValue36.value = String(localValue35.id), localValue36.textContent = localValue35.name || localValue35.model || "未命名预设", localValue25.appendChild(localValue36);
      }
      if (localValue32 && !localValue34.some(localValue37 => String(localValue37.id) === localValue32)) {
        const localValue38 = document.createElement("option");
        localValue38.value = localValue32, localValue38.textContent = "预设已失效，请重新选择", localValue25.appendChild(localValue38);
      }
      localValue25.value = localValue32, localValue27.textContent = "";
      if (localValue31) try {
        localValue4(localValue30, localValue17);
      } catch (localValue39) {
        localValue27.textContent = localValue39.message;
      }
      localValue27.hidden = !localValue27.textContent;
    }
    async function localValue40(localValue41, localValue42) {
      localValue24.disabled = localValue25.disabled = true;
      try {
        if (localValue41 === localValue21 && localValue42) localValue4({
          ...localValue28(),
          [localValue20]: true,
          [localValue21]: localValue42
        }, localValue17);
        const localValue43 = await localValue18(localValue16, localValue44 => {
          localValue44[localValue41] = localValue42;
        });
        if (!localValue43) throw new Error("API 配置保存失败");
      } catch (localValue45) {
        window.showToast?.(localValue45.message);
      } finally {
        localValue24.disabled = localValue25.disabled = false, localValue29();
      }
    }
    localValue24.addEventListener("change", () => void localValue40(localValue20, localValue24.checked)), localValue25.addEventListener("change", () => void localValue40(localValue21, localValue25.value)), localValue25.addEventListener("u2:refresh-api-presets", localValue29), localValue15.refreshApiControls = localValue29, localValue29();
  }
  window.imApp.isConversationApiEnabled = localValue1, window.imApp.resolveConversationApiConfig = localValue4, window.imApp.mountConversationApiControls = localValue14, window.addEventListener("u2:api-presets-updated", () => {
    document.querySelectorAll("[data-conversation-api-controls]").forEach(localValue46 => localValue46.refreshApiControls?.());
  });
})();
