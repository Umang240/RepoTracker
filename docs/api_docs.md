# RepoTracker User API Documentation

This document describes the user-related API endpoints exposed by the RepoTracker backend.
The user APIs are mounted under the `/api/users` route prefix.

## Base URL

All user routes use the following base path:

```text
/api/users
```

---

## Signup

Create a new user account.

### Endpoint

```http
POST /api/users/signup
```

### Request Body

```json
{
  "username": "alice",
  "email": "alice@example.com",
  "password": "your-password"
}
```

### Response

```json
{
  "message": "Signup successful",
  "token": "<jwt-token>",
  "userId": "<created-user-id>"
}
```

### Notes

* The password is hashed before storage.
* The response includes a JWT token for authenticated requests.

---

## Login

Authenticate an existing user and receive a JWT token.

### Endpoint

```http
POST /api/users/login
```

### Request Body

```json
{
  "email": "alice@example.com",
  "password": "your-password"
}
```

### Response

```json
{
  "message": "Login successful",
  "token": "<jwt-token>",
  "userId": "<authenticated-user-id>"
}
```

---

## Get All Users

Retrieve a list of all user profiles.

### Endpoint

```http
GET /api/users/allUsers
```

### Response

Returns an array of user objects, excluding password fields.

Example:

```json
[
  {
    "_id": "642c9f8d6f1d2c001a8b4f3c",
    "username": "alice",
    "email": "alice@example.com",
    "githubUsername": "aliceGH",
    "bio": "Full-stack developer",
    "repositories": [],
    "followedUsers": [],
    "starRepos": []
  }
]
```

---

## Get User Profile

Retrieve a single user profile by user ID.

### Endpoint

```http
GET /api/users/:id
```

### Parameters

* `id` — MongoDB user ID

### Response

Returns the user object without the password field.

Example:

```json
{
  "_id": "642c9f8d6f1d2c001a8b4f3c",
  "username": "alice",
  "email": "alice@example.com",
  "githubUsername": "aliceGH",
  "bio": "Full-stack developer",
  "repositories": [],
  "followedUsers": [],
  "starRepos": []
}
```

---

## Update User Profile

Update a user's email and/or password.

### Endpoint

```http
PUT /api/users/:id
```

### Parameters

* `id` — MongoDB user ID

### Request Body

The following fields are optional; at least one should be provided.

```json
{
  "email": "new-email@example.com",
  "password": "new-password"
}
```

### Response

```json
{
  "message": "Profile updated successfully",
  "user": {
    "_id": "642c9f8d6f1d2c001a8b4f3c",
    "username": "alice",
    "email": "new-email@example.com",
    "githubUsername": "aliceGH",
    "bio": "Full-stack developer",
    "repositories": [],
    "followedUsers": [],
    "starRepos": []
  }
}
```

### Notes

* Password updates are hashed before storage.

---

## Delete User Profile

Delete a user by ID.

### Endpoint

```http
DELETE /api/users/:id
```

### Parameters

* `id` — MongoDB user ID

### Response

```json
{
  "message": "User profile deleted successfully"
}
```

---

## Notes

* User endpoints are currently unauthenticated in this implementation; add middleware if JWT-protected access is required.
* All responses use JSON format.
* The user model includes fields such as `username`, `email`, `password`, `githubUsername`, `bio`, `repositories`, `followedUsers`, and `starRepos`.
