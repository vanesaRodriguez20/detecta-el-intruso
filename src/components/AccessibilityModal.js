const GROUPS = [
  ["Leer mejor", [
    ["easyReading", "📖", "Frases cortas", "Las preguntas usan pocas palabras"],
    ["dyslexia", "🔤", "Letra fácil de leer", "Letra y espacios pensados para dislexia"],
    ["readingGuide", "📏", "Regla de lectura", "Una franja que sigue al ratón"]
  ]],
  ["Pulsar más fácil", [
    ["largeTargets", "🖐️", "Botones grandes", "Más espacio para tocar"],
    ["bigCursor", "🖱️", "Puntero grande", "El puntero se ve más"],
    ["scanMode", "🔘", "Un solo botón", "Se resalta cada opción; con Espacio o Enter eliges"]
  ]],
  ["Sonidos y voz", [
    ["speech", "🔊", "Voz que lee en voz alta", "Lee preguntas y pistas"],
    ["sound", "🔔", "Sonidos del juego", "Tonos suaves al responder"],
    ["visualAlerts", "💬", "Avisos escritos de sonido", "Para quien no oye los sonidos"]
  ]],
  ["Estar tranquilo", [
    ["calm", "🌿", "Colores suaves", "Menos brillo y menos cosas en pantalla"],
    ["reducedMotion", "⏸️", "Sin movimiento ni confeti", "Todo se queda quieto"]
  ]]
];

export function renderAccessibilityModal(a11y) {
  if (!a11y.isOpen) return "";
  return `
    <div class="backdrop" id="accessibility-modal-backdrop">
      <div role="dialog" aria-modal="true" aria-labelledby="a11y-modal-title" class="card max-w-2xl w-full p-6 space-y-5 max-h-[90vh] overflow-y-auto">
        <div class="flex items-start justify-between gap-3">
          <div>
            <h2 id="a11y-modal-title" class="text-2xl font-extrabold">Más ayudas</h2>
            <p>Toca para activar o quitar. El tamaño de letra y el contraste están en los botones de arriba.</p>
          </div>
          <button type="button" class="btn" data-action="close-accessibility" aria-label="Cerrar ayudas">✕ Cerrar</button>
        </div>
        ${GROUPS.map(([title, items]) => `
          <fieldset class="space-y-2">
            <legend class="font-bold text-lg">${title}</legend>
            ${items.map(([key, icon, name, desc]) => `
              <button type="button" role="switch" aria-checked="${a11y[key]}" class="btn w-full justify-between text-left" data-action="toggle-a11y" data-key="${key}">
                <span><span aria-hidden="true">${icon}</span> ${name}<span class="block text-sm font-normal">${desc}</span></span>
                <span class="font-extrabold">${a11y[key] ? "✔ Sí" : "No"}</span>
              </button>`).join("")}
          </fieldset>`).join("")}
        <div class="flex justify-end"><button type="button" class="btn btn-primary" data-action="close-accessibility">Listo</button></div>
      </div>
    </div>`;
}
