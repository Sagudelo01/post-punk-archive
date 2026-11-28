# Post-Punk Archive

A static tribute site to the post-punk era, built in the Frutiger Aero visual
style of the 2002-2008 web. It uses plain HTML, CSS and JavaScript with no
frameworks and no build step.

Live demo: https://sagudelo01.github.io/post-punk-archive/

> Personal project. This is a non-commercial, fan-made hobby site by Sagudelo01,
> kept public only so the demo can be hosted on GitHub Pages. It is not an
> official resource and is not affiliated with, endorsed by, or sponsored by any
> of the artists, bands or record labels mentioned. All music is streamed from
> YouTube and no audio or copyrighted artwork is hosted here.

## Screenshots

![Bands section with the search and filter toolbar](assets/screenshots/bands.jpg)

![The music player streaming a YouTube clip with generated CD artwork](assets/screenshots/music-player.jpg)

![The themed 404 page](assets/screenshots/not-found.jpg)

## Features

- A glossy dark-glass interface with a beveled sidebar, gradient panels and a
  custom scrollbar, modelled on early 2000s desktop software.
- Section switching with no page reloads, driven by a small amount of plain
  JavaScript.
- Real content across every section: an introduction, 25 bands with origins,
  years, key albums and why they matter, 40 essential albums with year and
  label, a 1976 to 1985 timeline, a history of the Manchester, London and New
  York scenes, more than thirty fun facts, and a guide to eight related genres.
- A search bar with genre and decade filters that narrow the bands and albums
  lists instantly.
- A working music player that streams official clips through the YouTube IFrame
  API, with an interactive seek bar (click, drag and arrow keys), volume, time
  remaining, random, shuffle and repeat, and an animated CD that slides out of a
  jewel case and spins while playing.
- Real album covers for each track, loaded from the Cover Art Archive and
  MusicBrainz with an iTunes Search fallback and a themed gradient as a last
  resort. Covers are linked from their sources, never hosted here.
- A guestbook that saves messages in the browser with localStorage, clearly
  marked as local only, with input escaped to prevent script injection.
- Three colour themes cycled through the Themes button, all defined with CSS
  custom properties, plus optional interface sounds generated with the Web Audio
  API.
- Retro touches: a local visit counter, a custom SVG favicon and a themed 404
  page.
- A responsive layout that turns the sidebar into a drop-down menu on narrow
  screens, with visible keyboard focus and descriptive labels for accessibility.

## Running it locally

Open `index.html` in any modern browser, or serve the folder with a static
server such as:

```
python3 -m http.server
```

Then visit the address it prints.

## Structure

- `index.html` - markup, sections and inline SVG icons.
- `404.html` - themed not-found page.
- `css/styles.css` - all styling and the theme variables.
- `js/app.js` - navigation, themes, sounds and the mobile menu.
- `js/content.js` - band and album data, search and filters, guestbook and the
  visit counter.
- `js/player.js` - the YouTube-backed music player.
- `assets/` - favicon and screenshots.

## Sources and credits

Band, album and label details are drawn from well-documented discographies;
anything uncertain was left out rather than guessed. The site is a fan-made
tribute and is not affiliated with any of the artists or labels mentioned. Music
is streamed from YouTube and no audio is hosted here.

Album covers are provided by the [Cover Art Archive](https://coverartarchive.org/)
and [MusicBrainz](https://musicbrainz.org/), with the
[iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/)
as a fallback. Each track stores its verified MusicBrainz release-group id, and
covers are linked from those services rather than downloaded or hosted in this
repository. All album covers belong to their respective artists and labels.
