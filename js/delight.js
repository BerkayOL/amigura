/**
 * Amigurumirem - Opt-in micro-sound
 */
(function () {
  "use strict";

  const SOUND_STORAGE_KEY = "amigura-sound";
  const SOUND_VOLUME = 0.05;
  const RUSTLE_VOLUME = 0.04;
  const RUSTLE_DEBOUNCE_MS = 400;

  /** @type {AudioContext | null} */
  let audioCtx = null;
  let soundEnabled = false;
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
    toggle.textContent = t(soundEnabled ? "sound.on" : "sound.off");
  }

  function ensureAudioContext() {
    if (audioCtx) return audioCtx;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    return audioCtx;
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

    const volume = type === "click" ? SOUND_VOLUME : RUSTLE_VOLUME;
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
      target.closest("button, .btn")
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
    const card = target.closest(".card");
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

  document.addEventListener("amigura:ready", initDelight, { once: true });
  document.addEventListener("amigura:langchange", updateSoundToggleUi);
})();
