// Staging screenshot: ?shot=start|play|combo|end (dengan &seed=1).
// Membekukan satu keadaan permainan yang sudah jadi, lalu menaikkan
// window.__shotReady agar driver screenshot tahu kapan memotret.
// Bukan bagian dari permainan normal: tanpa ?shot=, file ini diam.

(function () {
  var params = new URLSearchParams(window.location.search);
  var shot = params.get("shot");
  if (!shot) return;

  // Rantai contoh yang sah, dipakai staging play/combo/end.
  // Tiap kata sudah dicek: huruf awalnya = huruf akhir kata sebelumnya.
  var PLAY_CHAIN = ["kucing", "gajah", "harimau", "ular"];
  var COMBO_CHAIN = ["sate", "elang", "goreng", "gajah", "harimau", "ular", "rusa"];

  function stageChain(state, words, secondsLeft) {
    startRound(state, function () {}, function () {});
    words.forEach(function (word) { submitWord(state, word); });
    stopTimer(state);
    state.timeLeft = secondsLeft;
    // Feedback dibiarkan seperti yang dihitung submitWord untuk kata terakhir,
    // supaya angka di screenshot sama dengan skor yang tampil.
    render(state);
  }

  function stage() {
    var state = window.RANTAI_STATE;
    if (!state) return;
    if (shot === "start") {
      state.screen = "start";
      document.getElementById("howto").hidden = false;
      render(state);
    } else if (shot === "play") {
      stageChain(state, PLAY_CHAIN, 47);
    } else if (shot === "combo") {
      stageChain(state, COMBO_CHAIN, 32);
    } else if (shot === "end") {
      stageChain(state, COMBO_CHAIN, 0);
      endRound(state, function () {});
      render(state);
    }
    window.__shotReady = true;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", stage);
  } else {
    stage();
  }
})();
