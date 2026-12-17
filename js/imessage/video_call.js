(function () {
  'use strict';

  window.imChat = window.imChat || {};
  const text_2 = "Describe only directly visible facts in the current frame, including prominent text, human actions, and scene changes. Write brief Simplified Chinese. Do not guess unseen phone content or write social-media commentary.",
    value_3 = value_52 => /^(zh|cn|chinese)(-|$)/i.test(String(value_52 || "zh")),
    options = {
      en: "English",
      ja: "Japanese",
      ko: "Korean",
      fr: "French",
      de: "German",
      ru: "Russian",
      es: "Spanish",
      pt: "Portuguese",
      it: "Italian",
      th: "Thai",
      vi: "Vietnamese"
    },
    items = [5, 10, 20, 30];
  let value_4 = null;
  const getActiveSingleCallContext_6 = window.imChat.getActiveSingleCallContext;
  window.imChat.getActiveSingleCallContext = function (value_53) {
    const friendId_2 = String(value_53 && typeof value_53 === "object" ? value_53.id : value_53 ?? "");
    if (value_4 && value_4.connected && String(value_4.friend.id) === friendId_2) return {
      active: true,
      connected: true,
      minimized: value_4.minimized,
      friendId: friendId_2,
      mode: "video",
      durationSeconds: value_4.seconds
    };
    return typeof getActiveSingleCallContext_6 === "function" ? getActiveSingleCallContext_6(value_53) : null;
  };
  function getVideoCallAsrConfig_2() {
    const value_54 = window.appStorage?.readDomain?.("settings", {})?.videoCallAsrConfig || {};
    return {
      endpoint: String(value_54.endpoint || "").trim(),
      apiKey: String(value_54.apiKey || "").trim(),
      model: String(value_54.model || "gpt-transcribe").trim()
    };
  }
  function handleAction_8() {
    const number = Number(window.appStorage?.readDomain?.("settings", {})?.videoCallObserveSeconds);
    return items.includes(number) ? number : 10;
  }
  async function handleAction_9(value_55) {
    const videoCallAsrConfig_2 = {
      endpoint: String(value_55.endpoint || "").trim(),
      apiKey: String(value_55.apiKey || "").trim(),
      model: String(value_55.model || "gpt-transcribe").trim()
    };
    if (videoCallAsrConfig_2.endpoint && !/^https:\/\//i.test(videoCallAsrConfig_2.endpoint) && !/^http:\/\/localhost(?::\d+)?\//i.test(videoCallAsrConfig_2.endpoint)) throw new Error("语音识别接口请使用 HTTPS");
    if (!window.appStorage?.commitDomain) throw new Error("设置存储尚未就绪");
    const videoCallObserveSeconds_2 = Number(value_55.observeSeconds);
    if (!items.includes(videoCallObserveSeconds_2)) throw new Error("请选择有效的观察间隔");
    const value_58 = await window.appStorage.commitDomain("settings", value_59 => ({
      ...value_59,
      videoCallAsrConfig: videoCallAsrConfig_2,
      videoCallObserveSeconds: videoCallObserveSeconds_2
    }), {
      critical: true,
      reason: "video-call-settings"
    });
    if (value_58 === false) throw new Error("语音识别设置保存失败");
    return videoCallAsrConfig_2;
  }
  window.imChat.getVideoCallAsrConfig = getVideoCallAsrConfig_2, window.imChat.isVideoCallActive = () => !!value_4 && !value_4.ended;
  function handleAction_10(value_60) {
    if (window.showToast) window.showToast(value_60);
  }
  function handleAction_11(value_61, value_62, value_63 = "") {
    return "<button type=\"button\" class=\"im-video-call-control " + value_63 + "\" data-action=\"" + value_61 + "\" aria-label=\"" + value_62 + "\" title=\"" + value_62 + "\"><span class=\"im-video-call-icon\"><i class=\"fas fa-" + (value_61 === "hangup" ? "phone-slash" : value_61 === "mute" ? "microphone" : value_61 === "camera" ? "video" : value_61 === "flip" ? "sync-alt" : value_61 === "reroll" ? "redo-alt" : "magic") + "\" aria-hidden=\"true\"></i></span><span>" + value_62 + "</span></button>";
  }
  function handleAction_12() {
    let imVideoCallViewElement = document.getElementById("im-video-call-view");
    if (imVideoCallViewElement) return imVideoCallViewElement;
    return imVideoCallViewElement = document.createElement("div"), imVideoCallViewElement.id = "im-video-call-view", imVideoCallViewElement.className = "im-video-call app-view", imVideoCallViewElement.innerHTML = "\n            <div class=\"im-video-call-stage\"><img class=\"im-video-call-avatar\" alt=\"\"><div class=\"im-video-call-avatar-fallback\" hidden><i class=\"fas fa-user\"></i></div><div class=\"im-video-call-name\"></div><div class=\"im-video-call-status\" role=\"status\">正在呼叫…</div></div>\n            <div class=\"im-video-call-captions\" aria-live=\"polite\"></div>\n            <div class=\"im-video-call-preview\"><video autoplay muted playsinline></video><div class=\"im-video-call-preview-label\">我的画面</div></div>\n            <div class=\"im-video-call-top\"><button type=\"button\" class=\"im-video-call-icon\" data-action=\"minimize\" aria-label=\"最小化\"><i class=\"fas fa-chevron-down\"></i></button><button type=\"button\" class=\"im-video-call-icon\" data-action=\"config\" aria-label=\"视频通话设置\"><i class=\"fas fa-cog\"></i></button></div>\n            <div class=\"im-video-call-bottom\"><div class=\"im-video-call-controls\">" + handleAction_11("mute", "静音") + handleAction_11("camera", "摄像头") + handleAction_11("flip", "翻转") + handleAction_11("reroll", "重回") + handleAction_11("hangup", "挂断", "hangup") + "</div><div class=\"im-video-call-input-row\"><input class=\"im-video-call-input\" type=\"text\" inputmode=\"text\" enterkeyhint=\"send\" autocomplete=\"off\" autocapitalize=\"sentences\" placeholder=\"输入消息…\"><button type=\"button\" class=\"im-video-call-send\" data-action=\"send\" aria-label=\"发送消息\" title=\"发送消息\"><i class=\"fas fa-arrow-up\" aria-hidden=\"true\"></i></button></div></div>\n            <div class=\"im-video-call-float\" data-action=\"restore\" role=\"button\" tabindex=\"0\"><i class=\"fas fa-video\"></i><div class=\"im-video-call-float-time\">00:00</div></div>\n            <div class=\"im-video-call-config\"><form class=\"im-video-call-config-card\"><h2>视频通话设置</h2><label>观察间隔<select name=\"observeSeconds\"><option value=\"5\">每 5 秒</option><option value=\"10\">每 10 秒</option><option value=\"20\">每 20 秒</option><option value=\"30\">每 30 秒</option></select></label><p class=\"im-video-call-config-hint\">仅在 Char 空闲时观察。间隔越短，识图接口调用越多。</p><h3>语音识别</h3><p class=\"im-video-call-config-hint\">使用兼容 /audio/transcriptions 的服务；不配置也能使用文字和画面通话。</p><label>接口地址<input name=\"endpoint\" type=\"url\" placeholder=\"https://api.example.com/v1/audio/transcriptions\"></label><label>API Key（如接口需要）<input name=\"apiKey\" type=\"password\" autocomplete=\"off\"></label><label>模型<input name=\"model\" type=\"text\" value=\"gpt-transcribe\" required></label><div class=\"im-video-call-config-actions\"><button type=\"button\" data-action=\"close-config\">取消</button><button type=\"submit\" class=\"primary\">保存</button></div></form></div>", (document.getElementById("app") || document.body).appendChild(imVideoCallViewElement), imVideoCallViewElement;
  }
  function handleAction_13(value_64, textContent_2) {
    if (!handleAction_15(value_64)) return;
    value_64.view.querySelector(".im-video-call-status").textContent = textContent_2;
  }
  function handleAction_14(value_66, value_67) {
    if (!handleAction_15(value_66)) return;
    value_66.statusUntil = Date.now() + 7000, handleAction_13(value_66, value_67);
  }
  function handleAction_15(value_68) {
    return !!value_68 && value_4 === value_68 && !value_68.ended;
  }
  function handleAction_16(value_69) {
    return String(Math.floor(value_69 / 60)).padStart(2, "0") + ":" + String(value_69 % 60).padStart(2, "0");
  }
  function handleAction_17(value_70) {
    try {
      value_70?.getTracks().forEach(value_71 => value_71.stop());
    } catch (value_72) {}
  }
  async function handleAction_18(value_73, callValue370, value_75, value_76, value_77, callValue371 = fetch) {
    const value_78 = new AbortController();
    let enabled_79 = false;
    const handleSignalAbort = () => value_78.abort();
    if (value_73.controller.signal.aborted) handleSignalAbort();else value_73.controller.signal.addEventListener("abort", handleSignalAbort, {
      once: true
    });
    const setTimeout_81 = setTimeout(() => {
      enabled_79 = true, window.u2ApiConsole?.markTimeout(value_78.signal), handleSignalAbort();
    }, value_76);
    try {
      return await callValue371(callValue370, {
        ...value_75,
        signal: value_78.signal
      });
    } catch (value_82) {
      if (enabled_79) throw new Error(value_77 + "超时，请稍后重试");
      throw value_82;
    } finally {
      clearTimeout(setTimeout_81), value_73.controller.signal.removeEventListener("abort", handleSignalAbort);
    }
  }
  async function handleAction_19(value_83, value_84, value_85) {
    let value_86;
    try {
      return await Promise.race([value_83, new Promise((value_87, value_88) => {
        value_86 = setTimeout(() => value_88(new Error(value_85 + "超时，请稍后重试")), value_84);
      })]);
    } finally {
      clearTimeout(value_86);
    }
  }
  function handleAction_20(value_89, value_90) {
    if (!handleAction_15(value_89)) return null;
    const options_91 = {
      text: String(value_90.text || "").trim(),
      translationText: String(value_90.translationText || "").trim(),
      actionText: String(value_90.actionText || "").trim(),
      thoughtText: String(value_90.thoughtText || "").trim(),
      visualSummary: String(value_90.visualSummary || "").trim(),
      isSelf: !!value_90.isSelf,
      timestamp: Date.now(),
      callTurnId: "video-" + Date.now() + "-" + ++value_89.sequence
    };
    value_89.messages.push(options_91);
    if (!options_91.isSelf && options_91.text) featureValue317(value_89, options_91, value_90.segments);
    return options_91;
  }
  function featureValue317(featureValue318, featureValue319, featureValue320) {
    const featureValue321 = document.createElement("div");
    featureValue321.className = "im-video-call-line", featureValue321.dataset.callTurnId = featureValue319.callTurnId;
    for (const featureValue322 of featureValue320 || [{
      text: featureValue319.text,
      translation: featureValue319.translationText
    }]) {
      const element = document.createElement("div");
      element.className = "im-video-call-segment";
      const element_92 = document.createElement("div");
      element_92.className = "im-video-call-original", element_92.textContent = featureValue322.text, element.appendChild(element_92);
      if (featureValue322.translation) {
        const element_93 = document.createElement("div");
        element_93.className = "im-video-call-translation";
        const element_94 = document.createElement("span");
        element_94.className = "im-video-call-translation-label", element_94.textContent = "译", element_93.append(element_94, document.createTextNode(featureValue322.translation)), element.appendChild(element_93);
      }
      featureValue321.appendChild(element);
    }
    const featureValue323 = document.createElement("button");
    featureValue323.type = "button", featureValue323.className = "im-video-call-read", featureValue323.textContent = "朗读", featureValue323.addEventListener("click", () => {
      void handleAction_37(featureValue318, featureValue319, featureValue323);
    }), featureValue321.appendChild(featureValue323), featureValue318.view.querySelector(".im-video-call-captions").appendChild(featureValue321), handleAction_22(featureValue318);
  }
  function handleAction_22(value_105) {
    if (!value_105.followCaptions) return;
    requestAnimationFrame(() => {
      if (!handleAction_15(value_105) || !value_105.followCaptions) return;
      const imVideoCallCaptionsElement_106 = value_105.view.querySelector(".im-video-call-captions");
      if (imVideoCallCaptionsElement_106.scrollTo) imVideoCallCaptionsElement_106.scrollTo({
        top: imVideoCallCaptionsElement_106.scrollHeight,
        behavior: "smooth"
      });else imVideoCallCaptionsElement_106.scrollTop = imVideoCallCaptionsElement_106.scrollHeight;
    });
  }
  function handleAction_23(value_107, value_108) {
    if (!value_108) return;
    if (value_107.speech?.message === value_108) value_107.speech.controller.abort();
    value_107.messages = value_107.messages.filter(callValue372 => callValue372 !== value_108), value_107.view.querySelectorAll("[data-call-turn-id=\"" + value_108.callTurnId + "\"]").forEach(callValue373 => callValue373.remove());
  }
  function handleAction_24(value_111) {
    const imVideoCallCaptionsElement_112 = value_111.view.querySelector(".im-video-call-captions"),
      value_113 = () => {
        value_111.lastCaptionInteraction = Date.now();
      },
      handleScroll = () => {
        if (Date.now() - value_111.lastCaptionInteraction > 1500) return;
        value_111.followCaptions = imVideoCallCaptionsElement_112.scrollHeight - imVideoCallCaptionsElement_112.scrollTop - imVideoCallCaptionsElement_112.clientHeight <= 48;
      };
    return imVideoCallCaptionsElement_112.addEventListener("pointerdown", value_113, {
      passive: true
    }), imVideoCallCaptionsElement_112.addEventListener("touchstart", value_113, {
      passive: true
    }), imVideoCallCaptionsElement_112.addEventListener("wheel", value_113, {
      passive: true
    }), imVideoCallCaptionsElement_112.addEventListener("scroll", handleScroll, {
      passive: true
    }), () => {
      imVideoCallCaptionsElement_112.removeEventListener("pointerdown", value_113), imVideoCallCaptionsElement_112.removeEventListener("touchstart", value_113), imVideoCallCaptionsElement_112.removeEventListener("wheel", value_113), imVideoCallCaptionsElement_112.removeEventListener("scroll", handleScroll);
    };
  }
  function handleAction_25(value_115, value_116, textContent_3) {
    const imVideoCallPreviewVideoElement = value_115.view.querySelector(".im-video-call-preview video");
    imVideoCallPreviewVideoElement.srcObject = value_116 || null, imVideoCallPreviewVideoElement.hidden = !value_116, imVideoCallPreviewVideoElement.classList.toggle("front", value_115.facing === "user"), value_115.view.querySelector(".im-video-call-preview-label").textContent = textContent_3;
    if (value_116) imVideoCallPreviewVideoElement.play()["catch"](() => {});
  }
  async function handleAction_26(value_118, ideal_2 = "user") {
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("此环境不支持摄像头");
    const cameraStream_120 = value_118.cameraStream,
      facing_121 = value_118.facing,
      value_122 = !!cameraStream_120 && ideal_2 !== facing_121;
    if (value_122) cameraStream_120.getVideoTracks().forEach(value_124 => value_124.stop());
    let value_123;
    try {
      try {
        value_123 = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: {
              ideal: ideal_2
            },
            width: {
              ideal: 1280
            },
            height: {
              ideal: 720
            }
          },
          audio: true
        });
      } catch (value_125) {
        if (value_125.name === "NotAllowedError") throw new Error("请允许摄像头和麦克风权限");
        value_123 = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: {
              ideal: ideal_2
            }
          },
          audio: false
        }), handleAction_10("麦克风不可用，可继续文字与画面通话");
      }
    } catch (value_126) {
      if (value_122 && handleAction_15(value_118)) try {
        await handleAction_26(value_118, facing_121);
      } catch (value_127) {}
      throw value_126;
    }
    if (!handleAction_15(value_118)) {
      handleAction_17(value_123);
      return;
    }
    handleAction_27(value_118), handleAction_17(cameraStream_120), value_118.cameraStream = value_123, value_123.getAudioTracks().forEach(value_128 => {
      value_128.enabled = !value_118.muted;
    }), value_118.facing = ideal_2, handleAction_25(value_118, value_123, "我的摄像头"), handleAction_28(value_118), handleAction_31(value_118), handleAction_44(value_118);
  }
  function handleAction_27(value_129) {
    clearInterval(value_129.audioTimer), value_129.audioTimer = null;
    if (value_129.recorder) {
      value_129.recorder.onstop = null;
      if (value_129.recorder.state !== "inactive") try {
        value_129.recorder.stop();
      } catch (value_130) {}
    }
    value_129.recorder = null, value_129.audioContext?.close()["catch"](() => {}), value_129.audioContext = null;
  }
  function handleAction_28(value_131) {
    handleAction_27(value_131);
    if (value_131.muted || !window.MediaRecorder || !window.AudioContext && !window.webkitAudioContext) return;
    const filter_132 = value_131.cameraStream?.getAudioTracks().filter(featureValue324 => featureValue324.readyState === "live") || [];
    if (!filter_132.length) return;
    const value_133 = window.AudioContext || window.webkitAudioContext,
      audioContext_2 = new value_133(),
      mediaStreamDestination = audioContext_2.createMediaStreamDestination(),
      analyser = audioContext_2.createAnalyser();
    analyser.fftSize = 1024, filter_132.forEach(callValue374 => audioContext_2.createMediaStreamSource(new MediaStream([callValue374])).connect(analyser)), analyser.connect(mediaStreamDestination), audioContext_2.resume()["catch"](() => {});
    const value_135 = new Uint8Array(analyser.fftSize);
    value_131.audioContext = audioContext_2;
    let count = 0,
      count_136 = 0,
      recorder_2 = null;
    const value_138 = () => {
      try {
        const mimeType_2 = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm"].find(value_142 => MediaRecorder.isTypeSupported(value_142));
        recorder_2 = new MediaRecorder(mediaStreamDestination.stream, mimeType_2 ? {
          mimeType: mimeType_2
        } : undefined);
        const items_141 = [];
        recorder_2.ondataavailable = value_143 => {
          if (value_143.data?.size) items_141.push(value_143.data);
        }, recorder_2.onstop = () => {
          if (!handleAction_15(value_131) || !items_141.length || value_131.speaking) return;
          handleAction_29(value_131, new Blob(items_141, {
            type: recorder_2.mimeType || "audio/webm"
          }));
        }, recorder_2.start(), value_131.recorder = recorder_2, count_136 = Date.now();
      } catch (value_144) {
        handleAction_10("录音不可用，请改用文字输入");
      }
    };
    value_131.audioTimer = setInterval(() => {
      if (!handleAction_15(value_131) || value_131.speaking || value_131.muted) return;
      analyser.getByteTimeDomainData(value_135);
      let count_145 = 0;
      for (let count_147 = 0; count_147 < value_135.length; count_147++) {
        const value_148 = (value_135[count_147] - 128) / 128;
        count_145 += value_148 * value_148;
      }
      const value_146 = Math.sqrt(count_145 / value_135.length) > 0.023;
      if (value_146) count = Date.now();
      if (value_146 && (!recorder_2 || recorder_2.state === "inactive")) value_138();
      if (recorder_2?.state === "recording" && (Date.now() - count > 850 || Date.now() - count_136 > 12000)) recorder_2.stop();
    }, 140);
  }
  async function handleAction_29(value_149, value_150) {
    const handleAction_7_151 = getVideoCallAsrConfig_2();
    if (!handleAction_7_151.endpoint) {
      handleAction_13(value_149, "请在齿轮中配置语音识别");
      return;
    }
    try {
      const body_2 = new FormData(),
        value_153 = /mp4/.test(value_150.type) ? "m4a" : "webm";
      body_2.append("file", new File([value_150], "turn." + value_153, {
        type: value_150.type
      })), body_2.append("model", handleAction_7_151.model);
      const value_154 = await handleAction_18(value_149, handleAction_7_151.endpoint, {
        method: "POST",
        headers: handleAction_7_151.apiKey ? {
          Authorization: "Bearer " + handleAction_7_151.apiKey
        } : {},
        body: body_2,
        u2ApiTrace: {
          service: "asr",
          source: "iMessage › 视频通话",
          purpose: "语音转文字",
          provider: "openai-compatible",
          model: handleAction_7_151.model
        }
      }, 30000, "语音识别");
      if (!value_154.ok) throw new Error("语音识别失败 (" + value_154.status + ")");
      const value_155 = await value_154.json(),
        trim_156 = String(value_155.text || "").trim();
      if (!handleAction_15(value_149) || !trim_156) return;
      handleAction_20(value_149, {
        isSelf: true,
        text: trim_156
      }), await handleAction_35(value_149, {
        transcript: trim_156
      });
    } catch (value_157) {
      if (handleAction_15(value_149) && value_157.name !== "AbortError") handleAction_14(value_149, value_157.message || "语音识别失败");
    }
  }
  function handleAction_30(value_158) {
    const imVideoCallPreviewVideoElement_159 = value_158.view.querySelector(".im-video-call-preview video");
    if (!imVideoCallPreviewVideoElement_159.videoWidth || !imVideoCallPreviewVideoElement_159.videoHeight || imVideoCallPreviewVideoElement_159.hidden) return "";
    const element_160 = document.createElement("canvas"),
      min_161 = Math.min(1, 720 / Math.max(imVideoCallPreviewVideoElement_159.videoWidth, imVideoCallPreviewVideoElement_159.videoHeight));
    return element_160.width = Math.max(1, Math.round(imVideoCallPreviewVideoElement_159.videoWidth * min_161)), element_160.height = Math.max(1, Math.round(imVideoCallPreviewVideoElement_159.videoHeight * min_161)), element_160.getContext("2d").drawImage(imVideoCallPreviewVideoElement_159, 0, 0, element_160.width, element_160.height), element_160.toDataURL("image/jpeg", 0.67);
  }
  function handleAction_31(value_162) {
    clearInterval(value_162.visualTimer);
    let value_163 = null;
    value_162.visualTimer = setInterval(() => {
      if (!handleAction_15(value_162) || !value_162.connected || value_162.busy || value_162.speaking) return;
      const imVideoCallPreviewVideoElement_164 = value_162.view.querySelector(".im-video-call-preview video");
      if (imVideoCallPreviewVideoElement_164.hidden || imVideoCallPreviewVideoElement_164.readyState < 2) return;
      const element_165 = document.createElement("canvas");
      element_165.width = 40, element_165.height = 24;
      const context = element_165.getContext("2d", {
        willReadFrequently: true
      });
      context.drawImage(imVideoCallPreviewVideoElement_164, 0, 0, 40, 24);
      const data_166 = context.getImageData(0, 0, 40, 24).data;
      let count_167 = 0;
      if (value_163) for (let count_172 = 0; count_172 < data_166.length; count_172 += 16) {
        count_167 += Math.abs(data_166[count_172] - value_163[count_172]), count_167 += Math.abs(data_166[count_172 + 1] - value_163[count_172 + 1]), count_167 += Math.abs(data_166[count_172 + 2] - value_163[count_172 + 2]);
      }
      value_163 = new Uint8Array(data_166);
      const lastVisualTurn_2 = Date.now(),
        value_169 = count_167 / (data_166.length / 16 * 3),
        value_170 = value_162.observeSeconds * 1000,
        value_171 = !value_162.initialVisualTurn || value_169 > 9 && lastVisualTurn_2 - value_162.lastVisualTurn >= Math.min(8000, value_170) || lastVisualTurn_2 - value_162.lastVisualTurn >= value_170;
      value_171 && (value_162.initialVisualTurn = true, value_162.lastVisualTurn = lastVisualTurn_2, handleAction_35(value_162, {
        transcript: ""
      }));
    }, 2500);
  }
  async function handleAction_32(value_173, url_2) {
    if (!url_2) return "";
    if (window.u2ImageUnderstanding?.isConfigured?.()) return String((await handleAction_19(window.u2ImageUnderstanding.analyze(url_2, {
      prompt: text_2,
      raw: true,
      signal: value_173.controller.signal,
      traceSource: "iMessage › 视频通话"
    }), 45000, "画面识别")) || "").trim().slice(0, 450);
    const value_175 = window.getApiConfig?.() || window.apiConfig || {};
    if (!value_175.endpoint || !value_175.apiKey || !value_175.model) throw new Error("请先配置识图模型");
    const callValue375 = await callValue376(value_173, value_175, [{
        role: "user",
        content: [{
          type: "text",
          text: text_2
        }, {
          type: "image_url",
          image_url: {
            url: url_2
          }
        }]
      }], "vision", "识别画面", "画面识别"),
      callValue377 = callValue378(callValue375).slice(0, 450);
    if (!callValue377) throw new Error("识图接口没有返回画面描述");
    return callValue377;
  }
  async function callValue376(callValue379, callValue380, callValue381, callValue382, callValue383, callValue384) {
    const callValue385 = window.u2Api,
      callValue386 = typeof callValue385.fetchChatCompletion === "function",
      callValue387 = callValue386 ? callValue385.normalizeApiEndpoint(callValue380.endpoint, callValue380.provider) : callValue385.resolveChatCompletionsEndpoint(callValue380.endpoint),
      callValue388 = {
        model: callValue380.model,
        messages: callValue381,
        stream: false
      };
    if (callValue382 === "text") callValue388.temperature = Number(callValue380.temperature ?? 0.7);
    const callValue389 = await handleAction_18(callValue379, callValue387, {
      method: "POST",
      apiConfig: callValue380,
      headers: callValue385.buildApiHeaders?.(callValue380) || {
        "Content-Type": "application/json",
        Authorization: "Bearer " + callValue380.apiKey
      },
      body: callValue386 ? callValue388 : JSON.stringify(callValue388),
      u2ApiTrace: {
        service: callValue382,
        source: "iMessage › 视频通话",
        purpose: callValue383
      }
    }, 45000, callValue384, callValue386 ? callValue385.fetchChatCompletion : fetch);
    if (!callValue389.ok) throw new Error(callValue384 + "请求失败 (" + callValue389.status + ")");
    try {
      return await callValue389.json();
    } catch (callValue390) {
      if (callValue390.name === "AbortError") throw callValue390;
      throw new Error(callValue384 + "接口响应无法解析");
    }
  }
  function callValue378(callValue391) {
    const callValue392 = callValue391?.choices?.[0],
      callValue393 = callValue392?.message?.content,
      callValue394 = Array.isArray(callValue393) ? callValue393.map(callValue395 => {
        if (typeof callValue395 === "string") return callValue395;
        return callValue395?.thought !== true && (!callValue395?.type || /^(text|output_text)$/i.test(callValue395.type)) && typeof callValue395?.text === "string" ? callValue395.text : "";
      }).join("") : callValue393;
    return [callValue394, callValue392?.text, callValue391?.output_text].find(callValue396 => typeof callValue396 === "string" && callValue396.trim())?.trim() || "";
  }
  function handleAction_33(value_177) {
    const callValue397 = String(value_177?.choices?.[0]?.finish_reason || "").toLowerCase(),
      callValue398 = callValue378(value_177).replace(/<(think|analysis)\b[^>]*>[\s\S]*?<\/\1>/gi, "").trim();
    if (/^(length|max_tokens|max_tokens_reached)$/.test(callValue397)) throw new Error("通话回复被截断");
    if (!callValue398) throw new Error("通话回复接口没有返回正文");
    let callValue399 = -1,
      callValue400 = 0,
      callValue401 = false,
      callValue402 = false;
    for (let callValue403 = 0; callValue403 < callValue398.length; callValue403++) {
      const callValue404 = callValue398[callValue403];
      if (!callValue400) {
        callValue404 === "{" && (callValue399 = callValue403, callValue400 = 1);
        continue;
      }
      if (callValue401) {
        if (callValue402) callValue402 = false;else {
          if (callValue404 === "\\") callValue402 = true;else {
            if (callValue404 === "\"") callValue401 = false;
          }
        }
        continue;
      }
      if (callValue404 === "\"") callValue401 = true;else {
        if (callValue404 === "{") callValue400++;else {
          if (callValue404 === "}" && --callValue400 === 0) try {
            const callValue405 = JSON.parse(callValue398.slice(callValue399, callValue403 + 1));
            if (typeof callValue405.shouldSpeak === "boolean" || Array.isArray(callValue405.segments) || typeof callValue405.text === "string") return callValue405;
          } catch (callValue406) {}
        }
      }
    }
    throw new Error("通话回复格式错误，无法解析 JSON");
  }
  function handleAction_34(value_179, value_180) {
    const value_3_181 = value_3(value_180);
    let value_182 = Array.isArray(value_179.segments) ? value_179.segments.map(value_183 => ({
      text: String(value_183?.text || "").trim(),
      translation: value_3_181 ? "" : String(value_183?.translation || "").trim()
    })).filter(value_184 => value_184.text).slice(0, 4) : [];
    return !value_182.length && String(value_179.text || "").trim() && (value_182 = [{
      text: String(value_179.text).trim(),
      translation: value_3_181 ? "" : String(value_179.translation || "").trim()
    }]), value_182;
  }
  async function handleAction_35(value_186, value_187, value_188 = false) {
    if (!handleAction_15(value_186) || !value_186.connected) return;
    if (value_186.busy) {
      if (!value_188 && String(value_187.transcript || "").trim()) {
        value_186.pendingTurns.push({
          transcript: String(value_187.transcript).trim()
        });
        if (value_186.pendingTurns.length > 4) value_186.pendingTurns.shift();
      }
      return;
    }
    value_186.busy = true;
    let frame_2 = value_188 ? value_187.frame : "";
    const transcript_2 = String(value_187.transcript || "").trim();
    let visualSummary_2 = value_188 ? value_187.visualSummary : "";
    try {
      handleAction_13(value_186, "Char 正在观察…");
      if (!value_188 && value_186.cameraOn) try {
        frame_2 = handleAction_30(value_186), visualSummary_2 = await handleAction_32(value_186, frame_2);
      } catch (value_207) {
        if (!handleAction_15(value_186) || value_207.name === "AbortError") return;
        handleAction_14(value_186, "画面识别失败：" + (value_207.message || "识图不可用"));
      }
      if (!handleAction_15(value_186) || !transcript_2 && !visualSummary_2) return;
      const callValue407 = !!visualSummary_2 && !value_186.hasObservedVisual;
      if (visualSummary_2) value_186.hasObservedVisual = true;
      const callValue408 = !!transcript_2 || value_188 || callValue407;
      handleAction_13(value_186, "Char 正在回复…");
      const value_192 = window.getApiConfig?.() || window.apiConfig || {};
      if (!value_192.endpoint || !value_192.apiKey || !value_192.model) throw new Error("请先配置聊天 API");
      const value_193 = window.userState?.name || "User",
        string_194 = String(value_186.friend.language || "zh"),
        value_195 = options[string_194.toLowerCase()] || string_194,
        callValue409 = value_186.messages.slice(-18).map(callValue410 => (callValue410.isSelf ? value_193 : value_186.friend.nickname) + ": " + callValue410.text + (callValue410.visualSummary ? " [visible: " + callValue410.visualSummary + "]" : "")).join("\n"),
        callValue411 = window.imApp?.getRecentContextMessages?.(value_186.friend)?.slice(-12).map(callValue412 => (callValue412.role === "user" ? value_193 : value_186.friend.nickname) + ": " + (callValue412.text || callValue412.content || "")).join("\n") || "",
        callValue413 = "You are " + (value_186.friend.realName || value_186.friend.nickname || "Char") + " in a private video call with " + value_193 + ". Persona: " + (value_186.friend.persona || "natural conversation") + ". Relationship with User: " + (value_186.friend.relationship || "not specified") + ".\nRecent chat: " + callValue411 + "\nThis call: " + callValue409 + "\nUse only explicitly supplied live camera observations and the User's input. Do not claim to see anything beyond these observations. " + (callValue408 ? "Give a brief spoken response this turn and set shouldSpeak=true. Include at least one nonempty text segment." : "If this passive visual observation does not warrant speech, set shouldSpeak=false and segments=[]. Avoid continuous narration.") + " If you speak, respond like a real call, usually with two to four short conversational sentences. Put each sentence in a separate segments entry; do not write a long description or repeat the frame. Write every text in Char's default language, " + value_195 + ". " + (value_3(string_194) ? "Every translation must be empty." : "Every translation must be an accurate, natural Simplified Chinese rendering of its text.") + " action and thought are brief Simplified Chinese and may be empty. Output JSON only: {\"shouldSpeak\":true,\"action\":\"\",\"thought\":\"\",\"segments\":[{\"text\":\"\",\"translation\":\"\"},{\"text\":\"\",\"translation\":\"\"}]}.",
        callValue414 = "User said this turn: " + (transcript_2 || "nothing") + "\nVisible frame this turn: " + (visualSummary_2 || "unavailable or recognition failed") + (value_188 ? "\nRetry the last turn using the same evidence, without repeating the previous line." : ""),
        callValue415 = await callValue376(value_186, value_192, [{
          role: "system",
          content: callValue413
        }, {
          role: "user",
          content: callValue414
        }], "text", value_188 ? "重新生成通话回复" : "生成通话回复", "通话回复");
      if (!handleAction_15(value_186)) return;
      const handleAction_33_202 = handleAction_33(callValue415);
      if (handleAction_33_202.shouldSpeak === false && !callValue408) {
        handleAction_14(value_186, "已识别画面，Char 正在聆听");
        return;
      }
      const handleAction_34_203 = handleAction_34(handleAction_33_202, string_194);
      if (!handleAction_34_203.length) throw new Error("通话回复没有可显示的内容");
      const text_3 = handleAction_34_203.map(value_210 => value_210.text).join(/^(zh|ja|ko)/i.test(string_194) ? "" : " "),
        translationText_2 = value_3(string_194) ? "" : handleAction_34_203.map(value_211 => value_211.translation).join("");
      if (value_188) handleAction_23(value_186, value_186.lastAiTurn?.message);
      const message_2 = handleAction_20(value_186, {
        text: text_3,
        translationText: translationText_2,
        actionText: handleAction_33_202.action,
        thoughtText: handleAction_33_202.thought,
          visualSummary: visualSummary_2,
        isSelf: false,
        segments: handleAction_34_203
      });
      value_186.lastAiTurn = {
        message: message_2,
        evidence: {
          transcript: transcript_2,
          visualSummary: visualSummary_2,
          frame: frame_2
        }
      };
    } catch (value_212) {
      if (handleAction_15(value_186) && value_212.name !== "AbortError") {
        const callValue416 = value_212.message || "通话回复失败";
        handleAction_14(value_186, visualSummary_2 ? "已识别画面，" + callValue416 : callValue416);
      }
    } finally {
      value_186.busy = false;
      if (handleAction_15(value_186)) {
        if (Date.now() >= (value_186.statusUntil || 0)) handleAction_13(value_186, handleAction_16(value_186.seconds));
        const shift_213 = value_186.pendingTurns.shift();
        if (shift_213) Promise.resolve().then(() => handleAction_35(value_186, shift_213));
      }
    }
  }
  async function handleAction_37(value_232, items_233, value_234) {
    if (!handleAction_15(value_232) || !value_232.connected || value_232.speech || !value_232.messages.includes(items_233)) return;
    const featureValue325 = new AbortController(),
      {
        signal: featureValue326
      } = featureValue325;
    value_232.speech = {
      message: items_233,
      controller: featureValue325
    }, value_234.disabled = true, value_234.textContent = "朗读中…";
    let featureValue327;
    function featureValue328(featureValue329) {
      featureValue327 = featureValue329, value_232.speaking = true, value_232.view.classList.add("speaking");
      if (value_232.recorder?.state === "recording") {
      value_232.recorder.onstop = null;
        try {
        value_232.recorder.stop();
      } catch (featureValue330) {}
      }
    }
    const featureValue331 = new Promise(featureValue332 => {
        featureValue326.addEventListener("abort", () => {
          featureValue327?.(), featureValue332();
        }, {
          once: true
        });
      }),
      featureValue333 = setTimeout(() => {
        featureValue325.abort();
        if (!value_232.busy) handleAction_14(value_232, "朗读超时，已恢复聆听");
      }, Math.min(90000, Math.max(35000, items_233.text.length * 450))),
      featureValue334 = async () => {
        const featureValue335 = window.u2Tts;
        if (featureValue335?.prepareSpeech && featureValue335?.playAudioUrl) try {
          const featureValue336 = await featureValue335.prepareSpeech(items_233.text, value_232.friend, {
            ignoreFriendToggle: true,
              traceSource: "iMessage › 视频通话"
          });
          if (featureValue326.aborted) return;
          featureValue328(() => featureValue335.stopPlayback?.());
          const featureValue337 = await featureValue335.playAudioUrl(featureValue336, true);
          if (!featureValue337?.error) return;
        } catch (value_252) {
          if (featureValue326.aborted) return;
        }
        if (featureValue326.aborted) return;
        const featureValue338 = window.speechSynthesis;
        if (!featureValue338) throw new Error("语音播放不可用");
        const featureValue339 = new SpeechSynthesisUtterance(items_233.text);
        featureValue339.lang = value_232.friend.language || "zh-CN", featureValue328(() => featureValue338.cancel()), await new Promise((featureValue340, featureValue341) => {
          featureValue339.onend = featureValue340, featureValue339.onerror = () => featureValue341(new Error("语音播放不可用")), featureValue338.speak(featureValue339);
        });
      };
    try {
      await Promise.race([featureValue334(), featureValue331]);
    } catch (featureValue342) {
      if (!featureValue326.aborted && !value_232.busy) handleAction_14(value_232, featureValue342.message || "语音播放不可用");
    } finally {
      clearTimeout(featureValue333), value_232.speech = null, value_232.speaking = false, value_234.disabled = false, value_234.textContent = "朗读";
      if (handleAction_15(value_232)) value_232.view.classList.remove("speaking");
    }
  }
  function handleAction_44(value_293) {
    const view_294 = value_293.view;
    view_294.querySelector("[data-action=\"mute\"]").classList.toggle("active", value_293.muted), view_294.querySelector("[data-action=\"camera\"]").classList.toggle("active", !value_293.cameraOn), view_294.querySelector("[data-action=\"flip\"]").disabled = !value_293.cameraOn;
  }
  async function handleAction_45(value_295) {
    const options_296 = {
      id: "video-" + Date.now(),
      type: "voice_call_record",
      isVideo: true,
      role: value_295.incoming ? "assistant" : "user",
      content: "[视频通话记录]",
      senderId: value_295.incoming ? value_295.friend.id : window.imData?.currentUser?.id || "me",
      timestamp: Date.now(),
      duration: value_295.connected ? value_295.seconds : 0,
      callMessages: value_295.messages.map(({
        text: text_4,
        translationText: translationText_3,
        actionText: actionText_2,
        thoughtText: thoughtText_2,
        visualSummary: visualSummary_3,
        isSelf: isSelf_2,
        timestamp: timestamp_2,
        callTurnId: callTurnId_2
      }) => ({
        text: text_4,
        translationText: translationText_3,
        actionText: actionText_2,
        thoughtText: thoughtText_2,
        visualSummary: visualSummary_3,
        isSelf: isSelf_2,
        timestamp: timestamp_2,
        callTurnId: callTurnId_2
      })),
      isSelf: !value_295.incoming,
      statusText: value_295.connected ? "通话记录" : value_295.incoming ? "已拒绝" : "已取消"
    };
    if (!window.imApp?.appendFriendMessage) return;
    await window.imApp.appendFriendMessage(value_295.friend.id, options_296);
    const elementById = document.getElementById("chat-interface-" + value_295.friend.id),
      insChatMessagesElement = elementById?.querySelector(".ins-chat-messages");
    if (insChatMessagesElement && window.imChat.appendMessageToContainer) window.imChat.appendMessageToContainer(value_295.friend, insChatMessagesElement, options_296);
  }
  async function handleAction_46(value_305) {
    if (!handleAction_15(value_305)) return;
    value_305.ended = true, value_305.speech?.controller.abort(), clearInterval(value_305.clockTimer), clearInterval(value_305.visualTimer), clearTimeout(value_305.dialTimer), value_305.controller.abort(), handleAction_27(value_305), handleAction_17(value_305.cameraStream), value_305.view.querySelector(".im-video-call-preview video").srcObject = null, value_305.inputCleanup?.(), value_305.captionCleanup?.(), value_305.view.classList.remove("active", "minimized", "speaking"), value_305.view.style.display = "none";
    if (window.closeView) window.closeView(value_305.view);
    value_4 = null;
    try {
      await handleAction_45(value_305);
    } catch (value_307) {
      handleAction_10("视频通话记录保存失败"), console.error(value_307);
    }
  }
  async function handleAction_47(value_308) {
    if (!handleAction_15(value_308) || value_308.connected) return;
    try {
      await handleAction_26(value_308);
        if (!handleAction_15(value_308)) return;
      value_308.connected = true, value_308.view.querySelector(".im-video-call-input-row").hidden = false, value_308.clockTimer = setInterval(() => {
        if (!handleAction_15(value_308)) return;
        value_308.seconds++;
        const textContent_4 = handleAction_16(value_308.seconds);
        if (!value_308.busy && Date.now() >= (value_308.statusUntil || 0)) handleAction_13(value_308, textContent_4);
        value_308.view.querySelector(".im-video-call-float-time").textContent = textContent_4;
      }, 1000), handleAction_13(value_308, "00:00");
    } catch (value_310) {
      handleAction_13(value_308, value_310.message || "无法开启摄像头"), handleAction_10(value_310.message || "无法开启摄像头");
    }
  }
  function handleAction_48(value_311) {
    const imVideoCallConfigElement = value_311.view.querySelector(".im-video-call-config"),
      formElement = imVideoCallConfigElement.querySelector("form"),
      handleAction_7_312 = getVideoCallAsrConfig_2();
    formElement.elements.endpoint.value = handleAction_7_312.endpoint, formElement.elements.apiKey.value = handleAction_7_312.apiKey, formElement.elements.model.value = handleAction_7_312.model, formElement.elements.observeSeconds.value = String(value_311.observeSeconds), imVideoCallConfigElement.classList.add("open");
  }
    function bindIPadCallKeyboard(session, input) {
        const view = session.view;
        const viewport = window.visualViewport;
        let frame = 0;
        let keyboardOpen = false;
        let disposed = false;
        let timers = [];
        const update = () => {
            frame = 0;
            if (disposed || !handleAction_15(session)) return;
            if (viewport && Math.abs(viewport.scale - 1) > 0.02) return;
            const fullHeight = view.clientHeight || window.innerHeight;
            const visibleHeight = viewport?.height || window.innerHeight;
            if (fullHeight <= 0 || visibleHeight <= 0) return;
            const focused = document.activeElement === input;
            const next = (focused || keyboardOpen) &&
                fullHeight - visibleHeight > (keyboardOpen ? 72 : 100);
            if (next === keyboardOpen) return;
            keyboardOpen = next;
            // Reuse the call's compact UI only. Safari continues to own the
            // page pan; neither this view nor the app frame is repositioned.
            view.classList.toggle('im-video-call-keyboard-open', keyboardOpen);
            if (keyboardOpen) handleAction_22(session);
        };
        const schedule = () => {
            if (!disposed && !frame) frame = requestAnimationFrame(update);
        };
        const settle = () => {
            timers.forEach(clearTimeout);
            schedule();
            timers = [80, 200, 450].map(delay => setTimeout(schedule, delay));
        };
        input.addEventListener('focus', settle);
        input.addEventListener('blur', settle);
        viewport?.addEventListener('resize', schedule, { passive: true });
        window.addEventListener('resize', schedule, { passive: true });
        schedule();
        return () => {
            disposed = true;
            if (frame) cancelAnimationFrame(frame);
            timers.forEach(clearTimeout);
            input.removeEventListener('focus', settle);
            input.removeEventListener('blur', settle);
            viewport?.removeEventListener('resize', schedule);
            window.removeEventListener('resize', schedule);
            view.classList.remove('im-video-call-keyboard-open');
        };
    }
  function handleAction_49(value_313, value_314) {
    if (window.appViewport?.managed) return () => {};
    if (document.documentElement.classList.contains('app-ipad-layout')) return bindIPadCallKeyboard(value_313, value_314);
    if (!window.mobileInputCompat?.isAndroid) return () => {};
    const view_315 = value_313.view,
      visualViewport_316 = window.visualViewport,
      options_317 = {
        height: view_315.style.height,
        top: view_315.style.top,
        bottom: view_315.style.bottom
      };
    let round_318 = Math.round(window.innerHeight || visualViewport_316?.height || 0),
      max_319 = Math.max(round_318, Math.round(visualViewport_316?.height || 0)),
      round_320 = Math.round((window.scrollY || 0) + (visualViewport_316?.offsetTop || 0)),
      round_321 = Math.round(visualViewport_316?.width || window.innerWidth || 0),
      enabled_322 = false,
      count_323 = 0;
    const items_324 = [],
      value_325 = () => {
        view_315.style.height = options_317.height, view_315.style.top = options_317.top, view_315.style.bottom = options_317.bottom, view_315.classList.remove("im-video-call-keyboard-open");
      },
      value_326 = () => {
        if (!handleAction_15(value_313)) return;
        const round_329 = Math.round(window.innerHeight || 0),
          round_330 = Math.round(visualViewport_316?.height || round_329),
          round_331 = Math.round(visualViewport_316?.width || window.innerWidth || 0),
          round_332 = Math.round((window.scrollY || 0) + (visualViewport_316?.offsetTop || 0));
        if (round_330 <= 0) return;
        if (Math.abs(round_331 - round_321) > 48) {
          round_321 = round_331, round_318 = round_329, max_319 = Math.max(round_329, round_330), round_320 = round_332, enabled_322 = false, value_325();
          return;
        }
        const value_333 = round_318 - round_329 > 100,
          value_334 = value_333 ? round_329 : round_330,
          value_335 = document.activeElement === value_314,
          value_336 = value_335 && (max_319 - value_334 > 100 || Math.abs(round_332 - round_320) > 72);
        if (value_336) {
          enabled_322 = true, view_315.style.height = value_334 + "px", view_315.style.top = Math.max(0, round_332) + "px", view_315.style.bottom = "auto", view_315.classList.add("im-video-call-keyboard-open"), handleAction_22(value_313);
          return;
        }
        if (enabled_322 && !value_335 && max_319 - value_334 > 72) return;
        enabled_322 = false, value_325(), !value_335 && (round_318 = Math.max(round_318, round_329), max_319 = Math.max(max_319, value_334), round_320 = round_332);
      },
      value_327 = () => {
        if (count_323) cancelAnimationFrame(count_323);
        count_323 = requestAnimationFrame(() => {
          count_323 = 0, value_326();
        });
      },
      handleBlur = () => {
        value_327(), [80, 200, 450].forEach(callValue431 => items_324.push(setTimeout(value_327, callValue431)));
      };
    return value_314.addEventListener("focus", value_327), value_314.addEventListener("blur", handleBlur), visualViewport_316?.addEventListener("resize", value_327, {
      passive: true
    }), visualViewport_316?.addEventListener("scroll", value_327, {
      passive: true
    }), window.addEventListener("resize", value_327, {
      passive: true
    }), () => {
      if (count_323) cancelAnimationFrame(count_323);
      items_324.forEach(clearTimeout), value_314.removeEventListener("focus", value_327), value_314.removeEventListener("blur", handleBlur), visualViewport_316?.removeEventListener("resize", value_327), visualViewport_316?.removeEventListener("scroll", value_327), window.removeEventListener("resize", value_327), value_325();
    };
  }
  function handleAction_50(value_338) {
    const root_2 = value_338.view,
      input_2 = root_2.querySelector(".im-video-call-input"),
      dataActionSendElement = root_2.querySelector("[data-action=\"send\"]"),
      handlePointerdown = callValue432 => {
        if (document.activeElement === input_2) callValue432.preventDefault();
      };
    dataActionSendElement.addEventListener("pointerdown", handlePointerdown);
    let value_341;
    if (window.mobileInputCompat?.register) value_341 = window.mobileInputCompat.register({
      input: input_2,
      root: root_2,
      scrollContainer: root_2.querySelector(".im-video-call-captions"),
      enterKeyHint: "send",
      managesOwnViewport: true,
      restoreWindowScroll: false,
      blurAfterSend: false,
      onSend: () => dataActionSendElement.click()
    });else {
      const handleKeydown = event_344 => {
        if (event_344.key !== "Enter" || event_344.isComposing || event_344.keyCode === 229 || event_344.shiftKey || event_344.ctrlKey || event_344.altKey || event_344.metaKey) return;
        event_344.preventDefault();
        if (input_2.value.trim()) dataActionSendElement.click();
      };
      input_2.addEventListener("keydown", handleKeydown), value_341 = () => input_2.removeEventListener("keydown", handleKeydown);
    }
    const handleAction_49_342 = handleAction_49(value_338, input_2);
    return () => {
      value_341(), handleAction_49_342(), dataActionSendElement.removeEventListener("pointerdown", handlePointerdown);
    };
  }
  function handleAction_51(value_345) {
    const view_346 = value_345.view;
    view_346.onclick = async event_347 => {
      const action_348 = event_347.target.closest("[data-action]")?.dataset.action;
      if (!action_348 || !handleAction_15(value_345)) return;
      try {
        if (action_348 === "hangup") return handleAction_46(value_345);
        if (action_348 === "minimize") {
          value_345.minimized = true, view_346.classList.add("minimized");
          return;
        }
        if (action_348 === "restore") {
          value_345.minimized = false, view_346.classList.remove("minimized");
          return;
        }
        if (action_348 === "config") return handleAction_48(value_345);
        if (action_348 === "close-config") {
          view_346.querySelector(".im-video-call-config").classList.remove("open");
          return;
        }
        if (action_348 === "accept") return handleAction_47(value_345);
        if (!value_345.connected) return;
        if (action_348 === "flip") return await handleAction_26(value_345, value_345.facing === "user" ? "environment" : "user");
        if (action_348 === "mute") {
          value_345.muted = !value_345.muted, value_345.cameraStream?.getAudioTracks().forEach(value_349 => {
            value_349.enabled = !value_345.muted;
          }), handleAction_28(value_345), handleAction_44(value_345);
          return;
        }
        if (action_348 === "camera") {
          value_345.cameraOn = !value_345.cameraOn, value_345.cameraStream?.getVideoTracks().forEach(value_350 => {
            value_350.enabled = value_345.cameraOn;
          });
          if (!value_345.cameraOn) clearInterval(value_345.visualTimer);else handleAction_31(value_345);
          handleAction_44(value_345);
          return;
        }
        if (action_348 === "reroll") {
          if (value_345.busy) return handleAction_10("请等待当前回复完成");
          if (!value_345.lastAiTurn?.evidence) return handleAction_10("还没有可重回的回复");
          return handleAction_35(value_345, value_345.lastAiTurn.evidence, true);
        }
        if (action_348 === "send") {
          const imVideoCallInputElement_351 = view_346.querySelector(".im-video-call-input"),
            text_5 = imVideoCallInputElement_351.value.trim();
          if (!text_5) return;
          imVideoCallInputElement_351.value = "", handleAction_20(value_345, {
            text: text_5,
            isSelf: true
          }), await handleAction_35(value_345, {
            transcript: text_5
          });
        }
      } catch (value_353) {
        handleAction_15(value_345) && (handleAction_13(value_345, value_353.message || "操作失败"), handleAction_10(value_353.message || "操作失败"));
      }
    }, value_345.inputCleanup = handleAction_50(value_345), view_346.querySelector(".im-video-call-config form").onsubmit = async event_354 => {
      event_354.preventDefault();
      try {
        const currentTarget_355 = event_354.currentTarget;
        await handleAction_9({
          endpoint: currentTarget_355.elements.endpoint.value,
          apiKey: currentTarget_355.elements.apiKey.value,
          model: currentTarget_355.elements.model.value,
          observeSeconds: currentTarget_355.elements.observeSeconds.value
        }), value_345.observeSeconds = handleAction_8(), view_346.querySelector(".im-video-call-config").classList.remove("open"), handleAction_10("视频通话设置已保存");
      } catch (value_357) {
        handleAction_10(value_357.message);
      }
    };
  }
  window.imChat.openVideoCall = function (friend_2, incoming_2 = false) {
    if (!friend_2 || friend_2.type === "group") return handleAction_10("视频通话仅支持单聊");
    if (value_4) return handleAction_10("已有视频通话正在进行");
    if (document.getElementById("voice-call-view")?.classList.contains("active")) return handleAction_10("请先结束当前语音通话");
    const view_2 = handleAction_12(),
      options_361 = {
        friend: friend_2,
        view: view_2,
        incoming: incoming_2,
        connected: false,
        ended: false,
        minimized: false,
        seconds: 0,
        sequence: 0,
        messages: [],
        pendingTurns: [],
        facing: "user",
        cameraOn: true,
        muted: false,
        busy: false,
        speaking: false,
        speech: null,
        controller: new AbortController(),
        observeSeconds: handleAction_8(),
        lastVisualTurn: Date.now(),
        initialVisualTurn: false,
        followCaptions: true,
        lastCaptionInteraction: 0
      };
    value_4 = options_361, view_2.classList.add("active"), view_2.classList.remove("minimized", "speaking"), view_2.style.display = "flex";
    if (window.openView) window.openView(view_2);
    const imVideoCallAvatarElement = view_2.querySelector(".im-video-call-avatar");
    imVideoCallAvatarElement.src = friend_2.avatarUrl || "", imVideoCallAvatarElement.hidden = !friend_2.avatarUrl, view_2.querySelector(".im-video-call-avatar-fallback").hidden = !!friend_2.avatarUrl, view_2.querySelector(".im-video-call-name").textContent = friend_2.nickname || friend_2.realName || "Char", view_2.querySelector(".im-video-call-captions").replaceChildren(), options_361.captionCleanup = handleAction_24(options_361), view_2.querySelector(".im-video-call-input").value = "", view_2.querySelector(".im-video-call-config").classList.remove("open"), view_2.querySelector(".im-video-call-input-row").hidden = true, view_2.querySelector(".im-video-call-preview video").hidden = true;
    const dataActionAcceptElement = view_2.querySelector("[data-action=\"accept\"]");
    if (dataActionAcceptElement) dataActionAcceptElement.remove();
    if (incoming_2) {
      handleAction_13(options_361, "Char 邀请你视频通话…");
      const element_362 = document.createElement("button");
      element_362.type = "button", element_362.dataset.action = "accept", element_362.className = "im-video-call-control", element_362.innerHTML = "<span class=\"im-video-call-icon\" style=\"background:#34c759\"><i class=\"fas fa-phone\"></i></span><span>接听</span>", view_2.querySelector(".im-video-call-controls").prepend(element_362);
    } else handleAction_13(options_361, "正在呼叫…"), options_361.dialTimer = setTimeout(() => handleAction_47(options_361), 1300);
    handleAction_51(options_361), handleAction_44(options_361);
  };
})();
