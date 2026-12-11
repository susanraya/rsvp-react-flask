# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password, with hashed password storage and session-based login; signing out or deactivating an account ends active sessions.

Scope excludes social login and multi-factor authentication at this stage. Covers organiser signup, login, and sign-out/session-expiry stories.

**Related:** US-001, US-002, US-003

### EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and max guests, and can edit, close RSVPs on, or delete their own events.

Each organiser can only see and manage their own events. Covers event creation, editing, closing/cancelling RSVPs, deletion, and ownership isolation.

**Related:** US-004, US-005, US-006, US-007, US-008

### EPIC-003 · approved · source: planning:EPIC-003

Organisers get a private dashboard of their events plus a per-event guest list with live RSVP count, guest removal, and CSV export.

Guest lists and counts stay private to the owning organiser. Covers dashboard, guest list/count view, individual guest removal, and CSV export.

**Related:** US-009, US-010, US-011, US-012

### EPIC-004 · approved · source: planning:EPIC-004

Each event has a public, unguessable link where guests RSVP with name and email without an account; the server enforces capacity and blocks duplicate emails per event.

Guests cannot self-cancel or edit their RSVP; spots reopen only via organiser removal. Covers public RSVP submission, capacity enforcement, duplicate-email rejection, and lack of guest self-service.

**Related:** US-013, US-014, US-015, US-016

### EPIC-005 · approved · source: planning:EPIC-005

After a guest RSVPs, a confirmation email is sent via a transactional email service requiring an API key credential.

Surfaces the open assumption that email delivery depends on a configured third-party service (e.g. SendGrid or Amazon SES) authenticated with an API key placeholder such as <email-service-api-key>. Covers the single confirmation-email story.

**Related:** US-017

### EPIC-006 · approved · source: planning:EPIC-006

Guest personal data (name, email) is collected only to manage the RSVP, visible only to the owning organiser, and deletable by that organiser.

Standard GDPR-style handling is assumed since no specific region or regulation was named in the input. Covers guest-data privacy and guest-data deletion stories.

**Related:** US-018, US-019

### EPIC-007 · approved · source: planning:EPIC-007

Delivered as a responsive web app on a server-side relational database, usable on desktop and mobile browsers with no native app, and free with no payments or paid plans.

Surfaces the platform and payments assumptions explicitly flagged in the input. Covers responsive layout and no-payment stories.

**Related:** US-020, US-021

### PLAN-SPRINT-1 · approved · source: plan:Sprint 1

Sprint 1 (capacity 20) stands up organiser signup/login/session handling and the ability to create an event.

Goal as stated in the plan: "Stand up organiser signup/login/session handling and the ability to create an event." Story coverage (US-001, US-002, US-003, US-004) is inferred from this goal text; the plan input did not give an explicit item-to-sprint assignment list.

**Related:** US-001, US-002, US-003, US-004

### PLAN-SPRINT-2 · approved · source: plan:Sprint 2

Sprint 2 (capacity 20) adds event editing/closing/deleting with ownership enforcement, the organiser dashboard, and the first public RSVP submission.

Goal as stated in the plan: "Add event editing/closing/deleting with ownership enforcement, the organiser dashboard, and the first public RSVP submission." Story coverage (US-005, US-006, US-007, US-008, US-009, US-013) is inferred from this goal text; no explicit item-to-sprint list was given in the input.

**Related:** US-005, US-006, US-007, US-008, US-009, US-013

### PLAN-SPRINT-3 · approved · source: plan:Sprint 3

Sprint 3 (capacity 20) enforces capacity and duplicate-email rules on RSVPs, blocks guest self-service, sends confirmation emails, and shows the guest list with removal.

Goal as stated in the plan: "Enforce capacity and duplicate-email rules on RSVPs, block guest self-service, send confirmation emails, and show the guest list with removal." Story coverage (US-010, US-011, US-014, US-015, US-016, US-017) is inferred from this goal text; no explicit item-to-sprint list was given in the input.

**Related:** US-010, US-011, US-014, US-015, US-016, US-017

### PLAN-SPRINT-4 · approved · source: plan:Sprint 4

Sprint 4 (capacity 20) delivers CSV export, guest-data privacy and deletion, and responsive layout polish.

Goal as stated in the plan: "Deliver CSV export, guest-data privacy and deletion, and responsive layout polish." Story coverage (US-012, US-018, US-019, US-020, US-021) is inferred from this goal text; no explicit item-to-sprint list was given in the input.

**Related:** US-012, US-018, US-019, US-020, US-021
<!-- sdlc:auto:end narrative -->
