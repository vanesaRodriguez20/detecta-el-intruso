// Confeti decorativo (se omite con "Reducir movimiento" o "Calma sensorial")
export function launchConfetti() {
  const box = document.createElement("div");
  box.className = "confetti-box";
  box.setAttribute("aria-hidden", "true");
  const colors = ["#f59e0b", "#14b8a6", "#6366f1", "#ec4899", "#22c55e", "#0ea5e9"];
  for (let i = 0; i < 48; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.background = colors[i % colors.length];
    s.style.animationDelay = Math.random() * 0.4 + "s";
    s.style.setProperty("--dx", Math.random() * 160 - 80 + "px");
    box.appendChild(s);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 2400);
}
