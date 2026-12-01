import { EXTRAS } from "../data/extras.js";

const ORDER = { facil: 0, medio: 1, dificil: 2 };

export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Elige n rondas de los temas escogidos y las ordena de más fácil a más difícil
export function pickRounds(all, categories, n) {
  const pool = categories.length ? all.filter((r) => categories.includes(r.category)) : all;
  return shuffle(pool).slice(0, n).sort((a, b) => ORDER[a.difficulty] - ORDER[b.difficulty]);
}

// Crea las tarjetas de una ronda (3, 4 o 6) y las mezcla para que el intruso cambie de lugar
export function buildRoundItems(round, count) {
  const intruder = round.items.find((i) => i.isIntruder);
  const members = round.items.filter((i) => !i.isIntruder);
  const extra = (EXTRAS[round.id] || []).map(([symbol, label], k) => ({
    id: `${round.id}-x${k}`, label, symbol, isIntruder: false, hint: `${label} sí pertenece al grupo.`
  }));
  const chosen = shuffle([...members, ...extra]).slice(0, count - 1);
  return shuffle([intruder, ...chosen]);
}

export function evaluateSelection(items, id) {
  const item = items.find((i) => i.id === id);
  if (!item) return { valid: false, isIntruder: false, message: "Selección no válida." };
  if (item.isIntruder) return { valid: true, isIntruder: true, pointsEarned: 10, message: `${item.label} es el intruso. ${item.hint}` };
  return { valid: true, isIntruder: false, pointsEarned: 0, message: `${item.label} sí pertenece al grupo. ${item.hint}` };
}

export function computeAccuracy(correct, attempts) {
  return attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
}
