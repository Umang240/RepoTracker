# RepoTracker Backend

This backend provides the Express API for RepoTracker, including authentication, repository management, and issue tracking.

## Authentication

Authentication now uses JWTs stored in an httpOnly cookie named `token`.

- `POST /api/users/signup` creates a new user and sets the auth cookie.
- `POST /api/users/login` authenticates a user and sets the auth cookie.
- Protected routes read the cookie through `authMiddleware`.
- Logout clears the cookie so the session is terminated.

## Main Features

- User signup/login and profile management
- Repository creation and retrieval
- Issue creation and management
- Middleware for authentication, authorization, error handling, and rate limiting

## Development

```bash
cd backend
npm install
npm start
```

The server listens on `process.env.PORT || 3000` and uses cookie-based authentication for protected routes.
