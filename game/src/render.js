// Render "Rantai Kata": semua tampilan DOM dibaca dari state game.js.
// Satu fungsi render(state) menggambar ulang layar yang aktif.

function el(id) { return document.getElementById(id); }

/** Menampilkan satu layar, menyembunyikan dua lainnya. */
function showScreen(name) {
  el("screen-start").hidden = name !== "start";
  el("screen-play").hidden = name !== "playing";
  el("screen-end").hidden = name !== "end";
}

/** Satu kata rantai sebagai <li>, huruf terakhirnya ditandai emas. */
function chainItem(word) {
  var li = document.createElement("li");
  li.title = word;
  var head = document.createTextNode(word.slice(0, -1));
  var tail = document.createElement("span");
  tail.className = "tail";
  tail.textContent = word.slice(-1);
  li.appendChild(head);
  li.appendChild(tail);
  return li;
}

/** Menggambar daftar rantai ke sebuah <ol>; kosong = pesan ajakan. */
function paintChain(listEl, chain) {
  listEl.textContent = "";
  if (chain.length === 0) {
    var empty = document.createElement("li");
    empty.className = "chain-empty";
    empty.textContent = "Rantaimu masih kosong — ketik kata pertama.";
    listEl.appendChild(empty);
    return;
  }
  chain.forEach(function (word) { listEl.appendChild(chainItem(word)); });
}

/** Menggambar seluruh layar aktif dari state. */
function render(state) {
  showScreen(state.screen);
  if (state.screen === "start") return;

  if (state.screen === "playing") {
    var timerEl = el("timer");
    timerEl.textContent = String(Math.max(0, state.timeLeft));
    timerEl.classList.toggle("low", state.timeLeft <= 10);
    el("score").textContent = String(state.score);
    el("combo").textContent = "×" + state.streak;
    var target = targetLetterOf(state);
    el("target-letter").textContent = target === null ? "?" : target.toUpperCase();
    el("target-hint").textContent = target === null
      ? "kata pertama bebas — huruf apa saja"
      : "huruf terakhir kata \"" + state.chain[state.chain.length - 1] + "\"";
    paintChain(el("chain"), state.chain);
    var feedback = el("feedback");
    feedback.textContent = state.feedback.text;
    feedback.className = "feedback " + state.feedback.kind;
    return;
  }

  // Layar akhir.
  var summary = roundSummary(state);
  el("final-score").textContent = String(summary.score);
  el("stat-words").textContent = String(summary.words);
  el("stat-chain").textContent = summary.longestChain + " kata";
  el("stat-longest").textContent = summary.longestWord;
  el("stat-combo").textContent = "×" + summary.bestStreak;
  paintChain(el("final-chain"), summary.chain);
}
