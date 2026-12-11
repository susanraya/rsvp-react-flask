# Architecture

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start narrative -->
## Overview

### ARCH-001 · approved · source: architecture:summary

Overall approved architecture (v1) for the RSVP app: React 19 SPA on its own origin, Flask 3.0 REST API on a separate origin, PostgreSQL 16 for all data, SendGrid for confirmation emails, hosted on AWS.

Organisers sign up/sign in with email+password via server-side sessions carried as an opaque Bearer token; they create/manage events, see only their own, view guest lists and live counts, export CSV, and delete guests/events for GDPR-style handling. Guests RSVP via an unguessable public link with no account; the database enforces capacity with a transactional check and per-event email uniqueness with a unique constraint so events are never overbooked and no email appears twice. A confirmation email is sent after each accepted RSVP; a send failure never undoes the RSVP.

### ARCH-002 · approved · source: architecture:component:web

React SPA (React 19) is the frontend component, serving all organiser and guest-facing screens.

Covers organiser sign-up/sign-in, dashboard, event editor with live count, and the public RSVP form. Stores the opaque session token and sends it as Authorization: Bearer on every API call. Responsive on mobile and desktop. Served on its own origin (static build, e.g. S3 + CloudFront).

### ARCH-003 · approved · source: architecture:component:api

Flask REST API (Flask 3.0) is the backend component handling auth, event ownership, RSVP intake, and email triggering.

Responsibilities: authentication and session management; event CRUD scoped to the owner; public RSVP intake with capacity and duplicate-email enforcement; guest removal and CSV export; triggering confirmation emails. Runs behind gunicorn on a small AWS compute node, on a separate origin from the SPA (Python 3.12 / Flask 3.0).

### ARCH-004 · approved · source: architecture:component:db

PostgreSQL 16 is the durable store for organisers, sessions, events and guests.

Enforces per-event email uniqueness via a unique constraint and capacity via a transactional count check. Encrypted at rest. Hosted as managed Amazon RDS.

### ARCH-005 · approved · source: architecture:component:email

SendGrid is the external transactional email service used for RSVP confirmations.

The API hands accepted-RSVP confirmation emails to SendGrid for delivery. Failures are logged and do not undo the RSVP.

### ARCH-006 · approved · source: architecture:critical_path:guest_rsvp

Critical path for guest RSVP submission with capacity and duplicate-email enforcement.

A guest opens the unguessable public link and submits name and email. The API validates input, then in a single transaction checks the event is open and below capacity and that the email is not already recorded, inserts the guest, then triggers the confirmation email. A race for the last spot is resolved by the DB so the count never exceeds the maximum.

### ARCH-007 · approved · source: architecture:critical_path:login

Critical path for organiser login using an opaque server-side session token.

Organiser submits email and password; the API verifies the password hash, creates a server-side session row with an opaque token and expiry, and returns the token in the response body. The SPA stores it and sends it as a Bearer header; sign-out and inactivity revoke/expire it.

### ARCH-008 · approved · source: architecture:entities

Data model has four tables: organisers, sessions, events, guests.

organisers: id, email, password_hash, is_active, created_at. sessions: id, organiser_id, token_hash, expires_at, revoked_at, created_at. events: id, organiser_id, name, event_date, place, max_guests, public_token, status, created_at. guests: id, event_id, name, email, created_at.

### ARCH-009 · approved · source: architecture:endpoints

Twelve REST endpoints cover auth, organiser event management, and public guest RSVP.

Auth: POST /auth/signup (rejects duplicate email / invalid email-password, naming the field), POST /auth/login (opaque token in body; generic failure message that doesn't reveal if email exists), POST /auth/logout (revokes current session). Organiser/events: GET /events (own events with name, date, place, max guests, live count); POST /events (create, generate unique public link, rejects missing fields or non-positive max_guests); GET /events/{id} (details + guest list + live count, refused if not owner); PATCH /events/{id} (edit fields; lowering max below current guest count rejected, no auto-removal); POST /events/{id}/close (closes to new RSVPs, guest list/count stay visible); DELETE /events/{id} (deletes event, cascade-deletes guests, public link stops resolving); GET /events/{id}/guests.csv (CSV export name,email; header-only if no guests); DELETE /events/{id}/guests/{guestId} (permanently removes guest, decreases count, reopens a spot). Public: GET /public/events/{token} (form data: name, date, place, open/closed, full/not-full; never returns guest list or count); POST /public/events/{token}/rsvps (records RSVP; validates name/email, enforces open status, transactional capacity + per-event email uniqueness, triggers confirmation email).

### ARCH-010 · approved · source: architecture:deployment_nodes

Four deployment nodes on AWS: static SPA hosting, API compute, managed database, and external email SaaS.

SPA Hosting: React 19 static build served over HTTPS (e.g. S3 + CloudFront) on its own origin. API Service: Flask 3.0 behind gunicorn on a small AWS compute node, Python 3.12 / Flask 3.0, separate origin. Database: PostgreSQL 16 on Amazon RDS (managed). Email Provider: SendGrid transactional email (SaaS, external API).

### ARCH-011 · approved · source: architecture:tech_decision:frontend

Frontend stack decision: React 19, over Vue or Svelte.

Builds the handful of responsive screens (sign-in, event list, event editor with live count, public RSVP form) as a single-page app on its own origin that stores the session token and sends it as a Bearer header.

### ARCH-012 · approved · source: architecture:tech_decision:backend

Backend stack decision: Flask 3.0, over FastAPI or Django.

Hosts the REST API, session validation, ownership checks, transactional capacity enforcement and the SendGrid call.

### ARCH-013 · approved · source: architecture:tech_decision:database

Database stack decision: PostgreSQL 16, over MySQL or SQLite.

A unique constraint on (event_id, email) rejects duplicate RSVPs and a transactional count check prevents overbooking even under concurrent submissions; per-event counts and CSV export are simple queries.

### ARCH-014 · approved · source: architecture:tech_decision:cloud

Cloud decision: AWS, over Google Cloud or Azure.

Hosts the SPA, the Flask API and managed PostgreSQL (RDS) with encryption at rest and in transit, keeping deletable guest personal data in one managed place for GDPR-style handling, and scales down to very low cost.
<!-- sdlc:auto:end narrative -->

<!-- sdlc:auto:start building-blocks -->
## Building Block View

| ID | Name | Technology | Responsibility | Depends on |
|---|---|---|---|---|
| web | React SPA | React 19 | Organiser sign-up/sign-in, dashboard, event editor with live count, and the public RSVP form; stores the opaque session token and sends it as Authorization: Bearer on every API call; responsive on mobile and desktop. | api |
| api | Flask REST API | Flask 3.0 | Authentication and session management, event CRUD scoped to the owner, public RSVP intake with capacity and duplicate-email enforcement, guest removal and CSV export, and triggering confirmation emails. | db, email |
| db | PostgreSQL Database | PostgreSQL 16 | Durable storage of organisers, sessions, events and guests; enforces per-event email uniqueness via a unique constraint and capacity via a transactional count check; encrypted at rest. | — |
| email | Confirmation Email Service | SendGrid | Hands accepted-RSVP confirmation emails to SendGrid for delivery; failures are logged and do not undo the RSVP. | — |

```mermaid
graph TD
  c_web["React SPA"]
  c_api["Flask REST API"]
  c_db["PostgreSQL Database"]
  c_email["Confirmation Email Service"]
  c_web --> c_api
  c_api --> c_db
  c_api --> c_email
```
<!-- sdlc:auto:end building-blocks -->

<!-- sdlc:auto:start runtime -->
## Runtime View

### Guest RSVP with capacity and duplicate enforcement

A guest opens the unguessable public link, submits name and email; the API validates input, in a single transaction checks the event is open and below capacity and that the email is not already recorded, inserts the guest, then triggers the confirmation email. A race for the last spot is resolved by the DB so the count never exceeds the maximum.

- **Components:** web, api, db, email
- **Modules:** rsvp_routes, event_service, guest_repository, email_service
- **Key functions:** submit_rsvp(public_token, name, email), reserve_spot_in_transaction(event_id, email), send_confirmation(event, guest_email)

```mermaid
sequenceDiagram
  participant G as Guest
  participant W as React SPA
  participant A as Flask API
  participant D as PostgreSQL
  participant E as SendGrid
  G->>W: Open public link and submit name, email
  W->>A: POST /public/events/{token}/rsvps
  A->>A: Validate name and email
  A->>D: BEGIN - lock event row, count guests, check open and capacity
  D-->>A: Below capacity and email not present
  A->>D: INSERT guest, COMMIT
  D-->>A: Committed or unique-violation
  A->>E: Send confirmation email
  E-->>A: Accepted or error (logged, RSVP stands)
  A-->>W: 201 You are on the list
  W-->>G: Confirmation shown
```

### Organiser login with opaque session token

Organiser submits email and password; the API verifies the password hash, creates a server-side session row with an opaque token and expiry, and returns the token in the response body. The SPA stores it and sends it as a Bearer header; sign-out and inactivity revoke/expire it.

- **Components:** web, api, db
- **Modules:** auth_routes, auth_service, session_repository, password_hasher
- **Key functions:** login(email, password), verify_password(hash, password), create_session(organiser_id), revoke_session(token)

```mermaid
sequenceDiagram
  participant O as Organiser
  participant W as React SPA
  participant A as Flask API
  participant D as PostgreSQL
  O->>W: Enter email and password
  W->>A: POST /auth/login
  A->>D: Fetch organiser by email
  D-->>A: Organiser with password hash
  A->>A: Verify hash, generic failure if no match
  A->>D: INSERT session with opaque token and expiry
  A-->>W: 200 token in body
  W->>W: Store token
  W->>A: GET /events with Authorization Bearer token
  A->>D: Validate token not expired or revoked
  A-->>W: 200 only this organiser's events
```
<!-- sdlc:auto:end runtime -->

<!-- sdlc:auto:start deployment-view -->
## Deployment View

| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Hosting | React 19 static build served over HTTPS (e.g. S3 + CloudFront) on its own origin | Static assets | CDN-backed, no app scaling needed | dev |
| API Service | Flask 3.0 behind gunicorn on a small AWS compute node on a separate origin | Python 3.12 / Flask 3.0 | Single small instance for small-scale use (NFR-009) | dev |
| Database | PostgreSQL 16 (Amazon RDS, managed) | PostgreSQL 16 | Single small instance, encrypted at rest | dev |
| Email Provider | SendGrid transactional email (SaaS) | External API | Managed by provider, free tier | dev |

| Source | Target | Protocol |
|---|---|---|
| SPA Hosting | API Service | HTTPS |
| API Service | Database | TLS/PostgreSQL |
| API Service | Email Provider | HTTPS |

```mermaid
graph LR
  n_SPA_Hosting["SPA Hosting<br/>React 19 static build served over HTTPS (e.g. S3 + CloudFront) on its own origin"]
  n_API_Service["API Service<br/>Flask 3.0 behind gunicorn on a small AWS compute node on a separate origin"]
  n_Database["Database<br/>PostgreSQL 16 (Amazon RDS, managed)"]
  n_Email_Provider["Email Provider<br/>SendGrid transactional email (SaaS)"]
  n_SPA_Hosting -->|"HTTPS"| n_API_Service
  n_API_Service -->|"TLS/PostgreSQL"| n_Database
  n_API_Service -->|"HTTPS"| n_Email_Provider
```
<!-- sdlc:auto:end deployment-view -->

<!-- sdlc:auto:start decisions -->
## Architecture Decisions

| Layer | Choice | ADR |
|---|---|---|
| Frontend | React 19 | [ADR-0001](adr/frontend.md) |
| Backend | Flask 3.0 | [ADR-0002](adr/backend.md) |
| Database | PostgreSQL 16 | [ADR-0003](adr/database.md) |
| Cloud | AWS | [ADR-0004](adr/cloud.md) |
<!-- sdlc:auto:end decisions -->

<!-- sdlc:auto:start links -->
## Related Documents

- [Data Model](data-model.md)
- [API Specification](api/openapi.yaml)
- [Architecture Decision Records](adr/README.md)
<!-- sdlc:auto:end links -->
