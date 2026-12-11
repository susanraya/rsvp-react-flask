"""Views for the auth component.

The component that owns the organiser signup endpoint. Every view is a stub
returning a placeholder; the shape comes from the approved API spec, the
behaviour does not exist yet.
"""

from flask_openapi3 import APIBlueprint

from app.schemas import ErrorOut, SignupRequest, SignupResponse
from app.stubs import not_implemented

bp = APIBlueprint("auth", __name__)


@bp.post(
    "/auth/signup",
    responses={201: SignupResponse, 409: ErrorOut, 422: ErrorOut},
)
def post_auth_signup(body: SignupRequest) -> dict[str, str]:
    """Create an organiser account; rejects an already-registered email and invalid
    email/password, naming the field to correct."""
    return not_implemented("POST /auth/signup")
