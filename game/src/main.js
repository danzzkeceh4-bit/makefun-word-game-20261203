// Bootstrap "Rantai Kata": state global, wiring tombol dan form,
// dan loop timer yang menggambar ulang HUD tiap detik.

var RANTAI_STATE = newRoundState();

function focusInput() {
  var input = document.getElementById("guess-input");
  if (input) input.focus();
}

// Menekan "/" di mana saja pada layar main memindahkan fokus ke kolom kata.
function wireShortcut() {
  document.addEventListener("keydown", function (event) {
    if (event.key !== "/" || RANTAI_STATE.screen !== "playing") return;
    if (document.activeElement === document.getElementById("guess-input")) return;
    event.preventDefault();
    focusInput();
  });
}

function startPlaying() {
  startRound(RANTAI_STATE, function () { render(RANTAI_STATE); }, function () {
    render(RANTAI_STATE);
  });
  render(RANTAI_STATE);
  focusInput();
}

function backToMenu() {
  stopTimer(RANTAI_STATE);
  var fresh = newRoundState();
  Object.keys(fresh).forEach(function (key) { RANTAI_STATE[key] = fresh[key]; });
  render(RANTAI_STATE);
}

function onGuessSubmit(event) {
  event.preventDefault();
  var input = document.getElementById("guess-input");
  var word = input.value;
  input.value = "";
  submitWord(RANTAI_STATE, word);
  render(RANTAI_STATE);
  focusInput();
}

function wireUp() {
  document.getElementById("btn-start").addEventListener("click", startPlaying);
  document.getElementById("btn-again").addEventListener("click", startPlaying);
  document.getElementById("btn-menu").addEventListener("click", backToMenu);
  document.getElementById("btn-howto").addEventListener("click", function () {
    var panel = document.getElementById("howto");
    panel.hidden = !panel.hidden;
    if (!panel.hidden) panel.scrollIntoView({ block: "nearest" });
  });
  document.getElementById("btn-quit").addEventListener("click", function () {
    endRound(RANTAI_STATE, function () { render(RANTAI_STATE); });
  });
  document.getElementById("guess-form").addEventListener("submit", onGuessSubmit);
  // Enter di kolom kata mengirim tebakan secara eksplisit, jadi permainan
  // tidak bergantung pada implicit submission form di tiap browser.
  document.getElementById("guess-input").addEventListener("keydown", function (event) {
    if (event.key === "Enter") onGuessSubmit(event);
  });
  wireShortcut();
  render(RANTAI_STATE);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", wireUp);
} else {
  wireUp();
}
