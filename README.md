# New-Year-Loves

A small, self-contained New Year's greeting website built with plain HTML, CSS,
and JavaScript.

## Run it

Serve this folder with any static web server and open `index.html`. The envelope
opens the letter, and the music can be started or paused with the control below
the salutation.

## Folder layout

- `index.html` - greeting, letter, and photo gallery
- `css/style.css` - layout, styling, starfield, and closing fireworks
- `js/script.js` - envelope, letter, and music controls
- `js/gallery.js` - auto-advancing, swipeable memory carousel
- `images/fireworks.svg` - reusable fireworks illustration

The gallery is an eighteen-slide carousel below the letter. It advances every
ten seconds, wraps automatically, and supports tapping either side of a photo
to navigate. Dated photos are shown chronologically, followed by the remaining
photos in filename order. Its photos are loaded from the `images/` folder and
its slides can be changed in `index.html`.
