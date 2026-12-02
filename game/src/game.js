// Logika "Rantai Kata": state ronde, validasi kata, skor, kombo, dan timer.
// Tidak menyentuh DOM sama sekali; render.js yang menampilkan state ini.

/** Membuat state ronde yang baru dan kosong. */
function newRoundState() {
  return {
    screen: "start", // "start" | "playing" | "end"
    chain: [], // kata-kata yang diterima, urut
    used: new Set(), // kata yang sudah dipakai di ronde ini
    score: 0,
    streak: 0, // kata benar beruntun saat ini
    bestStreak: 0, // kombo terbaik ronde ini
    longestChain: 0,
    longestWord: "",
    timeLeft: RANTAI_CONFIG.ROUND_SECONDS,
    timerId: null,
    feedback: { kind: "info", text: "Ketik kata pertamamu — huruf apa saja boleh." },
    finished: false,
  };
}

/** Huruf terakhir dari kata terakhir rantai, atau null bila rantai kosong. */
function targetLetterOf(state) {
  if (state.chain.length === 0) return null;
  var last = state.chain[state.chain.length - 1];
  return last.charAt(last.length - 1);
}

/** Alasan penolakan sebuah kata, atau null bila kata diterima. */
function rejectionReason(state, word) {
  if (word.length === 0) return "Ketik sebuah kata dulu.";
  if (!/^[a-z]+$/.test(word)) return "Kata hanya boleh berisi huruf a–z.";
  if (word.length < RANTAI_CONFIG.MIN_WORD_LENGTH) {
    return "Kata minimal " + RANTAI_CONFIG.MIN_WORD_LENGTH + " huruf.";
  }
  if (state.used.has(word)) return "Kata \"" + word + "\" sudah dipakai di ronde ini.";
  var target = targetLetterOf(state);
  if (target !== null && word.charAt(0) !== target) {
    var last = state.chain[state.chain.length - 1];
    return "Kata harus diawali huruf \"" + target + "\" (huruf terakhir \"" + last + "\").";
  }
  if (!WORD_SET.has(word)) return "Kata \"" + word + "\" tidak ada di kamus.";
  return null;
}

/** Poin untuk satu kata benar pada streak tertentu (streak sudah termasuk kata ini). */
function pointsForWord(word, streak) {
  var base = word.length * RANTAI_CONFIG.POINTS_PER_LETTER;
  var bonus = 0;
  if (streak >= RANTAI_CONFIG.COMBO_MIN_STREAK) {
    bonus = (streak - RANTAI_CONFIG.COMBO_MIN_STREAK + 1) * RANTAI_CONFIG.COMBO_BONUS_PER_WORD;
  }
  return { base: base, bonus: bonus, total: base + bonus };
}

/**
 * Mengirim satu tebakan. Mengembalikan { accepted, points, reason } dan
 * memperbarui state: rantai, skor, kombo, dan pesan feedback.
 */
function submitWord(state, raw) {
  var word = String(raw || "").trim().toLowerCase();
  var reason = rejectionReason(state, word);
  if (reason !== null) {
    state.streak = 0; // kata salah memutus kombo, tanpa penalti waktu
    state.feedback = { kind: "bad", text: "Salah — " + reason };
    return { accepted: false, points: 0, reason: reason };
  }
  state.chain.push(word);
  state.used.add(word);
  state.streak += 1;
  if (state.streak > state.bestStreak) state.bestStreak = state.streak;
  if (state.chain.length > state.longestChain) state.longestChain = state.chain.length;
  if (word.length > state.longestWord.length) state.longestWord = word;
  var points = pointsForWord(word, state.streak);
  state.score += points.total;
  var praise = "Benar! +" + points.total + " poin";
  if (points.bonus > 0) praise += " (termasuk bonus kombo +" + points.bonus + ")";
  praise += ".";
  state.feedback = { kind: "good", text: praise };
  return { accepted: true, points: points.total, reason: null };
}

/** Memulai ronde: reset state, nyalakan timer, panggil onTick/onEnd. */
function startRound(state, onTick, onEnd) {
  stopTimer(state);
  var fresh = newRoundState();
  fresh.screen = "playing";
  Object.keys(fresh).forEach(function (key) { state[key] = fresh[key]; });
  state.timerId = setInterval(function () {
    state.timeLeft -= 1;
    if (typeof onTick === "function") onTick(state.timeLeft);
    if (state.timeLeft <= 0) endRound(state, onEnd);
  }, 1000);
}

/** Menghentikan timer tanpa mengakhiri ronde (dipakai staging screenshot). */
function stopTimer(state) {
  if (state.timerId !== null) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

/** Mengakhiri ronde: hentikan timer, pindah ke layar akhir. */
function endRound(state, onEnd) {
  if (state.finished) return;
  state.finished = true;
  stopTimer(state);
  state.screen = "end";
  state.feedback = { kind: "info", text: "Ronde selesai." };
  if (typeof onEnd === "function") onEnd();
}

/** Ringkasan akhir ronde untuk layar skor. */
function roundSummary(state) {
  return {
    score: state.score,
    words: state.chain.length,
    longestChain: state.longestChain,
    longestWord: state.longestWord || "—",
    bestStreak: state.bestStreak,
    chain: state.chain.slice(),
  };
}
