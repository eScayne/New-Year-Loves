# New-Year-Loves

A small, self-contained New Year's greeting website built with plain HTML, CSS,
and JavaScript.

## Run it

Serve this folder with any static web server and open `index.html`. The envelope
opens the letter and starts the uploaded MP3 in `songs/` as background music.

## Folder layout

- `index.html` - greeting, letter, and photo gallery
- `css/style.css` - layout and styling
- `js/script.js` - envelope, letter, and music controls
- `js/fireworks.js` - animated, reduced-motion-aware background fireworks
- `js/gallery.js` - auto-advancing, swipeable memory carousel
- `images/fireworks.svg` - page illustration

The gallery is a fifteen-slide carousel below the letter. It advances every
ten seconds, wraps automatically, and supports swipe gestures. Its photos are
loaded from the `images/` folder and its slides can be changed in `index.html`.
