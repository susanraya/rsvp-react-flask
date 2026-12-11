# Planning

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
### PLAN-EPIC-001 · approved · source: planning:EPIC-001

Organisers sign up and sign in with email and password to manage their own events privately.

Passwords are stored hashed, sessions are used for login, and signing out or a configured inactivity timeout ends active sessions. No social login or multi-factor authentication is included at this scope.

**Related:** US-001, US-002, US-003

### PLAN-EPIC-002 · approved · source: planning:EPIC-002

Organisers create events with name, date, place and maximum guests, and can edit, close/cancel RSVPs, and delete events they own.

Each organiser can only see and manage their own events.

**Related:** US-004, US-005, US-006, US-007, US-008

### PLAN-EPIC-003 · approved · source: planning:EPIC-003

Organisers have a private dashboard listing their events and, per event, a guest list with a live RSVP count.

Organisers can remove an individual guest to reopen a spot and export an event's guest list as CSV. Guest lists and counts stay private to the owning organiser.

**Related:** US-009, US-010, US-011, US-012

### PLAN-EPIC-004 · approved · source: planning:EPIC-004

Each event has a public, unguessable link where guests without an account enter name and email to RSVP.

The server enforces capacity and rejects duplicate emails for the same event. Guests cannot self-cancel or edit their RSVP; spots reopen only when an organiser removes a guest.

**Related:** US-013, US-014, US-015, US-016

### PLAN-EPIC-005 · approved · source: planning:EPIC-005

After a guest RSVPs, the app sends them a confirmation email via a transactional email service requiring an API key credential.

This surfaces the open assumption that email delivery depends on a configured third-party service.

**Related:** US-017

### PLAN-EPIC-006 · approved · source: planning:EPIC-006

Guest personal data (name, email) is collected only to manage the RSVP, visible only to the owning organiser, and deletable by them.

Standard GDPR-style handling is assumed as no specific region or regulation was named.

**Related:** US-018, US-019

### PLAN-EPIC-007 · approved · source: planning:EPIC-007

The product is delivered as a responsive web app backed by a server-side relational database, usable on desktop and mobile, with no native app, and is free with no payments.

These surface the platform and payments assumptions.

**Related:** US-020, US-021
<!-- sdlc:auto:end narrative -->
