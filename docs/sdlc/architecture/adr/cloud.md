<!-- sdlc:auto:start adr -->
# ADR-0004: Use AWS for Cloud

Status: Accepted  
Date: 2026-12-11

## Context and Problem Statement

Which Cloud technology does the project use? Decided in architecture v1.

## Considered Options

- AWS
- Google Cloud
- Azure

## Decision Outcome

Chosen option: AWS, because The approved cloud. Hosts the SPA, the Flask API and managed PostgreSQL (RDS) with encryption at rest and in transit, keeping deletable guest personal data in one managed place for GDPR-style handling, and scales down to very low cost.

## Consequences

Managing separate SPA hosting, compute and RDS is slightly more setup than an all-in-one PaaS, but gives clear GDPR-friendly data residency and security controls.
<!-- sdlc:auto:end adr -->