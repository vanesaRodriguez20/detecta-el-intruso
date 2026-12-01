function guideMessage(state, total) {
  const name = state.playerName || "campeón/a";
  const fb = state.feedback;
  if (state.solved) return `¡Muy bien, ${name}! ${state.lastStars === 3 ? "Tres estrellas, sin ayuda." : "Sigue así."}`;
  if (fb && fb.kind === "clue") return "Te quité una opción. Mira con calma las que quedan.";
  if (fb) return "No pasa nada: cada intento te acerca. ¡Tú puedes!";
  if (state.roundIndex === 0) return `Hola, ${name}. Sin prisa: mira todas las opciones con calma.`;
  if (total > 2 && state.roundIndex === Math.floor(total / 2)) return "¡Ya vas por la mitad! Qué buen trabajo.";
  return `Ronda ${state.roundIndex + 1}. ¡Tú puedes, ${name}!`;
}

export function renderGameBoard(state, avatars) {
  const { a11y, items, feedback, solved } = state;
  const round = state.activeRounds[state.roundIndex];
  const total = state.activeRounds.length;
  const question = a11y.easyReading ? round.simplePrompt : round.prompt;
  const av = avatars.find((x) => x.id === state.avatarId) || avatars[0];
  const grid = items.length === 3 ? "grid-cols-1 sm:grid-cols-3" : items.length === 6 ? "grid-cols-2 lg:grid-cols-3 cards-6" : "grid-cols-2";

  return `
    <section aria-labelledby="round-title" class="max-w-4xl mx-auto w-full p-4 sm:p-6">
      <div class="card p-5 sm:p-8 space-y-5">
        <div class="bubble"><span class="text-4xl" aria-hidden="true">${av.emoji}</span><span>${guideMessage(state, total)}</span></div>

        <div class="flex flex-wrap gap-2 items-center justify-between">
          <span class="chip">Tema: ${round.category}</span>
          <span class="flex gap-2">
            <span class="chip">⭐ Estrellas: <strong>${state.stars}</strong></span>
            <span class="chip">🔥 Racha: <strong>${state.streak}</strong></span>
          </span>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-3">
          <h1 id="round-title" tabindex="-1" class="text-2xl sm:text-3xl font-extrabold">${question}</h1>
          <div class="flex flex-wrap gap-2">
            <button type="button" class="btn" data-action="speak-prompt">🔊 Leer pregunta</button>
            ${!solved ? `<button type="button" class="btn" data-action="show-clue">💡 Quitar una opción</button>` : ""}
          </div>
        </div>

        <div role="group" aria-label="Opciones de la ronda" class="grid ${grid} gap-4">
          ${items.map((item, idx) => {
            const isOk = solved && item.isIntruder;
            const tried = state.tried.includes(item.id);
            const dim = state.dim.includes(item.id);
            const cls = isOk ? "is-ok" : dim ? "is-dim" : tried ? "is-tried" : "";
            return `
              <button type="button" class="tile game-card ${cls}" data-action="choose-item" data-item-id="${item.id}" data-index="${idx}" data-label="${item.label}" ${solved || dim ? "disabled" : ""}>
                <span class="sym" role="img" aria-label="${item.label}">${item.symbol}</span>
                <span class="block text-xl font-bold">${item.label}</span>
                ${!a11y.easyReading ? `<span class="block text-sm">Tecla ${idx + 1}</span>` : ""}
                ${tried && !solved ? `<span class="block text-sm font-bold">↺ Ya probaste este</span>` : ""}
                ${dim ? `<span class="block text-sm font-bold">✖ Quitada con la pista</span>` : ""}
                ${isOk ? `<span class="block text-sm font-extrabold">✔ ¡Intruso encontrado!</span>` : ""}
              </button>`;
          }).join("")}
        </div>

        ${feedback ? `
          <div role="status" aria-live="polite" class="fb ${feedback.isIntruder ? "fb-ok" : "fb-info"}">
            ${feedback.isIntruder ? "✔ " : "ℹ️ "}${feedback.message}${feedback.isIntruder ? ` ${"⭐".repeat(state.lastStars)} (${state.lastStars} ${state.lastStars === 1 ? "estrella" : "estrellas"})` : ""}
          </div>` : ""}

        ${solved ? `
          <div class="flex justify-end">
            <button type="button" class="btn btn-primary" data-action="next-round">${state.roundIndex + 1 < total ? "Siguiente ronda →" : "Ver mi resultado 🏅"}</button>
          </div>` : ""}
      </div>
    </section>`;
}
