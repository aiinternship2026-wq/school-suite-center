# Migration roadmap

- [x] Inspect source and record capabilities.
- [x] Import all school modules and preserve the source design.
- [x] Verify assets, main routes, mobile layouts, and a saved agent; run all 280 tests.
- [ ] Full production verification: 22 source test failures remain; PDF/OCR needs a real statement for end-to-end checking.
- [ ] Import existing browser-saved records; awaiting source export.
- [ ] Publish after user review.

- [x] Workspace button: single-click floating chat, double-click full page; verified shared messages and phone sizing.
- [x] Fix transparent form fields and popup surfaces; verified chat in dark/light modes and an admission form on desktop/phone.
- [x] Add Fees Concession inside the Admission Agent Portal; verified saving, reload, shared requests in agent detail/panel, separate agents, and phone layout. Existing concession tests: 24 passed; one known unrelated document rejection failure remains.
- [x] Show 10 Agent Panel records with demo fillers and add Skill AI admission form sharing; verified copy, email/WhatsApp destinations, opening/editing the form, and phone popup. Three focused tests passed. Applications remain browser-local, as in the imported suite.
