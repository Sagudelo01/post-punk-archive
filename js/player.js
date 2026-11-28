/* Post-Punk Archive - Music Player
   Drives a real YouTube IFrame player: transport, volume, time-left,
   random, shuffle and repeat. No audio is hosted; artwork is generated
   as SVG so no copyrighted covers are used. */

(function () {
  "use strict";

  // mbid = MusicBrainz release-group id (verified) for the Cover Art Archive front image.
  var TRACKS = [
    { artist: "Joy Division",              song: "Disorder",                id: "5BIElTtN6Fs", album: "Unknown Pleasures",   mbid: "42352def-1aab-3000-b548-895ebd869cb6" },
    { artist: "Joy Division",              song: "Love Will Tear Us Apart", id: "zuuObGsB0No", album: "Love Will Tear Us Apart", mbid: "" },
    { artist: "Siouxsie and the Banshees", song: "Spellbound",             id: "TjvvK-Rj0WI", album: "Juju",                mbid: "844bfb05-2b51-35e2-8063-1c8e6746c781" },
    { artist: "Siouxsie and the Banshees", song: "Cities in Dust",         id: "wsOHvP1XnRg", album: "Tinderbox",           mbid: "9575d8eb-3d5f-4028-af88-0492e17b4898" },
    { artist: "The Cure",                  song: "A Forest",               id: "xik-y0xlpZ0", album: "Seventeen Seconds",   mbid: "7cd31244-186e-36bb-966f-fd6a90c0832c" },
    { artist: "The Cure",                  song: "Boys Don't Cry",         id: "9GkVhgIeGJQ", album: "Boys Don't Cry",      mbid: "1e4d6dba-761f-3d5d-9048-a0188b818297" },
    { artist: "Bauhaus",                   song: "Bela Lugosi's Dead",     id: "OMOKpcY12jI", album: "Bela Lugosi's Dead",  mbid: "060dec0e-1553-36a7-a5f2-789dc91fec92" },
    { artist: "Gang of Four",              song: "Damaged Goods",          id: "fRjsBh_R3TQ", album: "Entertainment!",      mbid: "d0493944-992b-3534-9174-8320c1879837" },
    { artist: "Wire",                      song: "Three Girl Rhumba",      id: "ctpzzTR15yo", album: "Pink Flag",           mbid: "9facb8b5-4b02-3f28-9f4a-61cb9b8fd7aa" },
    { artist: "Talking Heads",             song: "Psycho Killer",          id: "CJ54eImz88w", album: "Talking Heads: 77",   mbid: "d99084ee-de04-3ba1-8203-5f1a7e5355ee" },
    { artist: "Talking Heads",             song: "Once in a Lifetime",     id: "5IsSpAOD6K8", album: "Remain in Light",     mbid: "f6b1b900-6108-32f0-abbd-2855af9151eb" },
    { artist: "Echo & the Bunnymen",       song: "The Killing Moon",       id: "LWz0JC7afNQ", album: "Ocean Rain",          mbid: "ecbe6d07-c2e4-37fe-9a99-8484dd7f9a20" },
    { artist: "The Fall",                  song: "Totally Wired",          id: "R26AwWdQyHU", album: "Totally Wired",       mbid: "27fb4a9e-c803-358f-9115-cda4201ee718" },
    { artist: "Television",                song: "Marquee Moon",           id: "g4myghLPLZc", album: "Marquee Moon",        mbid: "2b9f99d8-becf-3fc3-86a6-2bdd4cef93fe" },
    { artist: "Public Image Ltd",          song: "Public Image",           id: "rIAZ8unRm2c", album: "First Issue",         mbid: "1a3d0d0c-38bd-3662-9e27-e507fc949aa6" },
    { artist: "Magazine",                  song: "Shot by Both Sides",     id: "Qu3R-H5on1s", album: "Real Life",           mbid: "5ef7ef5c-f9aa-3800-9f55-ec58130846ba" },
    { artist: "The Sound",                 song: "Sense of Purpose",       id: "p1s3ugUIlBw", album: "From the Lion's Mouth", mbid: "c74f181f-7a50-4fc1-8a2d-a98d3bb0b233" },
    { artist: "New Order",                 song: "Ceremony",               id: "kkASIx9Xk6s", album: "Ceremony",            mbid: "35470266-c5d2-444e-9728-97ce46578c35" },
    { artist: "Killing Joke",              song: "Love Like Blood",        id: "TnpwuRlXbhk", album: "Night Time",          mbid: "11851270-b38e-3d60-a3ae-972a1e98d326" },
    { artist: "The Psychedelic Furs",      song: "Love My Way",            id: "LGD9i718kBU", album: "Forever Now",         mbid: "3e57a062-8b5f-33b2-9ea5-694976da9d7d" },
    { artist: "Sisters of Mercy",          song: "Temple of Love",         id: "Mj0BnjKJGCQ", album: "Temple of Love",      mbid: "e2d487e5-eb52-38c4-9471-44ab57580f9f" }
  ];

  var order = TRACKS.map(function (_, i) { return i; }); // playback order (shuffle reorders this)
  var pos = 0;              // index within `order`
  var player = null;
  var ready = false;
  var isPlaying = false;
  var randomOn = false;
  var repeatMode = 0;       // 0 off, 1 all, 2 one
  var ticker = null;
  var pendingVolume = 80;

  var el = {};
  function $(id) { return document.getElementById(id); }

  document.addEventListener("DOMContentLoaded", function () {
    el.list      = $("trackList");
    el.play      = $("btnPlay");
    el.prev      = $("btnPrev");
    el.next      = $("btnNext");
    el.random    = $("btnRandom");
    el.shuffle   = $("btnShuffle");
    el.repeat    = $("btnRepeat");
    el.volume    = $("volume");
    el.volVal    = $("volVal");
    el.timeLeft  = $("timeLeft");
    el.progress  = $("progress");
    el.fill      = $("progressFill");
    el.handle    = $("progressHandle");
    el.now       = $("nowPlaying");
    el.jewel     = $("jewelCover");
    el.cdSlot    = $("cdSlot");
    el.cdDisc    = $("cdDisc");
    el.mask      = $("videoMask");
    el.main      = $("playerMain");
    el.hideList  = $("btnHideList");
    el.hideArt   = $("btnHideArt");

    renderList();
    updateCover(TRACKS[order[pos]]);
    bind();
    bindProgress();
  });

  function currentTrack() { return TRACKS[order[pos]]; }

  function renderList() {
    el.list.innerHTML = "";
    order.forEach(function (trackIndex, i) {
      var t = TRACKS[trackIndex];
      var li = document.createElement("li");
      li.className = "player__track" + (i === pos ? " is-playing" : "");
      li.innerHTML =
        '<span class="player__track-song">' + t.song + "</span>" +
        '<span class="player__track-artist">' + t.artist + "</span>";
      li.addEventListener("click", function () { selectAt(i, true); });
      el.list.appendChild(li);
    });
  }

  function markActive() {
    var items = el.list.children;
    for (var i = 0; i < items.length; i++) {
      items[i].classList.toggle("is-playing", i === pos);
    }
    var active = items[pos];
    if (active && active.scrollIntoView) {
      active.scrollIntoView({ block: "nearest" });
    }
  }

  /* ---------- Album cover: Cover Art Archive, then iTunes, then gradient ----------
     Images are linked from their sources, never hosted here. Covers belong to
     their respective artists and labels. */
  var CAA = "https://coverartarchive.org/release-group/";
  var coverToken = 0;

  function caaUrl(mbid, size) { return CAA + mbid + "/front-" + size; }

  function updateCover(t) {
    var token = ++coverToken;
    el.jewel.innerHTML = "";
    var img = document.createElement("img");
    img.className = "cover-img";
    img.loading = "lazy";
    img.decoding = "async";
    img.alt = t.song + " — " + t.artist + " album cover";
    el.jewel.appendChild(img);

    if (t.mbid) {
      img.onerror = function () { img.onerror = null; loadItunes(img, t, token); };
      img.src = caaUrl(t.mbid, "1200");
      img.srcset = caaUrl(t.mbid, "500") + " 500w, " + caaUrl(t.mbid, "1200") + " 1200w";
      img.sizes = "(max-width: 720px) 190px, 210px";
    } else {
      loadItunes(img, t, token);
    }
  }

  function loadItunes(img, t, token) {
    img.removeAttribute("srcset");
    img.removeAttribute("sizes");
    var q = encodeURIComponent(t.artist + " " + t.album);
    fetch("https://itunes.apple.com/search?term=" + q + "&entity=album&limit=1")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (token !== coverToken) { return; }
        var hit = (d.results || [])[0];
        if (hit && hit.artworkUrl100) {
          img.onerror = function () { img.onerror = null; gradientCover(t, token); };
          img.src = hit.artworkUrl100.replace("100x100", "600x600");
        } else {
          gradientCover(t, token);
        }
      })
      .catch(function () { gradientCover(t, token); });
  }

  function gradientCover(t, token) {
    if (token !== coverToken) { return; }
    var seed = 0;
    for (var i = 0; i < t.artist.length; i++) { seed += t.artist.charCodeAt(i); }
    var gx = 18 + (seed % 60);
    var gy = 16 + (seed % 40);
    var bg = "bg" + (seed % 997);
    var gl = "gl" + (seed % 997);
    el.jewel.innerHTML =
      '<svg class="cover-gradient" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">' +
        '<defs>' +
          '<linearGradient id="' + bg + '" x1="0" y1="0" x2="0" y2="1">' +
            '<stop offset="0%" stop-color="var(--panel-top)"/>' +
            '<stop offset="100%" stop-color="var(--panel-bottom)"/>' +
          '</linearGradient>' +
          '<radialGradient id="' + gl + '" cx="' + gx + '%" cy="' + gy + '%" r="85%">' +
            '<stop offset="0%" stop-color="var(--accent)" stop-opacity="0.55"/>' +
            '<stop offset="55%" stop-color="var(--accent-deep)" stop-opacity="0.12"/>' +
            '<stop offset="100%" stop-color="var(--accent-deep)" stop-opacity="0"/>' +
          '</radialGradient>' +
        '</defs>' +
        '<rect width="300" height="300" fill="#0c0e12"/>' +
        '<rect width="300" height="300" fill="url(#' + bg + ')"/>' +
        '<rect width="300" height="300" fill="url(#' + gl + ')"/>' +
        '<rect width="300" height="128" fill="rgba(255,255,255,0.06)"/>' +
        '<circle cx="150" cy="150" r="88" fill="none" stroke="var(--accent)" stroke-width="3" opacity="0.5"/>' +
        '<circle cx="150" cy="150" r="34" fill="none" stroke="var(--accent-2)" stroke-width="2" opacity="0.65"/>' +
      '</svg>';
  }

  function preloadNext() {
    var next = TRACKS[order[(pos + 1) % order.length]];
    if (next && next.mbid) { new Image().src = caaUrl(next.mbid, "1200"); }
  }

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- CD slide and spin (transform/opacity only) ---------- */
  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var spin = { angle: 0, speed: 0, target: 0, raf: null, last: 0, max: 360 / 3.5 };

  function spinFrame(ts) {
    if (!spin.last) { spin.last = ts; }
    var dt = Math.min(0.05, (ts - spin.last) / 1000);
    spin.last = ts;
    spin.speed += (spin.target - spin.speed) * Math.min(1, dt * 3);
    spin.angle = (spin.angle + spin.speed * dt) % 360;
    el.cdDisc.style.transform = "rotate(" + spin.angle.toFixed(2) + "deg)";
    if (spin.target > 0 || spin.speed > 0.5) {
      spin.raf = requestAnimationFrame(spinFrame);
    } else {
      spin.speed = 0; spin.raf = null; spin.last = 0;
    }
  }
  function startSpin() {
    if (reduceMotion) { return; }
    spin.target = spin.max;
    if (!spin.raf) { spin.last = 0; spin.raf = requestAnimationFrame(spinFrame); }
  }
  function stopSpin() { spin.target = 0; }

  function slideOut() { el.cdSlot.classList.add("is-out"); }
  function slideIn() { el.cdSlot.classList.remove("is-out"); }

  /* ---------- Controls ---------- */
  function bind() {
    el.play.addEventListener("click", togglePlay);
    el.prev.addEventListener("click", function () { step(-1, true); });
    el.next.addEventListener("click", function () { step(1, true); });

    el.random.addEventListener("click", function () {
      randomOn = !randomOn;
      el.random.classList.toggle("is-on", randomOn);
    });

    el.shuffle.addEventListener("click", function () {
      var active = order[pos];
      for (var i = order.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
      }
      pos = order.indexOf(active);
      el.shuffle.classList.add("is-on");
      setTimeout(function () { el.shuffle.classList.remove("is-on"); }, 300);
      renderList();
    });

    el.repeat.addEventListener("click", function () {
      repeatMode = (repeatMode + 1) % 3;
      el.repeat.classList.toggle("is-on", repeatMode !== 0);
      el.repeat.querySelector(".repeat-one").hidden = repeatMode !== 2;
      el.repeat.title = ["Repeat off", "Repeat all", "Repeat one"][repeatMode];
    });

    el.volume.addEventListener("input", function () {
      pendingVolume = parseInt(el.volume.value, 10);
      el.volVal.textContent = pendingVolume;
      if (ready) { player.setVolume(pendingVolume); }
    });

    el.hideList.addEventListener("click", function () {
      var hidden = el.main.classList.toggle("list-hidden");
      el.hideList.textContent = hidden ? "Show Sidebar" : "Hide Sidebar";
    });
    el.hideArt.addEventListener("click", function () {
      var hidden = el.main.classList.toggle("art-hidden");
      el.hideArt.textContent = hidden ? "Show Artwork" : "Hide Artwork";
    });
  }

  function selectAt(i, autoplay) {
    pos = i;
    markActive();
    var t = currentTrack();
    el.now.textContent = t.song + " — " + t.artist;
    // CD retracts into the case, the cover swaps, then play slides it back out
    slideIn();
    stopSpin();
    setTimeout(function () { updateCover(t); }, reduceMotion ? 0 : 320);
    preloadNext();
    if (ready) {
      player.loadVideoById(t.id);
      if (!autoplay) { player.pauseVideo(); }
      el.mask.classList.add("is-hidden");
    }
  }

  function step(dir, manual) {
    if (randomOn && dir > 0 && !manual) {
      pos = Math.floor(Math.random() * order.length);
    } else {
      pos = (pos + dir + order.length) % order.length;
    }
    selectAt(pos, true);
  }

  function togglePlay() {
    if (!ready) { return; }
    var state = player.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
      player.pauseVideo();
    } else {
      if (el.mask) { el.mask.classList.add("is-hidden"); }
      player.playVideo();
    }
  }

  function setPlayIcon(playing) {
    isPlaying = playing;
    el.play.classList.toggle("is-playing", playing);
    el.play.title = playing ? "Pause" : "Play";
    el.play.setAttribute("aria-label", playing ? "Pause" : "Play");
  }

  function format(sec) {
    if (!sec || sec < 0 || isNaN(sec)) { return "0:00"; }
    var m = Math.floor(sec / 60);
    var s = Math.floor(sec % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }

  function paintProgress(frac, dur) {
    var pct = Math.max(0, Math.min(1, frac)) * 100;
    el.fill.style.width = pct + "%";
    el.handle.style.left = pct + "%";
    el.progress.setAttribute("aria-valuenow", Math.round(pct));
    if (dur) { el.progress.setAttribute("aria-valuetext", format(dur * frac) + " of " + format(dur)); }
  }

  function startTicker() {
    stopTicker();
    ticker = setInterval(function () {
      if (!ready || dragging) { return; }
      var dur = player.getDuration();
      var cur = player.getCurrentTime();
      el.timeLeft.textContent = format(dur - cur);
      paintProgress(dur ? cur / dur : 0, dur);
    }, 250);
  }
  function stopTicker() { if (ticker) { clearInterval(ticker); ticker = null; } }

  /* ---------- Interactive seek bar (mouse, touch, keyboard) ---------- */
  var dragging = false;

  function fracFromEvent(e) {
    var r = el.progress.getBoundingClientRect();
    var x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left;
    return Math.max(0, Math.min(1, x / r.width));
  }

  function previewSeek(frac) {
    var dur = ready ? player.getDuration() : 0;
    paintProgress(frac, dur);
    if (dur) { el.timeLeft.textContent = format(dur * (1 - frac)); }
  }

  function commitSeek(frac) {
    if (!ready) { return; }
    var dur = player.getDuration();
    if (dur) { player.seekTo(dur * frac, true); }
  }

  function bindProgress() {
    el.progress.addEventListener("pointerdown", function (e) {
      dragging = true;
      try { el.progress.setPointerCapture(e.pointerId); } catch (err) {}
      el.progress.classList.add("is-dragging");
      previewSeek(fracFromEvent(e));
    });
    el.progress.addEventListener("pointermove", function (e) {
      if (dragging) { previewSeek(fracFromEvent(e)); }
    });
    function end(e) {
      if (!dragging) { return; }
      dragging = false;
      el.progress.classList.remove("is-dragging");
      commitSeek(fracFromEvent(e));
    }
    el.progress.addEventListener("pointerup", end);
    el.progress.addEventListener("pointercancel", function () { dragging = false; el.progress.classList.remove("is-dragging"); });

    el.progress.addEventListener("keydown", function (e) {
      if (!ready) { return; }
      var dur = player.getDuration();
      if (!dur) { return; }
      var cur = player.getCurrentTime();
      if (e.key === "ArrowRight") { cur = Math.min(dur, cur + 5); }
      else if (e.key === "ArrowLeft") { cur = Math.max(0, cur - 5); }
      else if (e.key === "Home") { cur = 0; }
      else if (e.key === "End") { cur = dur; }
      else { return; }
      e.preventDefault();
      player.seekTo(cur, true);
      el.timeLeft.textContent = format(dur - cur);
      paintProgress(cur / dur, dur);
    });
  }

  /* ---------- YouTube IFrame API ---------- */
  window.onYouTubeIframeAPIReady = function () {
    player = new YT.Player("ytFrame", {
      width: "100%",
      height: "100%",
      videoId: currentTrack().id,
      playerVars: { rel: 0, modestbranding: 1, playsinline: 1 },
      events: {
        onReady: function () {
          ready = true;
          player.setVolume(pendingVolume);
          var t = currentTrack();
          el.now.textContent = t.song + " — " + t.artist;
        },
        onStateChange: onState,
        onError: function () { step(1, false); }
      }
    });
  };

  function onState(e) {
    if (e.data === YT.PlayerState.PLAYING) {
      setPlayIcon(true);
      startTicker();
      slideOut();
      startSpin();
      if (el.mask) { el.mask.classList.add("is-hidden"); }
    } else if (e.data === YT.PlayerState.PAUSED) {
      setPlayIcon(false);
      stopSpin();
    } else if (e.data === YT.PlayerState.ENDED) {
      setPlayIcon(false);
      stopSpin();
      if (repeatMode === 2) {
        player.seekTo(0); player.playVideo();
      } else if (repeatMode === 1 && pos === order.length - 1 && !randomOn) {
        selectAt(0, true);
      } else if (pos === order.length - 1 && !randomOn && repeatMode === 0) {
        stopTicker();
      } else {
        step(1, false);
      }
    }
  }
})();
