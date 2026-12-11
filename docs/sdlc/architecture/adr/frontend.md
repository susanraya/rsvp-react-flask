<!-- sdlc:auto:start adr -->
# ADR-0001: Use React 19 for Frontend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Frontend technology does the project use? Decided in architecture v1.

## Considered Options

- React 19
- Vue
- Svelte

## Decision Outcome

Chosen option: React 19, because The approved frontend. Builds the handful of responsive screens (sign-in, event list, event editor with live count, public RSVP form) as a single-page app on its own origin that stores the session token and sends it as a Bearer header.

## Consequences

A separate SPA origin means auth cannot use cookies, so the design uses an opaque token in the Authorization header; state and routing are handled client-side.
<!-- sdlc:auto:end adr -->