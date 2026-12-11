# Product Requirements

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Summary

### REQ-TECH-STACK · approved · source: requirements

Technology stack approved by the product owner: Flask backend, AWS hosting, PostgreSQL database, React frontend.

Backend: Flask 3.0. Cloud: AWS -- chosen because a small, free RSVP app needs modest, reliable hosting for the web app, database and outbound confirmation emails; AWS scales down to low cost and keeps guest personal data (which must be deletable) in one managed place that is straightforward to secure for GDPR-style handling. Database: PostgreSQL 16 -- data is naturally tabular (organisers, events, guests), and the capacity limit and duplicate-email rules are enforced reliably via a unique constraint and a transaction so limits hold even under simultaneous RSVPs; also simplifies CSV export and live counts. Frontend: React 19 -- the app is a handful of straightforward screens (sign-in, event list, event editor with live count, public RSVP form); React offers a large developer/component pool keeping the small project cheap to build and easy to hand off. Design must be against exactly these versions, no substitutions.

### REQ-SERVICES · approved · source: requirements

One external service is approved: SendGrid for transactional confirmation emails, requiring the SENDGRID_API_KEY credential.

Email: SendGrid (saas, env var SENDGRID_API_KEY) -- every guest must receive a confirmation email after RSVPing; SendGrid delivers reliably from a transactional API with a free tier suited to a small, free app, matching the confirmed email-service assumption. API keys needed by the app: SENDGRID_API_KEY.

### REQ-SCOPE · approved · source: requirements

Delivery scope is lightweight; capabilities in scope cover organiser accounts, event management, public RSVP, capacity/duplicate enforcement, guest-data controls, and a free no-payment model.

Capabilities in scope: organiser account signup and login; event creation with name, date, place and max guests; private dashboard showing only the organiser's own events; public unguessable RSVP link per event; guest RSVP form (name and email, no account); full-event capacity enforcement; duplicate-email RSVP rejection per event; per-event guest list and live count; edit event details; cancel or close RSVPs for an event; delete an event; remove an individual guest to reopen a spot; delete guest personal data; free app with no payments or paid plans; guests cannot self-cancel or edit their own RSVP. No out-of-scope items were provided in the input.

### REQ-FEAT-SIGNIN · approved · source: requirements:Sign-in & accounts

Organisers sign up and log in with email and password, and sessions end on sign-out or after inactivity.

Create an organiser account: sign up with email and a password meeting minimum requirements; if the email is already registered or either field is invalid, the account is not created and the person is told which field to correct. Sign in to the dashboard: registered organisers sign in with email and password to reach their private dashboard; a wrong email or password keeps them signed out. Sign out and session timeout: organisers can sign out to end their session, and a session also ends after a period of inactivity; after either, they must sign in again before reaching any organiser page.

### REQ-FEAT-EVENTS · approved · source: requirements:Events

Signed-in organisers create, edit, close, and delete their own events, and can only see/manage their own events.

Create an event: name, date, place and a positive whole-number maximum guest count; owned by the creator with its own unique public RSVP link; missing fields or non-positive maximum are rejected with a correction prompt. Edit event details: name, date, place and maximum guests can be changed, with the public RSVP form reflecting updates; lowering the maximum below the current guest count is rejected or warned, and no guests are removed automatically. Close or cancel RSVPs: organiser can close an event so it stops accepting new RSVPs; guest list and count stay visible; further public RSVP attempts are rejected with a message that the event is no longer accepting RSVPs. Delete an event: removes the event and all its guest records; the former public link no longer resolves to an RSVP form and exposes no guest data. See only your own events: organiser sees and manages only events they created; attempting to open or act on another organiser's event by direct address is refused.

### REQ-FEAT-DASHBOARD · approved · source: requirements:Dashboard & guest lists

Private dashboard lists an organiser's events; per-event guest lists show names/emails and a live count, with removal, CSV export, and permanent deletion of guest data.

Private event dashboard: lists the organiser's own events with name, date, place, maximum guests and current RSVP count; an organiser with no events sees an empty state inviting them to create their first one. Guest list and live count: for an owned event, shows each guest's name and email and a count against the maximum, reflecting current numbers on load/refresh after an RSVP or removal. Remove a guest: deletes that guest's record, decreases the count by one, reopens a spot; the same email can RSVP again as a new guest. Export guest list as CSV: exports name and email for that event only; an event with no guests exports a file with just the header row. Delete a guest's personal data: permanently deletes a guest's name and email so they no longer appear in the guest list or export; deleting an entire event also removes all of its guests' personal data.

### REQ-FEAT-PUBLICRSVP · approved · source: requirements:Public RSVP

Guests RSVP via a public link without an account; the server enforces capacity and rejects duplicate emails per event, and guests cannot self-edit or cancel.

Submit an RSVP via the public link: guest enters name and email without creating an account, sees confirmation they are on the list; a missing name or invalid email is rejected with a correction prompt; no guest list or count is shown on the public form. Enforce event capacity: server stops accepting RSVPs once an event reaches its maximum and tells the guest the event is full; when one spot remains and two guests submit simultaneously, only one is accepted so the count never exceeds the maximum. Reject duplicate emails per event: a second RSVP using an email already recorded for the same event is rejected and the guest is told they have already RSVPed; the same email may still RSVP to a different event. No guest self-service changes: guests cannot cancel or edit their own RSVP; reopening the public link offers no edit or cancel option; a spot only reopens when the organiser removes the guest.

### REQ-FEAT-EMAIL · approved · source: requirements:Confirmation emails

An accepted RSVP triggers a confirmation email identifying the event, sent to the guest's provided address.

Send RSVP confirmation email: when an RSVP is accepted, a confirmation email identifying the event is sent to the address the guest provided, so they have a record their RSVP was accepted.

### NFR-001 · approved · source: requirements:NFR-001

[security] Organiser passwords are stored only as a secure hash, never in readable form.

Passwords stored only as a secure hash: organiser passwords are never kept in readable form; they are stored only as a secure hash, so a leak of the database does not reveal anyone's password.

### NFR-002 · approved · source: requirements:NFR-002

[security] Sessions end on sign-out and after a configured period of inactivity.

Sessions end on sign-out and after inactivity: an organiser's signed-in session ends when they sign out and also expires after a configured period of inactivity, after which they must sign in again before reaching any organiser page, so an unattended or shared device cannot be used to access their account.

### NFR-003 · approved · source: requirements:NFR-003

[security] Failed sign-in shows a generic message that does not reveal whether the email is registered.

Generic sign-in failure message: a failed sign-in shows a generic authentication-failed message that does not reveal whether an email address is registered.

### NFR-004 · approved · source: requirements:NFR-004

[security] Public RSVP links use an unguessable token and never expose guest list or count.

Unguessable public RSVP link: each event's public RSVP link uses an unguessable token, and opening it shows only the RSVP form, never the event's guest list or RSVP count.

### NFR-005 · approved · source: requirements:NFR-005

[privacy] Guest names and emails are visible only to the owning organiser and used solely to manage that event's RSVP.

Guest data private and purpose-limited: guest names and emails are visible only to the event's owning organiser, are used solely to manage that event's RSVP, and are not shown to the public or other organisers or shared for any other purpose.

### NFR-006 · approved · source: requirements:NFR-006

[compliance] GDPR-style deletion: organiser can permanently delete guest personal data individually or via event deletion.

GDPR-style deletion of guest data: in line with standard GDPR-style handling, an organiser can permanently delete a guest's personal data, individually or by deleting the whole event, so the data no longer appears in the guest list or export.

### NFR-007 · approved · source: requirements:NFR-007

[availability] A confirmation-email send failure must not undo or block an already-accepted RSVP.

Email failure does not undo an RSVP: a failure to send the confirmation email must not undo or block an RSVP that has already been accepted.

### NFR-008 · approved · source: requirements:NFR-008

[compatibility] All organiser pages and the public RSVP form must remain usable on mobile and desktop without horizontal scrolling or overlap.

Responsive on desktop and mobile browsers: every organiser page and the public RSVP form must remain usable on both small mobile screens and large desktop screens, with the layout adapting so content and actions stay usable without horizontal scrolling or overlap. Target: no horizontal scrolling or overlapping content on small mobile or large desktop screens.

### NFR-009 · approved · source: requirements:NFR-009

[scalability] Built for small-scale use only; does not need to support large-scale load.

Built for small-scale use: the app is built for small-scale use with modest numbers of organisers, events and guests, and does not need to support large-scale load.

### NFR-010 · approved · source: requirements:NFR-010

[security] (Accepted risk) No multi-factor or social login; email and password sign-in only, deliberately excluded at this scope.

No multi-factor or social login: organiser sign-in uses email and password only; social login and multi-factor authentication are deliberately excluded at this scope. Accepted risk.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start summary -->
**Requirements version:** v1  
**Delivery scope:** lightweight  
**Approved:** 2026-12-11

**Capabilities in scope:** Organiser account signup and login, Event creation with name, date, place and max guests, Private dashboard showing only the organiser's own events, Public unguessable RSVP link per event, Guest RSVP form (name and email, no account), Full-event capacity enforcement, Duplicate-email RSVP rejection per event, Per-event guest list and live count, Edit event details, Cancel or close RSVPs for an event, Delete an event, Remove an individual guest to reopen a spot, Delete guest personal data, Free app with no payments or paid plans, Guests cannot self-cancel or edit their own RSVP

**Approved technology stack:**

| Layer | Choice | Rationale |
|---|---|---|
| backend | Flask | — |
| cloud | AWS | A small, free RSVP app needs modest, reliable hosting for the web app, the database and outbound confirmation emails. AWS covers all of this, scales down to very low cost for your modest numbers, and keeps everything — including guest personal data you must be able to delete — in one managed place that is straightforward to secure for GDPR-style handling. |
| database | PostgreSQL | Your data is naturally tabular — organisers, their events, and each event's guests — and two of your core rules (never exceed max guests, never accept the same email twice for one event) are exactly what a relational database enforces reliably with a unique constraint and a transaction, so the limit holds even if two guests RSVP at the same instant. It also makes the CSV export and per-event live count simple queries. |
| frontend | React | Your app is a handful of straightforward screens — an organiser sign-in, an event list, an event editor with a live guest count, and a public RSVP form guests open from a link. React handles all of these with the largest pool of developers and components to draw on, which keeps a small, free project cheap to build and easy to hand to someone else later. Nothing you described needs anything heavier. |
<!-- sdlc:auto:end summary -->

<!-- sdlc:auto:start epics -->
## EPIC-001: Organiser Account and Authentication

Organisers sign up and sign in with email and password so they can manage their own events privately. Passwords are stored hashed, sessions are used for login, and signing out or deactivating an account ends active sessions. No social login or multi-factor authentication is included at this scope.

### US-001: Organiser signup with email and password

**Priority:** critical

> As a prospective organiser, I want to create an account using my email address and a password, so that I can log in and manage my own events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-001 | I am on the signup page and no account exists for my email | I submit a valid email address and a password that meets the minimum requirements | my account is created, my password is stored only as a secure hash, and I am signed in or prompted to sign in |
| AC-002 | an account already exists for the email I enter | I submit the signup form | the account is not created and I am told the email is already registered |
| AC-003 | I enter an invalid email or a password that does not meet the minimum requirements | I submit the signup form | the account is not created and I am shown which field needs correcting |

### US-002: Organiser login

**Priority:** critical

> As a registered organiser, I want to sign in with my email and password, so that I can access my private dashboard and events.

| ID | Given | When | Then |
|---|---|---|---|
| AC-004 | I have a registered account | I submit my correct email and password | I am signed in and taken to my dashboard |
| AC-005 | I am on the login page | I submit an email and password that do not match a stored account | I am not signed in and I am shown a generic authentication-failed message that does not reveal whether the email exists |

### US-003: Sign out and session expiry

**Priority:** high

> As a signed-in organiser, I want my session to end when I sign out and to expire after inactivity, so that no one can use my account from an unattended or shared device.

| ID | Given | When | Then |
|---|---|---|---|
| AC-006 | I am signed in | I choose to sign out | my session ends and I must sign in again to reach any organiser page |
| AC-007 | I have an active session | the session has been idle beyond the configured expiry period | the session is no longer valid and I am required to sign in again before accessing any organiser page |

## EPIC-002: Event Creation and Management

Organisers create events with a name, date, place and maximum number of guests, and can edit details, cancel or close RSVPs, and delete events. Each organiser can only see and manage their own events.

### US-004: Create an event

**Priority:** critical

> As a signed-in organiser, I want to create an event with a name, date, place and maximum number of guests, so that I can start collecting RSVPs for it.

| ID | Given | When | Then |
|---|---|---|---|
| AC-008 | I am signed in and on the create-event form | I submit a name, date, place and a positive whole-number maximum guest count | the event is created, owned by me, and a unique public RSVP link is generated for it |
| AC-009 | I am on the create-event form | I submit it with a missing required field or a non-positive maximum guest count | the event is not created and I am shown which field needs correcting |

### US-005: Edit event details

**Priority:** high

> As a signed-in organiser, I want to edit an event's name, date, place and maximum guests, so that I can keep the event information accurate as plans change.

| ID | Given | When | Then |
|---|---|---|---|
| AC-010 | I own an event | I update its name, date, place or maximum guests with valid values and save | the changes are stored and shown on the event, and the public RSVP form reflects the updated details |
| AC-011 | I own an event that already has guests | I lower the maximum guests to a number below the current guest count | the change is rejected, or I am warned and no guests are automatically removed, and the event is not left under capacity without my action |

### US-006: Cancel or close RSVPs for an event

**Priority:** high

> As a signed-in organiser, I want to close an event so it stops accepting new RSVPs, so that I can stop intake before the event or when I no longer want new guests.

| ID | Given | When | Then |
|---|---|---|---|
| AC-012 | I own an open event | I close or cancel RSVPs for it | the event is marked closed and its guest list and count remain visible to me |
| AC-013 | an event has been closed to RSVPs | a guest opens the public RSVP link and tries to submit | the RSVP is rejected and the guest is told the event is no longer accepting RSVPs |

### US-007: Delete an event

**Priority:** medium

> As a signed-in organiser, I want to delete an event I own, so that I can remove events I no longer need along with their guest data.

| ID | Given | When | Then |
|---|---|---|---|
| AC-014 | I own an event | I confirm deletion of it | the event and its associated guest records are removed and no longer appear on my dashboard |
| AC-015 | an event has been deleted | anyone opens its former public RSVP link | the link no longer resolves to an RSVP form and no guest data is accessible through it |

### US-008: Each organiser sees only their own events

**Priority:** critical

> As a signed-in organiser, I want to see and manage only the events I created, so that my events and guest data stay separate from other organisers'.

| ID | Given | When | Then |
|---|---|---|---|
| AC-016 | other organisers have their own events | I view my dashboard | I see only the events I own and none belonging to other organisers |
| AC-017 | I am signed in | I attempt to open or act on an event I do not own by its direct address | the request is refused and I cannot view or modify that event or its guests |

## EPIC-003: Organiser Dashboard, Guest List and Export

Organisers have a private dashboard listing their events and, per event, a guest list with a live count of RSVPs. Organisers can remove an individual guest to reopen a spot and export an event's guest list as CSV. Guest lists and counts stay private to the owning organiser.

### US-009: Private dashboard of my events

**Priority:** high

> As a signed-in organiser, I want a dashboard listing my events with their key details, so that I can see everything I am organising at a glance.

| ID | Given | When | Then |
|---|---|---|---|
| AC-018 | I am signed in and own one or more events | I open my dashboard | I see each of my events with its name, date, place, maximum guests and current RSVP count |
| AC-019 | I am signed in and have not created any events | I open my dashboard | I see an empty state inviting me to create my first event |

### US-010: View per-event guest list and live count

**Priority:** critical

> As a signed-in organiser, I want to see the list of guests who have RSVPed to an event and a live count, so that I know who is coming and how many spots remain.

| ID | Given | When | Then |
|---|---|---|---|
| AC-020 | I own an event with RSVPs | I open that event | I see each guest's name and email and a count of RSVPs against the maximum guests |
| AC-021 | I am viewing an event's guest list | a new RSVP is accepted or a guest is removed | the displayed count reflects the current number of guests when I next load or refresh the view |

### US-011: Remove an individual guest to reopen a spot

**Priority:** high

> As a signed-in organiser, I want to remove a guest from an event, so that a cancelled or incorrect RSVP frees up a spot for someone else.

| ID | Given | When | Then |
|---|---|---|---|
| AC-022 | I own an event that is at maximum capacity | I remove a guest from it | that guest's record is deleted, the count decreases by one, and the event can accept one more RSVP |
| AC-023 | a guest was removed from an event | someone with the public link submits an RSVP using the removed guest's email | the RSVP is accepted as new because the earlier record no longer exists |

### US-012: Export an event's guest list as CSV

**Priority:** medium

> As a signed-in organiser, I want to export an event's guest list as a CSV file, so that I can use the attendee details outside the app.

| ID | Given | When | Then |
|---|---|---|---|
| AC-024 | I own an event with one or more guests | I choose to export its guest list | I receive a CSV file containing each guest's name and email for that event only |
| AC-025 | I own an event with no guests | I choose to export its guest list | I receive a CSV file with the header row and no guest rows |

## EPIC-004: Public RSVP Flow and Rules

Each event has a public, unguessable link where guests without an account enter their name and email to RSVP. The server enforces capacity and rejects duplicate emails for the same event. Guests cannot self-cancel or edit their RSVP; spots reopen only when an organiser removes a guest.

### US-013: Guest submits an RSVP via the public link

**Priority:** critical

> As a guest with an event's public link, I want to enter my name and email to RSVP without creating an account, so that I can confirm my attendance quickly.

| ID | Given | When | Then |
|---|---|---|---|
| AC-026 | I open the public link of an open event that is below capacity | I submit a valid name and email | my RSVP is recorded for that event and I see a confirmation that I am on the list |
| AC-027 | I open the public RSVP form | I submit it with a missing name or an invalid email | my RSVP is not recorded and I am shown which field needs correcting |
| AC-028 | an RSVP link uses an unguessable token and no one is signed in | a guest opens the link | the RSVP form is shown but no guest list or RSVP count for the event is revealed |

### US-014: Capacity enforcement at maximum guests

**Priority:** critical

> As a event organiser, I want the server to stop accepting RSVPs once an event reaches its maximum guests, so that the event is never overbooked.

| ID | Given | When | Then |
|---|---|---|---|
| AC-029 | an event has reached its maximum number of guests | a guest submits an RSVP via the public link | the server rejects the RSVP and the guest is told the event is full |
| AC-030 | an event has exactly one spot left | two guests submit RSVPs at the same time | only one RSVP is accepted and the other is rejected as full, so the count never exceeds the maximum |

### US-015: Reject duplicate email for the same event

**Priority:** high

> As a event organiser, I want a second RSVP with the same email for the same event to be rejected, so that each guest only appears once per event.

| ID | Given | When | Then |
|---|---|---|---|
| AC-031 | an email has already RSVPed to an event | the same email is submitted again for that event | the second RSVP is rejected and the guest is told they have already RSVPed |
| AC-032 | an email has RSVPed to one event | the same email RSVPs to a different event | the RSVP is accepted because duplicates are only blocked within the same event |

### US-016: Guests cannot self-cancel or edit their RSVP

**Priority:** medium

> As a event organiser, I want guests to be unable to cancel or change their own RSVP, so that spots only reopen through my action and the guest list stays under my control.

| ID | Given | When | Then |
|---|---|---|---|
| AC-033 | a guest has submitted an RSVP | the guest reopens the public link | no option is offered to edit or cancel the existing RSVP, and the only way the spot reopens is an organiser removing the guest |

## EPIC-005: Confirmation Emails

After a guest RSVPs, the app sends them a confirmation email via a transactional email service that requires an API key credential. This surfaces the open assumption that email delivery depends on a configured third-party service.

### US-017: Send confirmation email after RSVP

**Priority:** high

> As a guest who has RSVPed, I want to receive a confirmation email, so that I have a record that my RSVP was accepted.

| ID | Given | When | Then |
|---|---|---|---|
| AC-034 | my RSVP has been accepted for an event | the RSVP is recorded | a confirmation email is sent to the email I provided, identifying the event I RSVPed to |
| AC-035 | the transactional email service is configured with its API key credential (assumption: delivery depends on this external service, e.g. SendGrid or Amazon SES, with a key such as <email-service-api-key>) | a confirmation email is triggered | the email is handed to that service for delivery and a send failure does not undo the accepted RSVP |

## EPIC-006: Guest Data Privacy and Deletion

Guest personal data (name, email) is collected only to manage the RSVP, is visible only to the owning organiser, and is deletable by the organiser. Standard GDPR-style handling is assumed as no specific region or regulation was named.

### US-018: Guest data kept private to the owning organiser

**Priority:** high

> As a guest who provides my name and email, I want my details to be visible only to the event's organiser, so that my personal data is not exposed to others or to the public.

| ID | Given | When | Then |
|---|---|---|---|
| AC-036 | I have RSVPed to an event | anyone other than the event's owning organiser accesses the app or the public link | my name and email are not shown to them |
| AC-037 | guest data is collected (assumption: standard GDPR-style handling, no specific region named) | the data is stored and used | it is used solely to manage the RSVP for that event and is not shared for other purposes |

### US-019: Delete guest personal data

**Priority:** medium

> As a signed-in organiser, I want to delete a guest's personal data, so that I can honour removal requests and keep only data I still need.

| ID | Given | When | Then |
|---|---|---|---|
| AC-038 | I own an event containing a guest's record | I delete that guest's data | their name and email are permanently removed from the event and no longer appear in the guest list or export |
| AC-039 | I delete an entire event | the deletion completes | all guest personal data associated with that event is removed as well |

## EPIC-007: Platform and Cost Model

The product is delivered as a responsive web application backed by a server-side relational database, usable on desktop and mobile browsers, with no native mobile app. It is free with no payments or paid plans. These surface the platform and payments assumptions.

### US-020: Responsive web app on desktop and mobile browsers

**Priority:** medium

> As a organiser or guest, I want the app to work on both desktop and mobile browsers, so that I can use it from whatever device I have to hand.

| ID | Given | When | Then |
|---|---|---|---|
| AC-040 | I open the app (assumption: responsive web app with a server-side relational database, no native mobile app) | I view any organiser page or the public RSVP form on a small mobile screen or a large desktop screen | the layout adapts so content and actions remain usable without horizontal scrolling or overlap |

### US-021: Free app with no payments

**Priority:** low

> As a organiser, I want to use the app without any charges or paid plans, so that I can organise events at no cost.

| ID | Given | When | Then |
|---|---|---|---|
| AC-041 | I use any feature of the app (assumption: the app is free with no payment, billing or paid plans) | I create events, collect RSVPs or export guest lists | I am never asked for payment and no feature is locked behind a paid plan |
<!-- sdlc:auto:end epics -->
