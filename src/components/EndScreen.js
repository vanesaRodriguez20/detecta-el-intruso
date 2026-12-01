import { computeAccuracy } from "../game/rules.js";
import { escapeHtml } from "./TopHud.js";

export function renderEndScreen(state) {
  const accuracy = computeAccuracy(state.correctRounds, state.attempts);
  const total = state.activeRounds.length;
  const ratio = state.stars / (3 * total);
  const level = ratio >= 0.8 ? "Detective estrella" : ratio >= 0.5 ? "Detective experto" : "Detective en práctica";
  const badges = [];
  if (state.cluesUsed === 0) badges.push("🧠 Sin pistas");
  if (state.bestStreak >= 5) badges.push("🔥 Racha de 5");
  if (accuracy >= 80) badges.push("🦅 Ojo de águila");
  badges.push("💪 Terminaste todas las rondas");

  return `
    <section aria-labelledby="end-title" class="max-w-2xl mx-auto w-full p-4 sm:p-6">
      <div class="card p-8 text-center space-y-6">
        <p class="text-5xl float-soft" role="img" aria-label="Grupo de personas celebrando">👩🏽 🧑🏼‍🦽 👨🏿 👩🏻‍🦳</p>
        <h1 id="end-title" tabindex="-1" class="text-3xl font-extrabold">¡Lo conseguiste, ${escapeHtml(state.playerName || "Explorador/a")}!</h1>
        <p class="text-xl font-bold">🏅 ${level}</p>
        <p class="text-3xl" aria-label="${state.stars} estrellas de ${3 * total}">⭐ ${state.stars} / ${3 * total}</p>
        <dl class="grid grid-cols-3 gap-3">
          <div class="card p-3"><dt class="text-sm font-bold">Puntos</dt><dd class="text-2xl font-extrabold">${state.score}</dd></div>
          <div class="card p-3"><dt class="text-sm font-bold">Aciertos</dt><dd class="text-2xl font-extrabold">${state.correctRounds}/${total}</dd></div>
          <div class="card p-3"><dt class="text-sm font-bold">Mejor racha</dt><dd class="text-2xl font-extrabold">${state.bestStreak}</dd></div>
        </dl>
        <ul class="flex flex-wrap justify-center gap-2 list-none p-0" aria-label="Insignias conseguidas">
          ${badges.map((b) => `<li class="chip">${b}</li>`).join("")}
        </ul>
        <div class="flex flex-wrap justify-center gap-3">
          <button type="button" class="btn btn-primary" data-action="play-again">🔄 Jugar otra vez</button>
          <button type="button" class="btn" data-action="go-home">⚙️ Cambiar temas y ajustes</button>
        </div>
      </div>
    </section>`;
}
