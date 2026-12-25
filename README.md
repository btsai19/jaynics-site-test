# Jaynics website (redesign draft)

## [Open the website preview](https://claude.ai/artifact/FHehKfohHbdUL1VTzeR3TF)

The preview is private: sign in to the Claude account that owns it, or ask the owner to share it from the page's Share menu.

## What is in here

- `site/` is the finished website: upload the whole folder to any web host. No database or server code needed.
- `src/` is the source. Text in all three languages: `src/i18n.js`. Products: `src/products.json`.
- After a change: `npm install`, then `npm run build`.
- The layout adapts to the screen, not to a list of devices: upright phones and tablets (text under the 3D scene), sideways phones, laptops, and big monitors. It also leaves room for the iPhone notch and draws less on touch devices.
- `node build.mjs --link` also writes `link/`, the version used for the private preview link.
- The quote form opens the visitor's own email app, addressed to sales@jaynics.com. To receive requests on a server instead, change `form.onsubmit` in `src/app.js`.
- Product specs come from jaynics.com (December 2026).
