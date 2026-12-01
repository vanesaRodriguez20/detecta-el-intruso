
export function escapeHtml(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function renderTopHud(state, avatars) {
  const a = state.a11y;
  const av = avatars.find((x) => x.id === state.avatarId) || avatars[0];
  const contrast = { none: "Normal", dark: "Fondo negro", light: "Fondo blanco" }[a.contrast];
  const total = state.activeRounds.length;
  const pct = state.screen === "game" && total ? Math.round(((state.roundIndex + (state.solved ? 1 : 0)) / total) * 100) : 0;
  const status = state.screen === "game" ? `Ronda ${state.roundIndex + 1} de ${total} · ⭐ ${state.stars}`
    : state.screen === "wizard" ? `Paso ${state.step} de 5` : "¡Partida terminada!";

  return `
    <header>
      <div class="banner" id="banner-slot">
        <div class="banner-text"><button type="button" class="banner-link" data-action="go-start" aria-label="Detecta el Intruso. Ir al inicio"><span class="banner-title">Detecta el <mark>Intruso</mark></span></button><span class="banner-sub">Observa, piensa y encuentra lo que no encaja</span></div>
      </div>
      <div class="top px-4 py-3">
        <div class="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <span class="text-4xl" role="img" aria-label="${av.description}">${av.emoji}</span>
            <div>
              <p class="font-bold text-lg">${escapeHtml(state.playerName || "Explorador/a")}</p>
              <p class="text-sm">${status}</p>
            </div>
          </div>
          <nav aria-label="Ayudas rápidas" class="flex flex-wrap items-center gap-2">
            <button type="button" class="btn" data-action="font-down" aria-label="Letra más pequeña" ${a.fontScale <= 1 ? "disabled" : ""}>A−</button>
            <button type="button" class="btn" data-action="font-up" aria-label="Letra más grande" ${a.fontScale >= 1.45 ? "disabled" : ""}>A+</button>
            <button type="button" class="btn" data-action="cycle-contrast" aria-label="Cambiar contraste. Ahora: ${contrast}">◐ Contraste: ${contrast}</button>
            <button type="button" class="btn" data-action="toggle-voice">🔊 Voz: ${a.speech ? "Sí" : "No"}</button>
            <button type="button" class="btn" data-action="open-accessibility" aria-haspopup="dialog">♿ Más ayudas</button>
            ${state.screen !== "wizard" || state.step > 1 ? `<button type="button" class="btn" data-action="go-start">🏠 Inicio</button>` : ""}
          </nav>
        </div>
        ${state.screen === "game" ? `<div class="max-w-5xl mx-auto mt-3"><div class="bar" role="progressbar" aria-label="Progreso de la partida" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div>` : ""}
      </div>
    </header>
  `;
}
