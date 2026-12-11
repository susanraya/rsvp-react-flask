"""Request and response models shared across the API's endpoints."""

from pydantic import BaseModel, EmailStr, Field


class SignupRequest(BaseModel):
    """Body of POST /auth/signup."""

    email: EmailStr
    password: str = Field(min_length=8, description="Plain password; never stored as-is.")


class SignupResponse(BaseModel):
    """Body returned once an organiser account is created.

    `sessionToken` is set when the new account is signed in immediately; it is
    omitted when the organiser is instead prompted to sign in.
    """

    id: str
    email: EmailStr
    sessionToken: str | None = None


class ErrorOut(BaseModel):
    """Shared error body for every error response across the API."""

    code: str
    message: str
    field: str | None = None
