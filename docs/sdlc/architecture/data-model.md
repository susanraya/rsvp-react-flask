# Data Model

<!-- sdlc:auto:start entities -->
### organisers

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| email | citext | False | — | False |
| password_hash | text | False | — | False |
| is_active | boolean | False | — | False |
| created_at | timestamptz | False | — | False |

### sessions

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| token_hash | text | False | — | False |
| expires_at | timestamptz | False | — | False |
| revoked_at | timestamptz | False | — | True |
| created_at | timestamptz | False | — | False |

### events

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| organiser_id | uuid | False | organisers.id | False |
| name | text | False | — | False |
| event_date | date | False | — | False |
| place | text | False | — | False |
| max_guests | integer | False | — | False |
| public_token | text | False | — | False |
| status | text | False | — | False |
| created_at | timestamptz | False | — | False |

### guests

| Field | Type | PK | FK | Nullable |
|---|---|---|---|---|
| id | uuid | True | — | False |
| event_id | uuid | False | events.id | False |
| name | text | False | — | False |
| email | citext | False | — | False |
| created_at | timestamptz | False | — | False |
<!-- sdlc:auto:end entities -->

<!-- sdlc:auto:start relationships -->
| Source | Target | Type |
|---|---|---|
| organisers | sessions | one-to-many |
| organisers | events | one-to-many |
| events | guests | one-to-many |
<!-- sdlc:auto:end relationships -->

<!-- sdlc:auto:start er-diagram -->
```mermaid
erDiagram
  organisers {
    uuid id PK
    citext email
    text password_hash
    boolean is_active
    timestamptz created_at
  }
  sessions {
    uuid id PK
    uuid organiser_id FK
    text token_hash
    timestamptz expires_at
    timestamptz revoked_at
    timestamptz created_at
  }
  events {
    uuid id PK
    uuid organiser_id FK
    text name
    date event_date
    text place
    integer max_guests
    text public_token
    text status
    timestamptz created_at
  }
  guests {
    uuid id PK
    uuid event_id FK
    text name
    citext email
    timestamptz created_at
  }
  organisers ||--o{ sessions : "one-to-many"
  organisers ||--o{ events : "one-to-many"
  events ||--o{ guests : "one-to-many"
```
<!-- sdlc:auto:end er-diagram -->
