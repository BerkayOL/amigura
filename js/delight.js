/**
 * Amigurumirem - Opt-in micro-sound
 */
(function () {
  "use strict";

  const SOUND_STORAGE_KEY = "amigura-sound";
  const SOUND_CLICK_WAV = "assets/sounds/click.wav";
  const SOUND_CLICK_MP3 = "assets/sounds/click.mp3";
  const SOUND_RUSTLE_WAV = "assets/sounds/rustle.wav";
  const SOUND_RUSTLE_MP3 = "assets/sounds/rustle.mp3";
  const SOUND_VOLUME = 0.05;
  const RUSTLE_VOLUME = 0.04;
  const RUSTLE_DEBOUNCE_MS = 400;

  /** @type {AudioContext | null} */
  let audioCtx = null;
  /** @type {AudioBuffer | null} */
  let clickBuffer = null;
  /** @type {AudioBuffer | null} */
  let rustleBuffer = null;
  let soundEnabled = false;
  let soundAssetsLoading = false;
  let lastRustleAt = 0;
  let delightBound = false;
  let delightInitialized = false;

  function readSoundPreference() {
    return localStorage.getItem(SOUND_STORAGE_KEY) === "on";
  }

  function writeSoundPreference(on) {
    localStorage.setItem(SOUND_STORAGE_KEY, on ? "on" : "off");
  }

  function updateSoundToggleUi() {
    const toggle = document.getElementById("soundToggle");
    if (!toggle) return;
    const t =
      window.Irem && window.Irem.I18n
        ? window.Irem.I18n.t.bind(window.Irem.I18n)
        : function (k) {
            return k;
          };
    toggle.setAttribute("aria-pressed", String(soundEnabled));
    toggle.setAttribute("aria-label", soundEnabled ? t("sound.on") : t("sound.off"));
    toggle.setAttribute("title", soundEnabled ? t("sound.on") : t("sound.off"));
    toggle.classList.toggle("is-sound-on", soundEnabled);
  }

  function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    return audioCtx;
  }

  /**
   * @param {string} url
   * @returns {Promise<AudioBuffer | null>}
   */
  function loadAudioBuffer(url) {
    const actx = ensureAudioContext();
    if (!actx) return Promise.resolve(null);

    return fetch(url)
      .then(function (res) {
        if (!res.ok) return null;
        return res.arrayBuffer();
      })
      .then(function (buf) {
        if (!buf || !audioCtx) return null;
        return audioCtx.decodeAudioData(buf);
      })
      .catch(function () {
        return null;
      });
  }

  function loadSoundAssets() {
    if (soundAssetsLoading || (clickBuffer && rustleBuffer)) return;
    soundAssetsLoading = true;

    Promise.all([
      loadAudioBuffer(SOUND_CLICK_WAV).then(function (b) {
        return b || loadAudioBuffer(SOUND_CLICK_MP3);
      }),
      loadAudioBuffer(SOUND_RUSTLE_WAV).then(function (b) {
        return b || loadAudioBuffer(SOUND_RUSTLE_MP3);
      }),
    ]).then(function (buffers) {
      if (buffers[0]) clickBuffer = buffers[0];
      if (buffers[1]) rustleBuffer = buffers[1];
      soundAssetsLoading = false;
    });
  }

  /**
   * @param {"click" | "rustle"} type
   */
  function playSound(type) {
    if (!soundEnabled) return;

    const actx = ensureAudioContext();
    if (!actx) return;

    if (actx.state === "suspended") {
      actx.resume();
    }

    const buffer = type === "click" ? clickBuffer : rustleBuffer;
    const volume = type === "click" ? SOUND_VOLUME : RUSTLE_VOLUME;

    if (buffer) {
      const source = actx.createBufferSource();
      const gain = actx.createGain();
      source.buffer = buffer;
      gain.gain.value = volume;
      source.connect(gain);
      gain.connect(actx.destination);
      source.start(0);
      return;
    }

    playSynthSound(type, volume);
  }

  /**
   * @param {"click" | "rustle"} type
   * @param {number} volume
   */
  function playSynthSound(type, volume) {
    if (!audioCtx) return;

    const now = audioCtx.currentTime;
    const gain = audioCtx.createGain();
    gain.gain.value = volume;
    gain.connect(audioCtx.destination);

    if (type === "click") {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.04);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.connect(gain);
      osc.start(now);
      osc.stop(now + 0.07);
      return;
    }

    const bufferSize = audioCtx.sampleRate * 0.06;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }
    const source = audioCtx.createBufferSource();
    source.buffer = noiseBuffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 520;
    filter.Q.value = 0.6;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    source.connect(filter);
    filter.connect(gain);
    source.start(now);
    source.stop(now + 0.09);
  }

  function setSoundEnabled(on) {
    soundEnabled = on;
    writeSoundPreference(on);
    updateSoundToggleUi();

    if (on) {
      ensureAudioContext();
      loadSoundAssets();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    }
  }

  /**
   * @param {Event} e
   */
  function onDelightClick(e) {
    if (!soundEnabled) return;
    const target = /** @type {HTMLElement} */ (e.target);
    if (
      target.closest(
        "button, .hero__cta, .product-card__buy, .wizard__btn--next, .wizard__btn, .newsletter__submit, .modal-panel__cta, .atelier-strip__cta, .cookie-banner__btn"
      )
    ) {
      playSound("click");
    }
  }

  /**
   * @param {MouseEvent} e
   */
  function onDelightMouseOver(e) {
    if (!soundEnabled) return;
    const target = /** @type {HTMLElement} */ (e.target);
    const card = target.closest(".product-card");
    if (!card) return;

    const now = Date.now();
    if (now - lastRustleAt < RUSTLE_DEBOUNCE_MS) return;
    lastRustleAt = now;
    playSound("rustle");
  }

  function bindDelightHandlers() {
    if (delightBound) return;
    delightBound = true;

    document.addEventListener("click", onDelightClick);
    document.addEventListener("mouseover", onDelightMouseOver);

    document.addEventListener("click", function (e) {
      const target = /** @type {HTMLElement} */ (e.target);
      if (!target.closest("#soundToggle")) return;
      setSoundEnabled(!soundEnabled);
      if (soundEnabled) playSound("click");
    });
  }

  function initDelight() {
    if (delightInitialized) return;
    delightInitialized = true;

    bindDelightHandlers();
    setSoundEnabled(readSoundPreference());
  }

  function boot() {
    document.addEventListener("amigura:ready", initDelight, { once: true });
    document.addEventListener(
      "DOMContentLoaded",
      function () {
        initDelight();
      },
      { once: true }
    );
  }

  boot();
})();
