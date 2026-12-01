import { escapeHtml } from "./TopHud.js";
import { HELPS } from "../data/helps.js";
import { PACE, LENGTHS } from "../config.js";

const STEPS = ["Tú", "Ayudas", "Temas", "Juego", "Listo"];

function tile(attrs, pressed, icon, title, desc = "") {
  return `<button type="button" ${attrs} aria-pressed="${pressed}" class="tile">
    <span class="tile-icon" aria-hidden="true">${icon}</span>
    <span class="block font-bold text-lg">${pressed ? "✓ " : ""}${title}</span>
    ${desc ? `<span class="block text-sm">${desc}</span>` : ""}
  </button>`;
}

export function renderWizard(state, avatars, categories, rounds) {
  const n = state.step;
  const cats = categories.filter((c) => c.id !== "all");
  const sel = state.categories;
  const roundsOf = (id) => rounds.filter((r) => r.category === id).length;
  const available = sel.length ? rounds.filter((r) => sel.includes(r.category)).length : rounds.length;
  const playing = Math.min(LENGTHS[state.length].n, available);
  let title = "", intro = "", body = "";

  if (n === 1) {
    title = "¿Quién va a jugar?";
    intro = "¡Hola! Vamos a preparar tu juego en 5 pasos sencillos. Sin prisa.";
    body = `
      ${state.hasSaved ? `<div class="flex flex-wrap gap-3">
        <button type="button" class="btn btn-primary" data-action="start-game">⚡ Jugar ya con mis ajustes</button>
        <button type="button" class="btn" data-action="reset-saved">🗑️ Borrar mis ajustes guardados</button>
      </div>` : ""}
      <div class="space-y-2">
        <label for="player-name-input" class="block font-bold text-lg">Tu nombre (si quieres)</label>
        <input id="player-name-input" class="input" type="text" value="${escapeHtml(state.playerName)}" placeholder="Escribe tu nombre" autocomplete="off" />
      </div>
      <fieldset class="space-y-2">
        <legend class="font-bold text-lg">Elige tu personaje</legend>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
          ${avatars.map((av) => tile(`data-action="select-avatar" data-avatar-id="${av.id}" aria-label="${av.name}"`, av.id === state.avatarId, av.emoji, av.name)).join("")}
        </div>
      </fieldset>`;
  } else if (n === 2) {
    title = "¿Qué te ayuda a jugar mejor?";
    intro = "Toca lo que te ayude. Puedes cambiarlo cuando quieras con los botones de arriba.";
    body = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        ${HELPS.map((h) => tile(`data-action="toggle-help" data-help="${h.key}"`, h.on(state.a11y), h.icon, h.title, h.desc)).join("")}
      </div>
      <fieldset class="space-y-2">
        <legend class="font-bold text-lg">¿Cómo quieres que se vea?</legend>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${tile(`data-action="set-style" data-style="kids"`, state.style === "kids", "🌈", "Colorido", "Alegre y luminoso")}
          ${tile(`data-action="set-style" data-style="teen"`, state.style === "teen", "🌙", "Oscuro y moderno", "Fondo oscuro con letra clara")}
        </div>
      </fieldset>`;
  } else if (n === 3) {
    title = "¿Qué temas quieres?";
    intro = "Elige uno o varios. Si no eliges ninguno, jugarás con todos.";
    body = `
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
        ${tile(`data-action="toggle-cat" data-cat="all"`, sel.length === 0, "🌈", "Todos los temas", `${rounds.length} rondas`)}
        ${cats.map((c) => tile(`data-action="toggle-cat" data-cat="${c.id}"`, sel.includes(c.id), c.icon, c.label, `${roundsOf(c.id)} ${roundsOf(c.id) === 1 ? "ronda" : "rondas"}`)).join("")}
      </div>`;
  } else if (n === 4) {
    title = "¿Cómo quieres jugar?";
    intro = "No hay cronómetro. Tú decides el ritmo.";
    body = `
      <fieldset class="space-y-2"><legend class="font-bold text-lg">Tarjetas en cada ronda</legend>
        <div class="grid grid-cols-3 gap-3">
          ${[3, 4, 6].map((k) => tile(`data-action="set-cards" data-n="${k}"`, state.optionCount === k, String(k), `${k} tarjetas`, k === 3 ? "Muy fácil" : k === 4 ? "Normal" : "Reto")).join("")}
        </div></fieldset>
      <fieldset class="space-y-2"><legend class="font-bold text-lg">Ritmo</legend>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${Object.entries(PACE).map(([k, p]) => tile(`data-action="set-pace" data-pace="${k}"`, state.pace === k, k === "calm" ? "🐢" : "🚶", p.label, p.desc)).join("")}
        </div></fieldset>
      <fieldset class="space-y-2"><legend class="font-bold text-lg">Duración de la partida</legend>
        <div class="grid grid-cols-3 gap-3">
          ${Object.entries(LENGTHS).map(([k, l]) => tile(`data-action="set-length" data-length="${k}"`, state.length === k, "⏱️", l.label, `${l.n} rondas`)).join("")}
        </div></fieldset>`;
  } else {
    title = `¡Todo listo${state.playerName ? ", " + escapeHtml(state.playerName) : ""}!`;
    intro = "Esto es lo que has elegido. Si algo no te gusta, vuelve atrás.";
    const names = sel.length ? sel.join(", ") : "Todos los temas";
    body = `
      <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="card p-4"><dt class="font-bold">Temas</dt><dd>${escapeHtml(names)}</dd></div>
        <div class="card p-4"><dt class="font-bold">Tarjetas</dt><dd>${state.optionCount} por ronda</dd></div>
        <div class="card p-4"><dt class="font-bold">Ritmo</dt><dd>${PACE[state.pace].label}</dd></div>
        <div class="card p-4"><dt class="font-bold">Rondas</dt><dd>${playing}</dd></div>
      </dl>
      <div class="flex flex-wrap gap-3">
        <button type="button" class="btn" data-action="read-instructions">🔊 Escuchar cómo se juega</button>
      </div>`;
  }

  return `
    <section aria-labelledby="wizard-heading" class="max-w-4xl mx-auto w-full p-4 sm:p-6">
      <div class="card p-6 sm:p-8 space-y-6">
        <ol class="steps" aria-label="Pasos">
          ${STEPS.map((s, i) => `<li class="step" ${i + 1 === n ? 'aria-current="step"' : ""}>${i + 1}. ${s}</li>`).join("")}
        </ol>
        <div class="space-y-1">
          <h1 id="wizard-heading" tabindex="-1" class="text-3xl sm:text-4xl font-extrabold">${title}</h1>
          <p class="text-lg">${intro}</p>
        </div>
        ${body}
        <div class="flex flex-wrap justify-between gap-3 pt-2">
          ${n > 1 ? `<button type="button" class="btn" data-action="wizard-back">← Atrás</button>` : "<span></span>"}
          ${n < 5
            ? `<button type="button" class="btn btn-primary" data-action="wizard-next">Siguiente →</button>`
            : `<button type="button" class="btn btn-primary" data-action="start-game">▶ ¡Empezar a jugar!</button>`}
        </div>
      </div>
    </section>`;
}
