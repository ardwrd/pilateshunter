# Pilates Hunter — Frontend R02 demo
Next.js / React / TypeScript / Tailwind CSS. Frontend only; sample content and simulated payments, no backend. The SVG source package has been processed into native HTML layout primitives, individual optimized photographs and small vector icons. This is a source-derived prototype; page-by-page semantic refactoring, pixel-level browser QA, and full state behavior remain pending.

## Import
Upload the generated **frontend-data.zip** at the root of this repository. It contains the 125 screen data files, manifest (71 route/state keys), and 73 optimized images. The Actions workflow extracts it during build; locally run `unzip -o frontend-data.zip` before `npm install` and `npm run dev`.

## Demo
Enable Settings > Pages > Source > GitHub Actions. A push to main builds the static export and deploys only when the design payload is present. Project path: /pilateshunter/.

## Limitations
The native renderer preserves source coordinates with separate desktop/mobile compositions rather than fully fluid component layouts. Text baseline, gradients, clipping, some icon paths and typography require visual verification. Controls are partly interactive: navigation, sample registration and payment outcomes, gallery lightbox, instructor pagination, and schedule view switching. Search and filtering are sample interactions and not complete data-driven implementations. Some state sheets are separate review routes. All approved artwork and copy remain provisional until compared against browser screenshots. No real payments, real customer data, API, or Admin Panel.
