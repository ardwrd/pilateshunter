# Pilates Hunter — Native Next.js rebuild

Design source: Pilates Hunter Desktop.zip, Homepage V03 NavR01 and Hero Slideshow V03 NavR01. Desktop first. No SVG-page renderer, no generated layout JSON, no absolute canvas scaling. CSS grid/flex and semantic React components.

Desktop native routes and interaction states are implemented for the 58 applicable source designs; Schedule Dropdown intentionally replaced by direct link. See docs/desktop-coverage.md. Only Homepage has owner visual acceptance. All transactional flows are demonstration only; no production backend connected. Mobile design pack not implemented.

Run `bash scripts/prepare-images.sh` after a full-history clone to recover only matching photo assets; `npm install`, `npm run dev` or `npm run build`. CI produces a preview build and full-page screenshot. GitHub Pages publishes the native desktop review build to ph.astakula.com after successful browser QA.
