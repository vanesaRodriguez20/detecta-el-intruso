// Ritmo de juego: no hay cronómetro; esto solo cambia la velocidad de la voz y de los avisos
export const PACE = {
  calm: { label: "Tranquilo", desc: "Voz lenta y avisos que duran más", rate: 0.8, scanMs: 6000, bannerMs: 6000 },
  normal: { label: "Normal", desc: "Ritmo habitual, sin prisas", rate: 0.95, scanMs: 4000, bannerMs: 3500 }
};

export const LENGTHS = {
  short: { label: "Corta", n: 5 },
  medium: { label: "Media", n: 8 },
  long: { label: "Larga", n: 12 }
};
