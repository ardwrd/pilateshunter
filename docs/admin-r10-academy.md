# Admin R10 — Academy Management
Master: Pilates_Hunter_Admin_Master.zip, internal revision R11, 309 Approved UI; R10 contains 43 Academy designs. SHA-256 28d4bdbdadf81efa6f98d79c9a31d4a224e07cde4d2e8fdba1aa05e3a753440b. Approved manifest 618/618 matching SHA-256. Review archive excluded.
Route: /admin/academy/ (static-export compatible query-based screens).
 
| Approved designs | Count | Functional coverage |
|---|---:|---|
| Overview; program list, details, create, edit, validation, unpublish confirm | 7 | overview, programs, program, program-create, program-edit; required/duplicate validation, confirmation dialog |
| Cohort list, details, create, edit, capacity validation, close confirm; curriculum list, edit | 8 | cohorts, cohort, cohort-create, cohort-edit, curriculum, curriculum-edit; capacity and overlap validation, close dialog |
| Student list, details, edit; application list, create, details, confirm, success | 8 | students, student, student-edit, applications, application-create, application; review confirmation and success |
| Assessment list, training attendance, details, record, validation, retake | 6 | assessments, attendance, assessment, assessment-record; reviewer validation, retake flow, CSV |
| Credential list, details, review, create, record issuance, issued details, flag confirm | 7 | credentials, credential, credential-review, credential-create, credential-issuance; explicit approval, issued details, flag dialog |
| Directory list, details, unpublish confirm, publication blocked | 4 | directory, directory-entry, directory-edit; verification and consent gate |
| Student list empty, loading, error | 3 | students filter, delayed local read, invalid storage recovery |
| Total | 43 | shared approved admin shell and responsive table wrappers |

State persists only in localStorage (ph-admin-academy-r10). All data is illustrative (example names/emails/references). No real payments, credentials, document upload, issuer authorization, consent, directory publication or server authorization. The issuance action records a DEMO- reference only; flagging is a local review state, not a revocation. Assessment and credential review are separate. Existing records are retained on unpublish and close enrolment. A pending applicant does not reserve a seat; confirmation rechecks capacity. Creation of new curriculum sessions and credential document preview are explicitly excluded by master README. Additional navigation actions make approved supporting screens reachable. Real academy policies and publication/issuer controls require confirmation and backend enforcement. Design translated into responsive components rather than pixel-perfect screenshot reproduction; no pixel-diff certification.
 
Tests: tests/admin-r10-academy.spec.ts (12 browser tests; screenshots for approved states and four viewport widths); tests/academy-data-check.mjs (16 data logic tests, Node 22.13+ strip-types).
