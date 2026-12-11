<!-- sdlc:auto:start adr -->
# ADR-0002: Use Flask 3.0 for Backend

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Backend technology does the project use? Decided in architecture v1.

## Considered Options

- Flask 3.0
- FastAPI
- Django

## Decision Outcome

Chosen option: Flask 3.0, because The approved backend. Hosts the REST API, session validation, ownership checks, transactional capacity enforcement and the SendGrid call.

## Consequences

Minimal framework means session handling, validation and serialization are assembled from small libraries rather than provided out of the box, which suits this lightweight scope.
<!-- sdlc:auto:end adr -->