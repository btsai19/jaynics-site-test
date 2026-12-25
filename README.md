# Jaynics website (redesign draft)

## [Open the website](https://btsai19.github.io/jaynics-site-test/)

GitHub Pages updates it a minute or two after every push to `main`. The front page (`index.html`) only forwards to `site/`.

## What is in here

- `site/` is the finished website: upload the whole folder to any web host. No database or server code needed.
- `src/` is the source. Text in all three languages: `src/i18n.js`. Products: `src/products.json`.
- After a change: `npm install`, then `npm run build`.
- The layout adapts to the screen, not to a list of devices: upright phones and tablets (text under the 3D scene), sideways phones, laptops, and big monitors. It also leaves room for the iPhone notch and draws less on touch devices.
- `node build.mjs --link` also writes `link/`, the version used for the private preview link.
- The quote form opens the visitor's own email app, addressed to sales@jaynics.com. To receive requests on a server instead, change `form.onsubmit` in `src/app.js`.
- Product specs come from jaynics.com (December 2026).
- Photos: `site/img/` holds the small versions, `site/img/hd/` the large ones, sharpened from the originals (620 px). For TVs and tablets the first photo (`{id}-m.webp`) is the original product with a new Jaynics picture placed on its screen; the older shots follow it in the gallery.
- `src/logo.svg` is a clean redraw of the logo from jaynics.com. Replace it with the original artwork if you have it.
- The 3D products are styled models, not exact copies of single products.
