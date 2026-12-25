# PH × PAI 2027 — Next.js microsite (R13)

## Native implementation

Source: PH_PAI_R13_Review.zip, version 2 (19 December 2026 R13; revised desktop navbar and mobile logos). The revised layouts are the implementation reference; they remain review designs, not a new approved source package.

- `/events/pai-2027/` — default priority registration phase, six workshops and shared detail modal, FAQ accordion, audience price switch.
- `/events/pai-2027/?preview=sales` — early-bird sales UI preview; use `?preview=regular`, `?preview=closed`, or `?preview=completed` for other phase states.
- `/events/pai-2027/checkout/` — standalone checkout UI preview (before registration opens); sales CTA passes selected workshop and phase. One workshop per day, one to three days, individual or team (2–10 demo participants), certificate names, consent, pending student verification.
- `/events/pai-2027/confirmation/?preview=paid` — explicitly marked sample e-tickets; normal checkout leads to pending, not paid. `?state=processing`, `?state=failed`, and `?state=expired` are mock states, never real transaction results.

The existing Next.js static export and trailing slash convention are unchanged. Event components are in `src/components/pai-event`; scope is isolated in `src/app/events/pai-2027`. The root public chrome bypasses only this event's route subtree. The primary site/admin, deployment, DNS, payment and databases are not modified. Main-site event listing integration should use the event route once UI review is completed. For future events, replace event-specific content, pricing, phase, workshop options and contact/video configuration via a backend supplied configuration; do not duplicate every state as another route.

## Artwork and font

Hero decorative artwork and both logos were extracted from the supplied SVG, with embedded original photo data optimized. Native semantic HTML/CSS/React is used for all page controls, copy and layout. The outlined hero title retains the original Como letterforms and its accessible name. No generated artwork or full-page raster UI.

Como webfont files in the supplied archive do not include an explicit redistribution license. Do not commit them to this public repository. The fallback is the existing Plus Jakarta Sans; locally installed Como is supported. Once the owner confirms licensed web embedding, privately provision these four files from the supplied archive:
- `public/events/pai-2027/fonts/Como.woff2`
- `public/events/pai-2027/fonts/Como-Medium.woff2`
- `public/events/pai-2027/fonts/Como-SemiBold.woff2`
- `public/events/pai-2027/fonts/Como-Bold.woff2`

Set `PAI_COMO_WEBFONTS=1` during the Next.js build. This enables the same-origin webfont faces, without changing the existing site's typography. The font directory is ignored by Git.

## Frontend-only limits

- No registrations, personal details, or orders are sent to a server or persisted. No real payment is initiated, no card info collected, and the example QR icon is non-scannable. The sample ticket download is a clearly-labelled text sample, and resend/check-status are simulations.
- Phase, price, availability, verified student status and participant limits must be authoritative server-side. Never trust query-string preview state or pricing in production.
- Early Bird follows the design: USD 750 / 1,500 / 2,100 for one, two or three days; the 5% student discount is previewed on homepage, but withheld in checkout until backend verification exists. Regular is USD 900 per workshop, no assumed package discount.
- Official invitation video and WhatsApp number are not supplied in the design; the video is a labelled placeholder and the contact CTA points to the existing contact route. Confirm final workshop materials, student verification, settlement, certificate policy, official gateway and legal copy before release.
- Connect the existing workshop management admin to the backend rather than creating another admin UI. Deploy under the eventual agreed subdomain via reverse proxy, preserving this isolated route until then.

## Verification

Use the repository's existing setup instructions (`bash scripts/prepare-images.sh`, `npm install`), then `npm run check`, `npm run build`, and `npx playwright test tests/pai-event.spec.ts`. The initial six scoped browser tests verify interactions, phase preview, validation, non-payment status, price math, mobile menu, asset loading and overflow at 320/390/768/1440. Full-repository regression/CI must run before merge (the local test harness reconstructed the root layout, chrome and global styles from main, not the complete repository).
