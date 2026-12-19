# R09 — Studio Management (41 approved UI)

Single source: Pilates_Hunter_Admin_Master.zip internal R11, SHA-256 28d4bdbdadf81efa6f98d79c9a31d4a224e07cde4d2e8fdba1aa05e3a753440b, 309 UI / 618 approved file checksums verified.

| Approved scope | Native implementation |
|---|---|
| Overview; location list, detail, create, edit, validation, contact & hours, classes, publication, unpublish confirmation (10) | /admin/studios/ with Overview, Locations and location views/editor |
| Class list, detail, create, edit, sessions, publication (6) | /admin/classes/ with class views/editor |
| Schedule list, calendar, create, edit, detail, conflict, instructor assignment, cancel confirmation (8) | Classes & Schedule session views, weekly calendar, resource checks |
| Room list, detail, create, edit; equipment list/edit (6) | Studios room views and inventory modal |
| Capacity settings, validation; booking list, detail, create, blocked, cancel confirmation, success (8) | Session capacity and booking views |
| Booking empty/loading/error (3) | Bookings retry and filters |

Local demo store: ph-admin-r09-studio. Location and class publication are independent of booking records. Scheduling checks room/instructor overlap and equipment/room limits. Capacity cannot fall below confirmed seats. New bookings check available capacity and resource state again before save. Booking cancellation frees seats without deleting history; session cancellation closes new bookings but preserves existing booking records and prompts staff to notify affected participants. Public site publication, payment adjustment, notifications, authenticated database writes, server-side atomic capacity enforcement, multi-user concurrency and actual operational verification are production-backend tasks. Studio records are illustrative. Static export uses query-based views for newly created IDs. Existing workshop and academy data remain separate. No pixel-perfect certification.

Regression tests: tests/admin-r09-studio.spec.ts; screenshots and viewport overflow checks. 
