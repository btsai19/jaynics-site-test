# Jaynics website (redesign draft)

- `site/` is the finished website: upload the whole folder to any web host. No database or server code needed.
- `src/` is the source. Text in all three languages: `src/i18n.js`. Products: `src/products.json`.
- After a change: `npm install`, then `npm run build`.
- The quote form opens the visitor's own email app, addressed to sales@jaynics.com. To receive requests on a server instead, change `form.onsubmit` in `src/app.js`.
- Product specs come from jaynics.com (December 2026).
