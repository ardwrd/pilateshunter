# Pilates Hunter — Native Next.js rebuild

Design source: Pilates Hunter Desktop.zip, Homepage V03 NavR01 and Hero Slideshow V03 NavR01. Desktop first. No SVG-page renderer, no generated layout JSON, no absolute canvas scaling. CSS grid/flex and semantic React components.

Batch 01: homepage, shared navigation, footer, UI controls and motion foundation. Other routes are explicitly not implemented yet. Internal links use their planned destinations. The owner has requested deployment of this partial desktop batch for review. Testimonial source contains one example only; additional slides and external contact/social/app destinations need verified content. Mobile fallback is provisional, not approved mobile design.

Run `bash scripts/prepare-images.sh` after a full-history clone to recover only matching photo assets; `npm install`, `npm run dev` or `npm run build`. CI produces a preview build and full-page screenshot. GitHub Pages publishes the native desktop review build to ph.astakula.com after successful browser QA.
