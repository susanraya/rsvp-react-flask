# Traceability Matrix

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start legend -->
Built from recorded links, not written by a model: requirement key → plan item (`source_stable_key`) → development ticket (`stable_key`) → the ticket's test steps → the last live deployment that started after the work finished. **AC tests** counts the story's acceptance criteria that have a test case, and those whose test cases all passed in the latest finished E2E run. **Tests** counts the tests written for the story, and **Result** how many last passed, how many failed and when, as of this page's generation; the Documentation tab shows them live.
<!-- sdlc:auto:end legend -->

<!-- sdlc:auto:start matrix -->
| Requirement | Epic | Title | Plan items | Sprint | Design | Code | Commits | Ticket | Test step | Tests | Result | AC tests | Deployed |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| US-001 | EPIC-001 | Organiser signup with email and password | US-001 | 1 | POST /auth/signup, api, db, organisers | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-002 | EPIC-001 | Organiser login | US-002 | 1 | POST /auth/login, api, db, organisers, sessions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-003 | EPIC-001 | Sign out and session expiry | US-003 | 1 | POST /auth/logout, api, db, sessions | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-004 | EPIC-002 | Create an event | US-004 | 1 | POST /events, api, db, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-005 | EPIC-002 | Edit event details | US-005 | 2 | PATCH /events/{id}, api, db, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-006 | EPIC-002 | Cancel or close RSVPs for an event | US-006 | 2 | POST /events/{id}/close, api, db, events | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-007 | EPIC-002 | Delete an event | US-007 | 2 | DELETE /events/{id}, api, db, events, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-008 | EPIC-002 | Each organiser sees only their own events | US-008 | 2 | DELETE /events/{id}, GET /events, GET /events/{id}, PATCH /events/{id}, api, events | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-009 | EPIC-003 | Private dashboard of my events | US-009 | 2 | GET /events, api, events, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-010 | EPIC-003 | View per-event guest list and live count | US-010 | 3 | GET /events/{id}, api, db, events, guests, web | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-011 | EPIC-003 | Remove an individual guest to reopen a spot | US-011 | 3 | DELETE /events/{id}/guests/{guestId}, api, db, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-012 | EPIC-003 | Export an event's guest list as CSV | US-012 | 4 | GET /events/{id}/guests.csv, api, db, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-013 | EPIC-004 | Guest submits an RSVP via the public link | US-013 | 2 | GET /public/events/{token}, POST /public/events/{token}/rsvps, api, db, events, guests, web | — | — | not started | not run | 0 | No tests | 0/3 tested · 0/3 passing | — |
| US-014 | EPIC-004 | Capacity enforcement at maximum guests | US-014 | 3 | POST /public/events/{token}/rsvps, api, db, events, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-015 | EPIC-004 | Reject duplicate email for the same event | US-015 | 3 | POST /public/events/{token}/rsvps, api, db, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-016 | EPIC-004 | Guests cannot self-cancel or edit their RSVP | US-016 | 3 | GET /public/events/{token}, guests, web | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-017 | EPIC-005 | Send confirmation email after RSVP | US-017 | 3 | POST /public/events/{token}/rsvps, api, email, events, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-018 | EPIC-006 | Guest data kept private to the owning organiser | US-018 | 4 | api, db, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-019 | EPIC-006 | Delete guest personal data | US-019 | 4 | DELETE /events/{id}/guests/{guestId}, api, db, guests | — | — | not started | not run | 0 | No tests | 0/2 tested · 0/2 passing | — |
| US-020 | EPIC-007 | Responsive web app on desktop and mobile browsers | US-020 | 4 | web | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
| US-021 | EPIC-007 | Free app with no payments | US-021 | 1 | — | — | — | not started | not run | 0 | No tests | 0/1 tested · 0/1 passing | — |
<!-- sdlc:auto:end matrix -->
