# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to AWS Amplify. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| SPA Hosting | React 19 static build served over HTTPS (e.g. S3 + CloudFront) on its own origin | Static assets | CDN-backed, no app scaling needed | dev |
| API Service | Flask 3.0 behind gunicorn on a small AWS compute node on a separate origin | Python 3.12 / Flask 3.0 | Single small instance for small-scale use (NFR-009) | dev |
| Database | PostgreSQL 16 (Amazon RDS, managed) | PostgreSQL 16 | Single small instance, encrypted at rest | dev |
| Email Provider | SendGrid transactional email (SaaS) | External API | Managed by provider, free tier | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p4d20632abf3b.dshared.amplifyapp.local

**Backend URL:** https://4d20632abf3b.local.awsapprunner.local

**Database:** PostgreSQL · aisdlc_4d20632abf3b

**Version:** 16ca3879249d

**Commit:** `16ca387`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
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
<!-- sdlc:auto:end topology -->
