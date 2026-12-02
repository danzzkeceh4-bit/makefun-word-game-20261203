// Konstanta aturan "Rantai Kata": satu tempat untuk semua angka permainan.
var RANTAI_CONFIG = {
  // Durasi satu ronde, dalam detik.
  ROUND_SECONDS: 90,
  // Panjang minimal sebuah kata agar diterima.
  MIN_WORD_LENGTH: 3,
  // Poin per huruf dari kata yang benar.
  POINTS_PER_LETTER: 10,
  // Rantai beruntun minimal yang mulai memberi bonus kombo.
  COMBO_MIN_STREAK: 3,
  // Bonus per kata di atas ambang kombo, dikali (streak - COMBO_MIN_STREAK + 1).
  // Contoh: streak 3 memberi +5, streak 4 memberi +10, dan seterusnya.
  COMBO_BONUS_PER_WORD: 5,
  // Panjang maksimum input yang diterima kolom kata.
  MAX_INPUT_LENGTH: 24,
};
