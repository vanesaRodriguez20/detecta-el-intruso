// Ayudas del paso 2. "on" dice si está activa y "toggle" la enciende o apaga.
export const HELPS = [
  { key: "vision", icon: "🔠", title: "Letra grande", desc: "El texto se ve más grande", on: (a) => a.fontScale >= 1.3, toggle: (a) => { a.fontScale = a.fontScale >= 1.3 ? 1 : 1.3; } },
  { key: "read", icon: "📖", title: "Leer más fácil", desc: "Frases cortas y letra clara", on: (a) => a.easyReading && a.dyslexia, toggle: (a) => { const v = !(a.easyReading && a.dyslexia); a.easyReading = v; a.dyslexia = v; } },
  { key: "voice", icon: "🔊", title: "Que me lean en voz alta", desc: "La voz lee preguntas y pistas", on: (a) => a.speech, toggle: (a) => { a.speech = !a.speech; } },
  { key: "calm", icon: "🌿", title: "Más calma", desc: "Colores suaves y sin movimiento", on: (a) => a.calm, toggle: (a) => { const v = !a.calm; a.calm = v; a.reducedMotion = v; } },
  { key: "motor", icon: "🖐️", title: "Botones más grandes", desc: "Más fácil de tocar o pulsar", on: (a) => a.largeTargets, toggle: (a) => { a.largeTargets = !a.largeTargets; } },
  { key: "switch", icon: "🔘", title: "Usar un solo botón", desc: "El juego va señalando cada opción", on: (a) => a.scanMode, toggle: (a) => { a.scanMode = !a.scanMode; } }
];
