/* Post-Punk Archive - interface behaviour
   Section switching, theme cycling, generated UI sounds and the mobile menu. */

(function () {
  "use strict";

  var navButtons = Array.prototype.slice.call(document.querySelectorAll(".nav-btn"));
  var sections   = Array.prototype.slice.call(document.querySelectorAll(".section"));
  var statusLabel = document.getElementById("statusLabel");
  var sidebar    = document.getElementById("sidebar");
  var menuToggle = document.getElementById("menuToggle");

  /* ---------- Section navigation (no reloads) ---------- */
  function showSection(name, label) {
    navButtons.forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.section === name);
    });
    sections.forEach(function (sec) {
      sec.classList.toggle("is-active", sec.dataset.panel === name);
    });
    if (statusLabel && label) { statusLabel.textContent = label; }
    closeMenu();
  }

  navButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      playClick();
      var label = btn.querySelector(".nav-btn__text").textContent;
      showSection(btn.dataset.section, label);
    });
  });

  /* ---------- Themes ---------- */
  var themes = ["crimson", "aqua", "amber"];
  var themeIndex = 0;
  var themesBtn = document.getElementById("themesBtn");

  themesBtn.addEventListener("click", function () {
    playClick();
    themeIndex = (themeIndex + 1) % themes.length;
    document.documentElement.setAttribute("data-theme", themes[themeIndex]);
  });

  /* ---------- Generated UI sounds (WebAudio, no files) ---------- */
  var soundsOn = false;
  var audioCtx = null;
  var soundsBtn = document.getElementById("soundsBtn");

  function ensureCtx() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) { audioCtx = new Ctx(); }
    }
    if (audioCtx && audioCtx.state === "suspended") { audioCtx.resume(); }
    return audioCtx;
  }

  function playClick() {
    if (!soundsOn) { return; }
    var ctx = ensureCtx();
    if (!ctx) { return; }
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.12);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.13);
  }

  soundsBtn.addEventListener("click", function () {
    soundsOn = !soundsOn;
    soundsBtn.classList.toggle("is-off", !soundsOn);
    soundsBtn.setAttribute("aria-pressed", String(soundsOn));
    soundsBtn.querySelector(".action-btn__text").textContent = soundsOn ? "Sounds On" : "Sounds Off";
    if (soundsOn) { ensureCtx(); playClick(); }
  });
  soundsBtn.classList.add("is-off");

  /* ---------- Mobile menu ---------- */
  function closeMenu() {
    sidebar.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", function () {
    var open = sidebar.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
})();
