# Post-Punk Archive

A static tribute site to the post-punk era, built in the Frutiger Aero visual
style of the 2002-2008 web. It uses plain HTML, CSS and JavaScript with no
frameworks and no build step.

## Features

- A glossy dark-glass shell with a beveled sidebar, gradient panels and a custom
  scrollbar, modelled on early 2000s desktop software.
- Section switching with no page reloads, driven by a small amount of plain
  JavaScript.
- Three colour themes (crimson, aqua and amber) cycled through the Themes
  button. Every colour and surface is defined with CSS custom properties, so a
  new palette is a handful of variables.
- Optional interface click sounds generated at runtime with the Web Audio API,
  so there are no audio files to ship. Toggle them with the Sounds button.
- A responsive layout that turns the sidebar into a drop-down menu on narrow
  screens.
- Original SVG icons and logo. No assets are taken from any reference site.

## Running it

Open `index.html` in any modern browser, or serve the folder with a static
server such as:

```
python3 -m http.server
```

Then visit the address it prints.

## Structure

- `index.html` - markup and inline SVG icons.
- `css/styles.css` - all styling and the theme variables.
- `js/app.js` - navigation, themes, sounds and the mobile menu.

## Status

This is phase one: structure and styling. The music player, guestbook and other
interactive sections currently show placeholder content.
