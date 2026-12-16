# Module 01: Authentication & Identity Management (`auth`)

## Purpose
Provides institutional account registration, scrypt password hashing, stateless HMAC-SHA256 JWT access tokens, stateful refresh session tracking, and logout revocation.

## Database Tables
- `users`: Stores identity credentials, role (`student`, `faculty`, `advisor`, `staff`, `admin`), status, and login timestamps.
- `auth_sessions`: Tracks hashed refresh tokens, user-agent/IP metadata, expiration, and revocation timestamps.
- `password_resets`: Stores time-bound password reset verification codes.

## REST API Endpoints
- `POST /api/auth/register` — Create a new campus account.
- `POST /api/auth/login` — Authenticate credentials and issue access + refresh tokens.
- `POST /api/auth/refresh` — Mint a new access token from an active refresh session.
- `POST /api/auth/logout` — Revoke an active refresh session.
- `GET /api/auth/me` — Return the authenticated user's profile.
- `GET /api/auth/users` — List campus accounts with optional role filtering.
