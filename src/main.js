import { AVATARS } from "./data/avatars.js";
import { ROUNDS, CATEGORIES } from "./data/pictograms.js";
import { HELPS } from "./data/helps.js";
import { PACE, LENGTHS } from "./config.js";
import { pickRounds, buildRoundItems, evaluateSelection, shuffle } from "./game/rules.js";
import { playFeedbackSound } from "./utils/sound.js";
import { speakText, announceToScreenReader } from "./utils/speech.js";
import { launchConfetti } from "./utils/confetti.js";
import { renderTopHud } from "./components/TopHud.js";
import { renderWizard } from "./components/Wizard.js";
import { renderGameBoard } from "./components/GameBoard.js";
import { renderEndScreen } from "./components/EndScreen.js";
import { renderAccessibilityModal } from "./components/AccessibilityModal.js";

const FONT_STEPS = [1, 1.15, 1.3, 1.45];

const state = {
  screen: "wizard", // 'wizard' | 'game' | 'end'
  step: 1,
  playerName: "",
  avatarId: AVATARS[0].id,
  style: "kids", // 'kids' | 'teen'
  categories: [], // vacío = todos los temas
  optionCount: 4, // 3, 4 o 6
  pace: "normal",
  length: "medium",
  activeRounds: [],
  roundIndex: 0,
  items: [],
  score: 0, correctRounds: 0, attempts: 0,
  stars: 0, streak: 0, bestStreak: 0, cluesUsed: 0,
  roundAttempts: 0, roundClue: false, lastStars: 0,
  tried: [], dim: [],
  feedback: null,
  solved: false,
  focus: null,
  hasSaved: false,
  a11y: {
    isOpen: false, fontScale: 1, contrast: "none", // 'none' | 'dark' | 'light'
    calm: false, easyReading: false, dyslexia: false, readingGuide: false,
    speech: true, sound: true, visualAlerts: true,
    reducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false,
    largeTargets: false, bigCursor: false, scanMode: false
  }
};

// Ajustes guardados en este navegador (no se envía nada a internet)
const STORE_KEY = "detecta-intruso-ajustes-v1";
const SAVED_FIELDS = ["playerName", "avatarId", "style", "categories", "optionCount", "pace", "length"];
function loadSaved() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    if (!saved) return;
    SAVED_FIELDS.forEach((k) => { if (saved[k] !== undefined) state[k] = saved[k]; });
    Object.assign(state.a11y, saved.a11y || {}, { isOpen: false });
    state.hasSaved = true;
  } catch { /* si falla, se usan los ajustes por defecto */ }
}
function saveSettings() {
  try {
    const data = Object.fromEntries(SAVED_FIELDS.map((k) => [k, state[k]]));
    data.a11y = { ...state.a11y, isOpen: false };
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
  } catch { /* sin almacenamiento: no pasa nada */ }
}

const $ = (sel) => document.querySelector(sel);
const pace = () => PACE[state.pace];
const say = (text) => speakText(text, state.a11y.speech, pace().rate);
const sfx = (type) => playFeedbackSound(type, {
  soundEnabled: state.a11y.sound, visualAlerts: state.a11y.visualAlerts,
  sensoryCalm: state.a11y.calm, bannerMs: pace().bannerMs
});
const celebrate = () => { if (!state.a11y.reducedMotion && !state.a11y.calm) launchConfetti(); };
const cheer = () => shuffle(["¡Genial!", "¡Lo lograste!", "¡Buen ojo!", "¡Excelente!", "¡Bravo!"])[0];

// Selector para devolver el foco al mismo botón después de dibujar la pantalla
function selectorFor(el) {
  return "[" + Object.entries(el.dataset)
    .map(([k, v]) => `data-${k.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}="${v}"`).join("][") + "]";
}

function applyClasses() {
  const b = document.body, a = state.a11y;
  document.documentElement.style.setProperty("--font-scale", String(a.fontScale));
  b.classList.toggle("theme-dark", state.style === "teen");
  b.classList.toggle("calm", a.calm);
  b.classList.toggle("contrast-dark", a.contrast === "dark");
  b.classList.toggle("contrast-light", a.contrast === "light");
  b.classList.toggle("dyslexia", a.dyslexia);
  b.classList.toggle("reduced-motion", a.reducedMotion);
  b.classList.toggle("large", a.largeTargets);
  b.classList.toggle("big-cursor", a.bigCursor);
  let guide = document.getElementById("reading-guide-bar");
  if (a.readingGuide && !guide) {
    guide = document.createElement("div");
    guide.id = "reading-guide-bar";
    guide.setAttribute("aria-hidden", "true");
    b.appendChild(guide);
  } else if (!a.readingGuide && guide) guide.remove();
}

function render() {
  saveSettings();
  applyClasses();
  const main = state.screen === "wizard" ? renderWizard(state, AVATARS, CATEGORIES, ROUNDS)
    : state.screen === "game" ? renderGameBoard(state, AVATARS) : renderEndScreen(state);
  $("#app").innerHTML = `
    ${renderTopHud(state, AVATARS)}
    <main id="main-content" tabindex="-1" class="flex-1 flex flex-col">${main}</main>
    ${renderAccessibilityModal(state.a11y)}`;
  try {
    if (state.a11y.isOpen) $('[data-action="close-accessibility"]')?.focus();
    else if (state.focus) $(state.focus)?.focus();
  } catch { /* selector no válido: se ignora */ }
  state.focus = null;
  setupScan();
}

// Un solo botón: resalta y lee cada opción por turnos
let scanTimer = null;
function setupScan() {
  clearInterval(scanTimer);
  const a = state.a11y;
  if (!(a.scanMode && state.screen === "game" && !state.solved && !a.isOpen)) return;
  let i = -1;
  const step = () => {
    const cards = [...document.querySelectorAll('[data-action="choose-item"]:not(:disabled)')];
    if (!cards.length) return;
    cards.forEach((c) => c.classList.remove("scan-focus"));
    i = (i + 1) % cards.length;
    cards[i].classList.add("scan-focus");
    say(cards[i].dataset.label);
  };
  step();
  scanTimer = setInterval(step, pace().scanMs);
}

function beginRound() {
  const round = state.activeRounds[state.roundIndex];
  Object.assign(state, {
    items: buildRoundItems(round, state.optionCount), feedback: null, solved: false,
    roundAttempts: 0, roundClue: false, lastStars: 0, tried: [], dim: [], focus: "#round-title"
  });
  render();
  const q = state.a11y.easyReading ? round.simplePrompt : round.prompt;
  sfx("info");
  say(q);
  announceToScreenReader(`Ronda ${state.roundIndex + 1} de ${state.activeRounds.length}: ${q}`);
}

function startGame() {
  state.activeRounds = pickRounds(ROUNDS, state.categories, LENGTHS[state.length].n);
  Object.assign(state, {
    screen: "game", roundIndex: 0, score: 0, correctRounds: 0, attempts: 0,
    stars: 0, streak: 0, bestStreak: 0, cluesUsed: 0
  });
  beginRound();
}

function handleAction(action, el) {
  const a = state.a11y, d = el.dataset;
  state.focus = selectorFor(el);

  switch (action) {
    case "open-accessibility": a.isOpen = true; break;
    case "close-accessibility":
      a.isOpen = false;
      state.focus = '[data-action="open-accessibility"]';
      announceToScreenReader("Ayudas guardadas.");
      break;
    case "toggle-a11y": a[d.key] = !a[d.key]; break;
    case "toggle-help": HELPS.find((h) => h.key === d.help)?.toggle(a); break;
    case "font-up":
    case "font-down": {
      const i = Math.max(0, FONT_STEPS.indexOf(a.fontScale));
      a.fontScale = FONT_STEPS[Math.min(3, Math.max(0, i + (action === "font-up" ? 1 : -1)))];
      break;
    }
    case "cycle-contrast": a.contrast = { none: "dark", dark: "light", light: "none" }[a.contrast]; break;
    case "toggle-voice":
      a.speech = !a.speech;
      if (!a.speech) window.speechSynthesis?.cancel();
      break;
    case "set-style": state.style = d.style; break;
    case "reset-saved":
      try { localStorage.removeItem(STORE_KEY); } catch { /* nada */ }
      location.reload();
      return;
    case "select-avatar": state.avatarId = d.avatarId; break;
    case "toggle-cat":
      if (d.cat === "all") state.categories = [];
      else state.categories = state.categories.includes(d.cat)
        ? state.categories.filter((c) => c !== d.cat) : [...state.categories, d.cat];
      break;
    case "set-cards": state.optionCount = Number(d.n); break;
    case "set-pace": state.pace = d.pace; break;
    case "set-length": state.length = d.length; break;
    case "wizard-next": state.step = Math.min(5, state.step + 1); state.focus = "#wizard-heading"; break;
    case "wizard-back": state.step = Math.max(1, state.step - 1); state.focus = "#wizard-heading"; break;
    case "read-instructions": {
      const t = "Elige tu personaje, tus ayudas, los temas y cuántas tarjetas quieres. En cada ronda toca la imagen que no pertenece al grupo. No hay cronómetro: tómate tu tiempo.";
      say(t); announceToScreenReader(t);
      break;
    }
    case "go-start":
      if (state.screen === "game" && state.attempts > 0 && !window.confirm("¿Volver al inicio? Se perderá esta partida.")) return;
      state.screen = "wizard"; state.step = 1; state.focus = "#wizard-heading";
      break;
    case "go-home":
      state.screen = "wizard"; state.step = 3; state.focus = "#wizard-heading";
      break;
    case "start-game":
    case "play-again":
      startGame();
      return;
    case "speak-prompt": {
      const r = state.activeRounds[state.roundIndex];
      const q = a.easyReading ? r.simplePrompt : r.prompt;
      say(q); announceToScreenReader(q);
      return;
    }
    case "show-clue": {
      const wrong = state.items.filter((i) => !i.isIntruder && !state.dim.includes(i.id));
      let msg = "Ya no puedo quitar más opciones. Piensa: ¿qué tienen en común las demás?";
      if (wrong.length > 1) {
        const fresh = wrong.filter((i) => !state.tried.includes(i.id));
        state.dim.push(shuffle(fresh.length ? fresh : wrong)[0].id);
        state.roundClue = true;
        state.cluesUsed += 1;
        msg = "Pista: quité una opción que sí pertenece al grupo. Mira las que quedan.";
      }
      state.feedback = { valid: true, isIntruder: false, kind: "clue", message: msg };
      render(); say(msg); announceToScreenReader(msg);
      return;
    }
    case "choose-item": {
      if (state.solved) return;
      const result = evaluateSelection(state.items, d.itemId);
      if (!result.valid) return;
      state.attempts += 1;
      if (result.isIntruder) {
        state.solved = true;
        state.score += result.pointsEarned;
        state.correctRounds += 1;
        state.lastStars = state.roundAttempts === 0 && !state.roundClue ? 3 : state.roundAttempts <= 1 ? 2 : 1;
        state.stars += state.lastStars;
        state.streak += 1;
        state.bestStreak = Math.max(state.bestStreak, state.streak);
        result.message = `${cheer()} ${result.message}`;
        state.focus = '[data-action="next-round"]';
        celebrate();
        sfx("success");
      } else {
        state.streak = 0;
        state.roundAttempts += 1;
        state.tried.push(d.itemId);
        result.message = `¡Casi! Tú puedes. ${result.message}`;
        if (a.scanMode) state.focus = null;
        sfx("error");
      }
      state.feedback = { ...result, kind: result.isIntruder ? "ok" : "wrong" };
      render(); say(result.message); announceToScreenReader(result.message);
      return;
    }
    case "next-round":
      if (state.roundIndex + 1 < state.activeRounds.length) {
        state.roundIndex += 1;
        beginRound();
      } else {
        state.screen = "end";
        state.focus = "#end-title";
        render(); celebrate();
        say(`¡Lo conseguiste! Tienes ${state.stars} estrellas.`);
      }
      return;
  }
  render();
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-action]");
  if (el) handleAction(el.dataset.action, el);
});

document.addEventListener("input", (e) => {
  if (e.target.id === "player-name-input") state.playerName = e.target.value;
});

document.addEventListener("mousemove", (e) => {
  const guide = document.getElementById("reading-guide-bar");
  if (guide) guide.style.top = `${e.clientY}px`;
});

document.addEventListener("keydown", (e) => {
  const a = state.a11y;
  if (a.isOpen) {
    if (e.key === "Escape") { handleAction("close-accessibility", $('[data-action="close-accessibility"]')); return; }
    if (e.key === "Tab") { // el foco se queda dentro de la ventana
      const f = [...document.querySelectorAll("#accessibility-modal-backdrop button:not(:disabled)")];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    return;
  }
  if (state.screen !== "game") return;

  // Un solo botón: Espacio o Enter elige la opción resaltada o pasa a la siguiente ronda
  if (a.scanMode && (e.key === " " || e.key === "Enter") && !e.target.closest?.("header")) {
    const t = $('[data-action="next-round"]') || $(".scan-focus");
    if (t) { e.preventDefault(); t.click(); }
    return;
  }
  if (/^[1-6]$/.test(e.key) && !state.solved) {
    const btn = $(`[data-action="choose-item"][data-index="${Number(e.key) - 1}"]`);
    if (btn && !btn.disabled) btn.click();
  }
});

loadSaved();
render();
