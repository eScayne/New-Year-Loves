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
- `js/gallery.js` - photo-frame parallax
- `images/fireworks.svg` - page illustration

The gallery is a ten-slide carousel below the letter. It advances every ten
seconds, wraps in both directions, and supports swipe gestures and previous /
next controls. To add a photo, place it in `images/gallery/` and replace its
matching numbered placeholder in `index.html` with an image element.
