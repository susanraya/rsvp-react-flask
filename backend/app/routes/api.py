"""Views for API.

Endpoints the approved API spec declares without naming a component that owns them.

Every view is a stub returning a placeholder. The shape comes from the approved
API spec; the behaviour does not exist yet.
"""

from flask_openapi3 import APIBlueprint
from pydantic import BaseModel

from app.stubs import not_implemented

bp = APIBlueprint("api", __name__)


@bp.post("/auth/login")
def post_auth_login() -> dict[str, str]:
    """Authenticate; returns an opaque session token in the body. Generic failure message that
    does not reveal whether the email exists."""
    return not_implemented("POST /auth/login")


@bp.post("/auth/logout")
def post_auth_logout() -> dict[str, str]:
    """Revoke the current session server-side."""
    return not_implemented("POST /auth/logout")


@bp.get("/events")
def get_events() -> dict[str, str]:
    """List only the signed-in organiser's events with name, date, place, max guests and current
    RSVP count."""
    return not_implemented("GET /events")


@bp.post("/events")
def post_events() -> dict[str, str]:
    """Create an event owned by the caller and generate its unique public RSVP link; rejects
    missing fields or a non-positive max_guests."""
    return not_implemented("POST /events")


class GetEventsByIdPath(BaseModel):
    id: str


@bp.get("/events/<id>")
def get_events_by_id(path: GetEventsByIdPath) -> dict[str, str]:
    """Event details plus guest list and live count; refused if the caller does not own it."""
    return not_implemented("GET /events/{id}")


class PatchEventsByIdPath(BaseModel):
    id: str


@bp.patch("/events/<id>")
def patch_events_by_id(path: PatchEventsByIdPath) -> dict[str, str]:
    """Edit name, date, place or max guests; lowering max below current guest count is rejected
    and no guests are auto-removed."""
    return not_implemented("PATCH /events/{id}")


class PostEventsByIdClosePath(BaseModel):
    id: str


@bp.post("/events/<id>/close")
def post_events_by_id_close(path: PostEventsByIdClosePath) -> dict[str, str]:
    """Close the event to new RSVPs; guest list and count stay visible to the owner."""
    return not_implemented("POST /events/{id}/close")


class DeleteEventsByIdPath(BaseModel):
    id: str


@bp.delete("/events/<id>")
def delete_events_by_id(path: DeleteEventsByIdPath) -> dict[str, str]:
    """Delete the event and cascade-delete all its guest records (GDPR-style removal); its public
    link stops resolving."""
    return not_implemented("DELETE /events/{id}")


class GetEventsByIdGuestsCsvPath(BaseModel):
    id: str


@bp.get("/events/<id>/guests.csv")
def get_events_by_id_guests_csv(path: GetEventsByIdGuestsCsvPath) -> dict[str, str]:
    """Export the event's guest list as CSV (name,email); an event with no guests returns the
    header row only."""
    return not_implemented("GET /events/{id}/guests.csv")


class DeleteEventsByIdGuestsByGuestidPath(BaseModel):
    id: str
    guestId: str


@bp.delete("/events/<id>/guests/<guestId>")
def delete_events_by_id_guests_by_guestid(path: DeleteEventsByIdGuestsByGuestidPath) -> dict[str, str]:
    """Remove a guest, permanently deleting their name and email, decreasing the count and
    reopening a spot."""
    return not_implemented("DELETE /events/{id}/guests/{guestId}")


class GetPublicEventsByTokenPath(BaseModel):
    token: str


@bp.get("/public/events/<token>")
def get_public_events_by_token(path: GetPublicEventsByTokenPath) -> dict[str, str]:
    """Public RSVP form data for the event (name, date, place, open/closed, full/not-full); never
    returns the guest list or count."""
    return not_implemented("GET /public/events/{token}")


class PostPublicEventsByTokenRsvpsPath(BaseModel):
    token: str


@bp.post("/public/events/<token>/rsvps")
def post_public_events_by_token_rsvps(path: PostPublicEventsByTokenRsvpsPath) -> dict[str, str]:
    """Record a guest RSVP; validates name and email, enforces open status, capacity in a
    transaction and per-event email uniqueness, then triggers a confirmation email."""
    return not_implemented("POST /public/events/{token}/rsvps")
