let audioCtx = null;

function getContext() {
  if (!audioCtx && typeof window !== "undefined") {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  return audioCtx;
}

export function playFeedbackSound(type, { soundEnabled = true, visualAlerts = true, sensoryCalm = false, bannerMs = 3500 } = {}) {
  const label = type === "success"
    ? "🔊 ¡Acierto! Encontraste al intruso."
    : type === "error"
      ? "🔊 Ese pertenece al grupo. Inténtalo de nuevo."
      : "🔊 Ronda lista.";

  if (visualAlerts) {
    showVisualBanner(label, bannerMs);
  }

  // En modo Calma Sensorial reducimos el volumen automáticamente para evitar sobresaltos
  if (!soundEnabled) return;

  const ctx = getContext();
  if (!ctx) return;
  if (ctx.state === "suspended") ctx.resume().catch(() => {});

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);

  const volume = sensoryCalm ? 0.04 : 0.1;
  const now = ctx.currentTime;

  if (type === "success") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.12);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    osc.start(now);
    osc.stop(now + 0.35);
  } else if (type === "error") {
    osc.type = "sine";
    osc.frequency.setValueAtTime(260, now);
    gain.gain.setValueAtTime(volume * 0.8, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.start(now);
    osc.stop(now + 0.22);
  } else {
    osc.type = "sine";
    osc.frequency.setValueAtTime(440, now);
    gain.gain.setValueAtTime(volume * 0.7, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.start(now);
    osc.stop(now + 0.14);
  }
}

function showVisualBanner(text, ms = 3500) {
  const existing = document.getElementById("visual-sound-banner");
  if (existing) existing.remove();

  const banner = document.createElement("div");
  banner.id = "visual-sound-banner";
  banner.className = "visual-sound-banner";
  banner.setAttribute("role", "status");
  banner.textContent = text;
  document.body.appendChild(banner);

  setTimeout(() => banner.remove(), ms);
}
