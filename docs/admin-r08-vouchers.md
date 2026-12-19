# R08.02 — Workshop voucher management
Approved master: Pilates_Hunter_Admin_Master.zip, internal R11, 309 UI / 618 design files verified (SHA-256 28d4bdbdadf81efa6f98d79c9a31d4a224e07cde4d2e8fdba1aa05e3a753440b). R11 preserves R08 designs. Only 01_Approved is referenced.
 
| Approved designs | Implementation |
|---|---|
| Overview, List | /admin/workshops/vouchers/ and list/ |
| Details, Disabled Details, Draft Details | details/?id=... with campaign status |
| Create Percentage, Create Fixed, Edit | create/ and edit/?id=... |
| Eligibility, Eligibility Select, Usage Validity, Validation | Editor tabs, inline workshop chooser and validation |
| Actions Menu, Disable Confirm, Enable Confirm, Draft Enable Confirm, Duplicate Confirm | Detail action menu and accessible confirmations |
| Redemption List, Redemption Page 02, Redemption Export | redemptions/ with filters, 6-record pagination and filtered CSV |
| Filter Open, List Empty, List Loading, List Error | List filters and state-specific UI |

Static demo localStorage persists campaign records. Scheduled/active/expired status derives from configured WIB dates. Drafts do not enable automatically; duplication creates a draft and does not copy history; no discount is applied to any real registration. Historical redemption fixtures are immutable and remain independent of campaign configuration. Actual checkout eligibility, no stacking, payment-confirmed redemption, atomic quota enforcement, authorization, and audit history require the production backend. No payment records, integrations, or master files are changed. Full per-pixel parity and production policies have not been certified.

Tests: tests/admin-r08-vouchers.spec.ts (eight Playwright cases; includes screenshot checkpoints and page overflow checks).
