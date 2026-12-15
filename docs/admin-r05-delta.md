# Admin R05 delta inventory — 2026-12-15

Drive file ID unchanged: 1_7DI71MMIF6Cg3mwgfw5P0ZpyWt2XNbN. R05 archive SHA-256 78ab3972c4748e3c66c174a28c4a79225ceaebb41b802c12e8a9c57effdda2ab. Read master README, manifest and changelog; 130/130 approved file hashes match. R05 changelog explicitly preserves R04's 80 approved files and 18 review archive entries. 65 approved SVG, 65 PNG. 25 new Registration & Participants UI. All new routes/components below are planned, not deployed. Business rules including refunds and capacity reservation remain proposals, require backend approval. No unapproved Finance UI.

| Approved SVG (Pilates_Hunter_Admin_ prefix) | SHA-256 prefix | Planned route | Planned component | Status |
|---|---|---|---|---|
| Registration_List_V01.svg | 76e8b8aee792 | /admin/registrations/ | RegistrationList | Coded on R05.01 branch; QA/visual pending |
| Registration_List_Page_02_V01.svg | 0a2ff4140e21 | /admin/registrations/?page=2 | RegistrationList | Coded on R05.01 branch; QA/visual pending |
| Registration_Details_V01.svg | 6bbcc6f896c9 | /admin/registrations/[id]/ | RegistrationDetail | Coded on R05.01 branch; QA/visual pending |
| Registration_Details_Pending_V01.svg | 635ba6a140e0 | /admin/registrations/[id]/ | RegistrationDetail | Coded on R05.01 branch; QA/visual pending |
| Registration_Details_Multiple_Participants_V01.svg | 279850bc2fcc | /admin/registrations/[id]/ | RegistrationDetail | Coded on R05.01 branch; QA/visual pending |
| Registration_Filter_Open_V01.svg | 0ec6a11a712c | /admin/registrations/ | RegistrationList | Coded on R05.01 branch; QA/visual pending |
| Registration_Export_Confirm_V01.svg | 5d4bc0d63502 | /admin/registrations/ | RegistrationList | Coded on R05.01 branch; QA/visual pending |
| Registration_Participant_List_V01.svg | cfcdab5ab3a5 | /admin/registrations/participants/ | ParticipantList | Coded; QA/visual pending |
| Registration_Participant_Profile_V01.svg | 620147a0da42 | /admin/registrations/participants/[id]/ | ParticipantProfile | Coded; QA/visual pending |
| Registration_Participant_Edit_V01.svg | 90ac87935b0f | /admin/registrations/participants/[id]/edit/ | ParticipantEditor | Coded; QA/visual pending |
| Registration_Manual_Create_V01.svg | 204e7e17a0bb | /admin/registrations/create/ | RegistrationEditor | Coded; QA/visual pending |
| Registration_Manual_Multiple_Participants_V01.svg | f3cb71977f5c | /admin/registrations/create/ | RegistrationEditor | Coded; QA/visual pending |
| Registration_Manual_Validation_V01.svg | be0551589efc | /admin/registrations/create/ | RegistrationEditor | Coded; QA/visual pending |
| Registration_Create_Success_V01.svg | dc7acda44603 | /admin/registrations/create/ | RegistrationEditor | Coded; QA/visual pending |
| Registration_Create_Error_V01.svg | 6b23542ca296 | /admin/registrations/create/ | RegistrationEditor | Coded; QA/visual pending |
| Registration_Actions_Menu_V01.svg | 839bd8452880 | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Actions_Menu_Pending_V01.svg | fc0c59ef5298 | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Status_Management_V01.svg | cb88cc4ee67d | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Cancel_Unpaid_Confirm_V01.svg | 2c09f6238a99 | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Cancel_Paid_Review_V01.svg | 9ebbf0e19216 | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Resend_Confirm_V01.svg | 75c92a317415 | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_Cancel_Success_V01.svg | d225a43320eb | /admin/registrations/[id]/ | RegistrationActions | Coded; QA/visual pending |
| Registration_List_Empty_V01.svg | e8b3b3cc2902 | /admin/registrations/ | RegistrationList | Coded; QA/visual pending |
| Registration_List_Loading_V01.svg | b7fc72ab28af | /admin/registrations/ | RegistrationList | Coded; QA/visual pending |
| Registration_List_Error_V01.svg | c2aecfc696dc | /admin/registrations/ | RegistrationList | Coded; QA/visual pending |

Implementation after R05.05: 65/65 R05 candidates; R06 adds 35 Finance states; 65/100 coded candidates. QA/visual pending. Existing R04 mapping remains authoritative for first 40. No visual acceptance claim.
