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
- Every product has its own page with a 3D model you can turn (`#p-92` at the end of the address opens product 92). The models are written in code, from the photos and specs: `src/product3d.js`. The page itself is `src/product.js`, the 3D viewer `src/view3d.js`.
- The scenes (watch on a volcano, speakers on the moon and so on) are pictures rendered from the same 3D models: `site/img/scene/`, wide (`-l`), tall for phones (`-t`), square (`-q`), plus small depth maps (`-lz`, `-tz`) that let the camera drift. Text and order: `SCENE` and `ORDER` in `src/app.js`, `place.*` in `src/i18n.js`.
- Skies, rocks and ground in the scenes come from [Poly Haven](https://polyhaven.com) (CC0, free to use).
- Saved products, the comparison and recently viewed products are kept in the visitor's own browser.
- `src/extras.js` holds the order planner, the papers per market, customer quotes, chat, newsletter, sample request and "In your room" (camera or photo, which never leaves the device).
- **Examples to replace before going live:** the minimum orders and weeks (`PLAN` in `src/extras.js`) and the customer quotes (`re.*` in `src/i18n.js`). The newsletter and the sample form only show a thank-you message, and the chat gives ready-made answers.
- `node catalogue.mjs` writes `site/jaynics-catalogue.pdf` from the same data and pictures (needs Playwright). Run it again after changing products.
- `src/logo.svg` is a clean redraw of the logo from jaynics.com. Replace it with the original artwork if you have it.
- Fonts: Archivo (licence in `site/fonts/archivo-OFL.txt`) and Noto Sans TC, cut down to the Chinese characters the page uses. New Chinese text with new characters needs a new cut.
- The 3D products in the opening scroll are styled models. The ones on the product pages follow each product's real size and photos, but small details can differ from the real thing.
