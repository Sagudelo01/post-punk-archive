/* Post-Punk Archive - content data and rendering
   Bands, albums, facts and genres, plus the search/filter toolbar,
   the localStorage guestbook and the local visit counter.
   Facts are drawn from well-documented discographies; anything
   uncertain was left out rather than guessed. */

(function () {
  "use strict";

  /* ---------- Data ---------- */
  var BANDS = [
    { name: "Television", origin: "New York City, USA", years: "1973-1978", genres: ["post-punk", "art-punk"], albums: "Marquee Moon (1977)",
      why: "Twin-guitar interplay between Tom Verlaine and Richard Lloyd turned punk's speed into long, luminous improvisation and set a template for guitar-led post-punk." },
    { name: "Pere Ubu", origin: "Cleveland, USA", years: "1975-present", genres: ["post-punk", "art-punk"], albums: "The Modern Dance (1978)",
      why: "David Thomas called it avant-garage: industrial noise, synthesizers and midwestern dread years before the term post-punk was common." },
    { name: "Wire", origin: "London, England", years: "1976-present", genres: ["post-punk", "art-punk"], albums: "Pink Flag (1977), Chairs Missing (1978), 154 (1979)",
      why: "Three albums in three years took them from minimalist punk to abstract art-rock, influencing hardcore, Britpop and everything between." },
    { name: "Talking Heads", origin: "New York City, USA", years: "1975-1991", genres: ["post-punk", "new-wave", "art-rock"], albums: "Talking Heads: 77 (1977), Remain in Light (1980)",
      why: "David Byrne's nervy art-school pop grew into funk and African polyrhythm, making the band one of the most adventurous of the era." },
    { name: "Gang of Four", origin: "Leeds, England", years: "1976-present", genres: ["post-punk", "dance-punk"], albums: "Entertainment! (1979)",
      why: "Scratchy, danceable funk welded to Marxist lyrics; a direct line runs from them to the dance-punk revival of the 2000s." },
    { name: "Magazine", origin: "Manchester, England", years: "1977-1981", genres: ["post-punk"], albums: "Real Life (1978)",
      why: "Howard Devoto left Buzzcocks to build cerebral, keyboard-driven songs that gave post-punk its first real sense of grandeur." },
    { name: "Devo", origin: "Akron, USA", years: "1973-present", genres: ["new-wave", "post-punk"], albums: "Q: Are We Not Men? (1978)",
      why: "Their theory of de-evolution came with jerky rhythms and matching uniforms, proving the new wave could be funny and unsettling at once." },
    { name: "Joy Division", origin: "Manchester, England", years: "1976-1980", genres: ["post-punk", "gothic-rock"], albums: "Unknown Pleasures (1979), Closer (1980)",
      why: "Ian Curtis's baritone and Martin Hannett's cavernous production created the bleak, spacious sound that defines post-punk to many listeners." },
    { name: "Public Image Ltd", origin: "London, England", years: "1978-present", genres: ["post-punk", "dub"], albums: "Metal Box (1979)",
      why: "John Lydon followed the Sex Pistols with dub basslines and abrasive textures, rejecting rock form more completely than almost anyone." },
    { name: "Siouxsie and the Banshees", origin: "London, England", years: "1976-1996", genres: ["post-punk", "gothic-rock"], albums: "The Scream (1978), Juju (1981)",
      why: "Siouxsie Sioux carried punk toward goth with icy, tribal drama and became one of the era's defining front figures." },
    { name: "The Cure", origin: "Crawley, England", years: "1976-present", genres: ["post-punk", "gothic-rock"], albums: "Seventeen Seconds (1980), Pornography (1982), Disintegration (1989)",
      why: "Robert Smith moved from stark post-punk to lush gloom and then to stadium-sized melancholy without ever fully leaving the shadows." },
    { name: "Bauhaus", origin: "Northampton, England", years: "1978-1983", genres: ["gothic-rock", "post-punk"], albums: "In the Flat Field (1980), Mask (1981)",
      why: "The nine-minute single Bela Lugosi's Dead is often cited as the first gothic rock record, and the look came with it." },
    { name: "The Fall", origin: "Manchester, England", years: "1976-2018", genres: ["post-punk"], albums: "Hex Enduction Hour (1982), This Nation's Saving Grace (1985)",
      why: "Mark E. Smith ran dozens of line-ups through four decades of repetitive, acidic garage-punk that never stopped being contrary." },
    { name: "Echo & the Bunnymen", origin: "Liverpool, England", years: "1978-present", genres: ["post-punk"], albums: "Crocodiles (1980), Ocean Rain (1984)",
      why: "Anthemic and psychedelic, they gave post-punk a romantic widescreen streak that peaked with The Killing Moon." },
    { name: "The Sound", origin: "London, England", years: "1979-1988", genres: ["post-punk"], albums: "Jeopardy (1980), From the Lion's Mouth (1981)",
      why: "Adrian Borland wrote some of the most emotionally direct songs of the scene; commercial neglect never dimmed their reputation among fans." },
    { name: "A Certain Ratio", origin: "Manchester, England", years: "1977-present", genres: ["post-punk", "dance-punk"], albums: "To Each... (1981)",
      why: "Factory Records' funk experiment folded Latin percussion and dancefloor rhythm into post-punk well ahead of its time." },
    { name: "Killing Joke", origin: "London, England", years: "1978-present", genres: ["post-punk", "industrial"], albums: "Killing Joke (1980)",
      why: "Heavy, tribal and apocalyptic, they bridged post-punk and industrial and were openly cited by later metal and grunge bands." },
    { name: "The Birthday Party", origin: "Melbourne, Australia", years: "1978-1983", genres: ["post-punk", "gothic-rock"], albums: "Junkyard (1982)",
      why: "Nick Cave's first major band played violent, bluesy chaos that pushed post-punk to its most unhinged edge." },
    { name: "Mission of Burma", origin: "Boston, USA", years: "1979-1983", genres: ["post-punk", "art-punk"], albums: "Vs. (1982)",
      why: "Tape loops and sheer volume made them a cornerstone of American post-punk and a stated influence on alternative rock." },
    { name: "The Psychedelic Furs", origin: "London, England", years: "1977-present", genres: ["post-punk", "new-wave"], albums: "Talk Talk Talk (1981)",
      why: "Richard Butler's rasp over saxophone and wiry guitars gave the band a hit in Pretty in Pink and a lasting new-wave profile." },
    { name: "New Order", origin: "Manchester, England", years: "1980-present", genres: ["post-punk", "new-wave", "dance-punk"], albums: "Power, Corruption & Lies (1983), Technique (1989)",
      why: "Out of Joy Division they fused guitars with sequencers and dancefloor electronics, shaping how post-punk met club culture." },
    { name: "The Chameleons", origin: "Manchester, England", years: "1981-1987", genres: ["post-punk"], albums: "Script of the Bridge (1983)",
      why: "Chiming, layered guitars gave them a cult following and a clear influence on later British indie and shoegaze." },
    { name: "The Sisters of Mercy", origin: "Leeds, England", years: "1980-present", genres: ["gothic-rock"], albums: "First and Last and Always (1985)",
      why: "Andrew Eldritch's drum machine and baritone helped turn the goth-rock template into something colder and more theatrical." },
    { name: "The Smiths", origin: "Manchester, England", years: "1982-1987", genres: ["indie-rock", "post-punk"], albums: "The Smiths (1984), The Queen Is Dead (1986)",
      why: "Johnny Marr's jangle and Morrissey's words grew out of post-punk into the blueprint for British indie rock." },
    { name: "Cocteau Twins", origin: "Grangemouth, Scotland", years: "1979-1997", genres: ["dream-pop", "shoegaze"], albums: "Treasure (1984), Heaven or Las Vegas (1990)",
      why: "Elizabeth Fraser's wordless voice over washed guitars made them 4AD's defining act and a direct ancestor of shoegaze and dream pop." }
  ];

  var ALBUMS = [
    { title: "Marquee Moon", artist: "Television", year: 1977, label: "Elektra" },
    { title: "Pink Flag", artist: "Wire", year: 1977, label: "Harvest" },
    { title: "Talking Heads: 77", artist: "Talking Heads", year: 1977, label: "Sire" },
    { title: "The Modern Dance", artist: "Pere Ubu", year: 1978, label: "Blank Records" },
    { title: "Real Life", artist: "Magazine", year: 1978, label: "Virgin" },
    { title: "Chairs Missing", artist: "Wire", year: 1978, label: "Harvest" },
    { title: "Q: Are We Not Men? A: We Are Devo!", artist: "Devo", year: 1978, label: "Warner Bros." },
    { title: "Unknown Pleasures", artist: "Joy Division", year: 1979, label: "Factory" },
    { title: "Entertainment!", artist: "Gang of Four", year: 1979, label: "EMI" },
    { title: "Metal Box", artist: "Public Image Ltd", year: 1979, label: "Virgin" },
    { title: "154", artist: "Wire", year: 1979, label: "Harvest" },
    { title: "Fear of Music", artist: "Talking Heads", year: 1979, label: "Sire" },
    { title: "The B-52's", artist: "The B-52's", year: 1979, label: "Warner Bros." },
    { title: "Drums and Wires", artist: "XTC", year: 1979, label: "Virgin" },
    { title: "Crocodiles", artist: "Echo & the Bunnymen", year: 1980, label: "Korova" },
    { title: "Closer", artist: "Joy Division", year: 1980, label: "Factory" },
    { title: "Remain in Light", artist: "Talking Heads", year: 1980, label: "Sire" },
    { title: "In the Flat Field", artist: "Bauhaus", year: 1980, label: "4AD" },
    { title: "Killing Joke", artist: "Killing Joke", year: 1980, label: "E.G. / Malicious Damage" },
    { title: "Seventeen Seconds", artist: "The Cure", year: 1980, label: "Fiction" },
    { title: "Jeopardy", artist: "The Sound", year: 1980, label: "Korova" },
    { title: "Juju", artist: "Siouxsie and the Banshees", year: 1981, label: "Polydor" },
    { title: "Mask", artist: "Bauhaus", year: 1981, label: "Beggars Banquet" },
    { title: "Talk Talk Talk", artist: "The Psychedelic Furs", year: 1981, label: "CBS" },
    { title: "Movement", artist: "New Order", year: 1981, label: "Factory" },
    { title: "To Each...", artist: "A Certain Ratio", year: 1981, label: "Factory" },
    { title: "From the Lion's Mouth", artist: "The Sound", year: 1981, label: "Korova" },
    { title: "Pornography", artist: "The Cure", year: 1982, label: "Fiction" },
    { title: "Hex Enduction Hour", artist: "The Fall", year: 1982, label: "Kamera" },
    { title: "Junkyard", artist: "The Birthday Party", year: 1982, label: "4AD" },
    { title: "Vs.", artist: "Mission of Burma", year: 1982, label: "Ace of Hearts" },
    { title: "Power, Corruption & Lies", artist: "New Order", year: 1983, label: "Factory" },
    { title: "Script of the Bridge", artist: "The Chameleons", year: 1983, label: "Statik" },
    { title: "Ocean Rain", artist: "Echo & the Bunnymen", year: 1984, label: "Korova" },
    { title: "Treasure", artist: "Cocteau Twins", year: 1984, label: "4AD" },
    { title: "The Smiths", artist: "The Smiths", year: 1984, label: "Rough Trade" },
    { title: "First and Last and Always", artist: "The Sisters of Mercy", year: 1985, label: "Merciful Release / WEA" },
    { title: "This Nation's Saving Grace", artist: "The Fall", year: 1985, label: "Beggars Banquet" },
    { title: "The Queen Is Dead", artist: "The Smiths", year: 1986, label: "Rough Trade" },
    { title: "Heaven or Las Vegas", artist: "Cocteau Twins", year: 1990, label: "4AD" }
  ];

  var FACTS = [
    "The term post-punk was used by the British music press from around 1977 to describe bands moving past punk's three-chord rules.",
    "The cover of Unknown Pleasures shows radio waves from pulsar CP 1919, first plotted by astronomer Jocelyn Bell Burnell's team.",
    "Peter Saville, Factory Records' designer, left the catalogue number off the Unknown Pleasures sleeve on purpose.",
    "Factory Records gave catalogue numbers to almost everything, including the Hacienda club (FAC 51) and a lawsuit.",
    "Joy Division became New Order after Ian Curtis died in May 1980, keeping three of the four members.",
    "New Order's Blue Monday is often called the best-selling 12-inch single of all time.",
    "Bauhaus recorded Bela Lugosi's Dead in a single take during their first proper studio session.",
    "The Cure's Robert Smith briefly played guitar live for Siouxsie and the Banshees in 1979.",
    "Gang of Four's Andy Gill later produced the first Red Hot Chili Peppers album.",
    "Wire's first album Pink Flag has 21 songs in about 35 minutes, several under a minute long.",
    "Talking Heads met at the Rhode Island School of Design before moving to New York.",
    "Brian Eno produced three Talking Heads albums and co-wrote much of Remain in Light.",
    "Public Image Ltd's Metal Box was first issued as three 12-inch discs inside a round film canister.",
    "The Hacienda in Manchester was funded largely by New Order and Factory, and lost money for years.",
    "Siouxsie Sioux was part of the Bromley Contingent, early followers of the Sex Pistols.",
    "The Sisters of Mercy used a drum machine the band nicknamed Doktor Avalanche.",
    "4AD's house style, shaped by designers 23 Envelope, became as recognizable as the music.",
    "Cocteau Twins singer Elizabeth Fraser often sang in invented, wordless syllables.",
    "The Fall released more than 30 studio albums, with Mark E. Smith the only constant member.",
    "John Peel championed The Fall for decades and called them his favourite band.",
    "Mission of Burma had to stop touring in 1983 partly because of guitarist Roger Miller's tinnitus.",
    "The Birthday Party moved from Melbourne to London in 1980 looking for a bigger audience.",
    "Nick Cave formed the Bad Seeds right after the Birthday Party split.",
    "Echo & the Bunnymen used a drum machine called Echo before hiring a human drummer.",
    "The cover of Joy Division's Closer is a photograph of a tomb in Genoa's Staglieno cemetery.",
    "Devo's red energy-dome hats first appeared on the Freedom of Choice tour in 1980.",
    "Rough Trade began as a London record shop before becoming a label and distributor.",
    "The Smiths never released a standalone music video for most of their singles by choice.",
    "Joy Division were briefly called Warsaw, after a Bowie song, before a name clash forced the change.",
    "Martin Hannett spent part of the Unknown Pleasures budget on then-new digital delay units.",
    "Killing Joke's Jaz Coleman briefly moved to Iceland in 1982, convinced of an approaching apocalypse.",
    "The word goth was applied to Joy Division by their manager and the press before it named a whole scene."
  ];

  var GENRES = [
    { name: "Post-Punk", tag: "post-punk", desc: "The broad reaction to punk from 1977 onward: angular guitars, prominent bass, dub and funk rhythms and an art-school openness to noise and electronics.",
      bands: "Joy Division, Wire, Gang of Four, Public Image Ltd, The Fall, Mission of Burma" },
    { name: "Gothic Rock", tag: "gothic-rock", desc: "A darker, more theatrical branch with cavernous reverb, minor keys and a distinct visual style of black clothing and pale make-up.",
      bands: "Bauhaus, Siouxsie and the Banshees, The Sisters of Mercy, early Cure" },
    { name: "New Wave", tag: "new-wave", desc: "The poppier, more commercial side of the same moment: synthesizers, clean production and hooks aimed at radio and MTV.",
      bands: "Talking Heads, Devo, The Psychedelic Furs, The B-52's" },
    { name: "Dark Wave", tag: "dark-wave", desc: "A colder, often synth-led continuation of post-punk and goth across Europe, trading guitars for brooding electronics.",
      bands: "Clan of Xymox, The Sound, later Cure" },
    { name: "Coldwave", tag: "coldwave", desc: "Mostly French and Belgian, minimal and icy, built on cheap synths and drum machines with a detached vocal delivery.",
      bands: "Marquis de Sade, Trisomie 21, KaS Product" },
    { name: "Shoegaze", tag: "shoegaze", desc: "A late-1980s descendant that buried melody under walls of effects-heavy guitar, named for musicians watching their pedals.",
      bands: "My Bloody Valentine, Slowdive, Ride" },
    { name: "Dream Pop", tag: "dream-pop", desc: "Soft, reverb-soaked and melodic, growing from the ethereal end of post-punk into something warmer and more atmospheric.",
      bands: "Cocteau Twins, A.R. Kane, Mazzy Star" },
    { name: "Indie Rock", tag: "indie-rock", desc: "The guitar pop that grew from post-punk's independent labels, jangly and song-focused, feeding straight into the alternative 1990s.",
      bands: "The Smiths, The Chameleons, early R.E.M." }
  ];

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function decadeOf(year) {
    if (year < 1980) { return "1970s"; }
    if (year < 1990) { return "1980s"; }
    return "1990s+";
  }
  function bandYear(b) {
    var m = b.years.match(/\d{4}/);
    return m ? parseInt(m[0], 10) : 1980;
  }

  /* ---------- Rendering ---------- */
  function renderBands() {
    var grid = $("bandGrid");
    if (!grid) { return; }
    grid.innerHTML = BANDS.slice().sort(function (a, b) {
      return bandYear(a) - bandYear(b) || a.name.localeCompare(b.name);
    }).map(function (b) {
      var dec = decadeOf(bandYear(b));
      return '<article class="entry" data-name="' + esc((b.name + " " + b.albums).toLowerCase()) +
        '" data-genres="' + b.genres.join(" ") + '" data-decade="' + dec + '">' +
        '<header class="entry__head"><h3>' + esc(b.name) + "</h3>" +
        '<span class="entry__meta">' + esc(b.origin) + " &middot; " + esc(b.years) + "</span></header>" +
        '<p class="entry__albums"><b>Key albums:</b> ' + esc(b.albums) + "</p>" +
        '<p class="entry__why">' + esc(b.why) + "</p>" +
        '<div class="entry__tags">' + b.genres.map(function (g) {
          return '<span class="tag">' + esc(g.replace(/-/g, " ")) + "</span>";
        }).join("") + "</div></article>";
    }).join("");
  }

  function renderAlbums() {
    var grid = $("albumGrid");
    if (!grid) { return; }
    grid.innerHTML = ALBUMS.slice().sort(function (a, b) {
      return a.year - b.year || a.artist.localeCompare(b.artist);
    }).map(function (a) {
      return '<li class="album" data-name="' + esc((a.title + " " + a.artist).toLowerCase()) +
        '" data-decade="' + decadeOf(a.year) + '">' +
        '<span class="album__year">' + a.year + "</span>" +
        '<span class="album__title">' + esc(a.title) + "</span>" +
        '<span class="album__artist">' + esc(a.artist) + "</span>" +
        '<span class="album__label">' + esc(a.label) + "</span></li>";
    }).join("");
  }

  function renderFacts() {
    var ul = $("factList");
    if (!ul) { return; }
    ul.innerHTML = FACTS.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("");
  }

  function renderGenres() {
    var wrap = $("genreList");
    if (!wrap) { return; }
    wrap.innerHTML = GENRES.map(function (g) {
      return '<article class="genre">' +
        "<h3>" + esc(g.name) + "</h3>" +
        "<p>" + esc(g.desc) + "</p>" +
        '<p class="genre__bands"><b>Listen:</b> ' + esc(g.bands) + "</p></article>";
    }).join("");
  }

  /* ---------- Search / filter toolbar ---------- */
  function applyFilters() {
    var q = ($("search").value || "").trim().toLowerCase();
    var genre = $("genreFilter").value;
    var decade = $("decadeFilter").value;
    var bandCount = 0, albumCount = 0;

    document.querySelectorAll("#bandGrid .entry").forEach(function (el) {
      var okQ = !q || el.dataset.name.indexOf(q) !== -1;
      var okG = genre === "all" || el.dataset.genres.split(" ").indexOf(genre) !== -1;
      var okD = decade === "all" || el.dataset.decade === decade;
      var show = okQ && okG && okD;
      el.classList.toggle("is-hidden", !show);
      if (show) { bandCount++; }
    });

    document.querySelectorAll("#albumGrid .album").forEach(function (el) {
      var okQ = !q || el.dataset.name.indexOf(q) !== -1;
      var okD = decade === "all" || el.dataset.decade === decade;
      // albums have no genre tag; a genre filter other than "all" hides them
      var okG = genre === "all";
      var show = okQ && okD && okG;
      el.classList.toggle("is-hidden", !show);
      if (show) { albumCount++; }
    });

    var note = $("filterCount");
    if (note) {
      note.textContent = "Showing " + bandCount + " bands and " + albumCount + " albums";
    }
  }

  function bindToolbar() {
    ["search", "genreFilter", "decadeFilter"].forEach(function (id) {
      var el = $(id);
      if (el) { el.addEventListener("input", applyFilters); el.addEventListener("change", applyFilters); }
    });
    applyFilters();
  }

  /* ---------- Guestbook (localStorage, no backend) ---------- */
  var GB_KEY = "ppa_guestbook";

  function loadGuestbook() {
    try { return JSON.parse(localStorage.getItem(GB_KEY)) || []; }
    catch (e) { return []; }
  }
  function saveGuestbook(list) {
    try { localStorage.setItem(GB_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function renderGuestbook() {
    var ul = $("gbList");
    if (!ul) { return; }
    var list = loadGuestbook();
    if (!list.length) {
      ul.innerHTML = '<li class="gb-empty">No messages yet. Be the first to sign.</li>';
      return;
    }
    ul.innerHTML = list.slice().reverse().map(function (m) {
      return '<li class="gb-entry"><span class="gb-name">' + esc(m.name) + "</span>" +
        '<span class="gb-date">' + esc(m.date) + "</span>" +
        '<p class="gb-msg">' + esc(m.msg) + "</p></li>";
    }).join("");
  }
  function bindGuestbook() {
    var form = $("gbForm");
    if (!form) { return; }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("gbName").value.trim() || "Anonymous";
      var msg = $("gbMsg").value.trim();
      if (!msg) { return; }
      var list = loadGuestbook();
      list.push({ name: name.slice(0, 40), msg: msg.slice(0, 280),
        date: new Date().toISOString().slice(0, 10) });
      saveGuestbook(list);
      $("gbMsg").value = "";
      renderGuestbook();
    });
  }

  /* ---------- Visit counter (local) ---------- */
  function visitCounter() {
    var el = $("visitCount");
    if (!el) { return; }
    var n = 0;
    try { n = parseInt(localStorage.getItem("ppa_visits") || "0", 10) + 1;
      localStorage.setItem("ppa_visits", String(n)); } catch (e) { n = 1; }
    el.textContent = String(n).padStart(6, "0");
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    renderBands();
    renderAlbums();
    renderFacts();
    renderGenres();
    bindToolbar();
    renderGuestbook();
    bindGuestbook();
    visitCounter();
  });
})();
