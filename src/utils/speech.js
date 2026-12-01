export function speakText(text, enabled = true, rate = 0.92) {
  if (!enabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "es-ES";
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

export function announceToScreenReader(message) {
  const el = document.getElementById("aria-announcer");
  if (!el) return;
  el.textContent = "";
  requestAnimationFrame(() => {
    el.textContent = message;
  });
}
