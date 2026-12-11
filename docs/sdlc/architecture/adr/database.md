<!-- sdlc:auto:start adr -->
# ADR-0003: Use PostgreSQL 16 for Database

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Database technology does the project use? Decided in architecture v1.

## Considered Options

- PostgreSQL 16
- MySQL
- SQLite

## Decision Outcome

Chosen option: PostgreSQL 16, because The approved database. A unique constraint on (event_id, email) rejects duplicate RSVPs and a transactional count check prevents overbooking even under concurrent submissions; per-event counts and CSV export are simple queries.

## Consequences

A relational schema requires migrations as the model evolves, which is a reasonable cost for the integrity guarantees the RSVP rules need.
<!-- sdlc:auto:end adr -->