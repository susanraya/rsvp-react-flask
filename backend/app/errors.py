"""Error codes the API returns.

One constant per error an endpoint can return: its HTTP status, the field it
names (when it names one) and a short message. Routes declare these in their
`responses` mapping and pair them with the shared `ErrorOut` model.
"""

from typing import Final, TypedDict


class ErrorCode(TypedDict):
    status: int
    code: str
    message: str
    field: str | None


EMAIL_ALREADY_REGISTERED: Final[ErrorCode] = {
    "status": 409,
    "code": "email_already_registered",
    "message": "An account already exists for this email address.",
    "field": "email",
}

INVALID_EMAIL: Final[ErrorCode] = {
    "status": 422,
    "code": "invalid_email",
    "message": "Enter a valid email address.",
    "field": "email",
}

WEAK_PASSWORD: Final[ErrorCode] = {
    "status": 422,
    "code": "weak_password",
    "message": "Password does not meet the minimum requirements.",
    "field": "password",
}
