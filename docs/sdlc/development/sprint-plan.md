# Sprint Plan

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start sprints -->
## Sprint 1: Sprint 1

Stand up organiser signup/login/session handling and the ability to create an event.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-001 | Story | Organiser signup with email and password | 5 | backend-agent | — |
| US-002 | Story | Organiser login | 3 | backend-agent | US-001 |
| US-003 | Story | Sign out and session expiry | 5 | backend-agent | US-002 |
| US-004 | Story | Create an event | 5 | backend-agent | US-002 |
| US-021 | Story | Free app with no payments | 1 | qa-agent | — |

## Sprint 2: Sprint 2

Add event editing/closing/deleting with ownership enforcement, the organiser dashboard, and the first public RSVP submission.

Capacity: 20 points · Committed: 19

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-005 | Story | Edit event details | 3 | backend-agent | US-004 |
| US-006 | Story | Cancel or close RSVPs for an event | 2 | backend-agent | US-004 |
| US-007 | Story | Delete an event | 3 | backend-agent | US-004 |
| US-008 | Story | Each organiser sees only their own events | 3 | security-agent | US-004 |
| US-009 | Story | Private dashboard of my events | 3 | frontend-agent | US-004, US-008 |
| US-013 | Story | Guest submits an RSVP via the public link | 5 | backend-agent | US-004 |

## Sprint 3: Sprint 3

Enforce capacity and duplicate-email rules on RSVPs, block guest self-service, send confirmation emails, and show the guest list with removal.

Capacity: 20 points · Committed: 20

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-010 | Story | View per-event guest list and live count | 5 | frontend-agent | US-013 |
| US-011 | Story | Remove an individual guest to reopen a spot | 2 | backend-agent | US-010 |
| US-014 | Story | Capacity enforcement at maximum guests | 5 | backend-agent | US-013 |
| US-015 | Story | Reject duplicate email for the same event | 2 | backend-agent | US-013 |
| US-016 | Story | Guests cannot self-cancel or edit their RSVP | 1 | frontend-agent | US-013 |
| US-017 | Story | Send confirmation email after RSVP | 5 | integration-agent | US-013 |

## Sprint 4: Sprint 4

Deliver CSV export, guest-data privacy and deletion, and responsive layout polish.

Capacity: 20 points · Committed: 10

| Key | Type | Title | Points | Role | Depends on |
|---|---|---|---|---|---|
| US-012 | Story | Export an event's guest list as CSV | 2 | backend-agent | US-010 |
| US-018 | Story | Guest data kept private to the owning organiser | 3 | security-agent | US-010, US-013 |
| US-019 | Story | Delete guest personal data | 2 | backend-agent | US-011 |
| US-020 | Story | Responsive web app on desktop and mobile browsers | 3 | frontend-agent | US-009, US-013 |

## Unscheduled

_Nothing unscheduled._
<!-- sdlc:auto:end sprints -->
