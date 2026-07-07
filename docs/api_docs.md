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
  "userId": "<created-user-id>"
}
```

### Notes

* The password is hashed before storage.
* On successful signup, the backend sets an httpOnly cookie named `token` containing the JWT.
* The client should rely on the cookie for authentication rather than storing the token in localStorage.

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
  "userId": "<authenticated-user-id>"
}
```

### Notes

* On successful login, the backend sets an httpOnly cookie named `token` containing the JWT.
* The browser will automatically send this cookie with subsequent requests when the app is served from the same origin.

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

## Issue API Documentation

Issue endpoints are mounted under the `/api/issue` route prefix.

### Create Issue

Create a new issue for a repository.

#### Endpoint

```http
POST /api/issue/create/:repoId
```

#### Request Body

```json
{
  "title": "Bug in repository setup",
  "description": "The repo initialization flow is failing"
}
```

#### Response

```json
{
  "message": "Issue created successfully!",
  "issue": {
    "_id": "issue-id",
    "title": "Bug in repository setup",
    "description": "The repo initialization flow is failing",
    "status": "open",
    "repository": "repo-id"
  }
}
```

### Get All Issues for a Repository

Retrieve all issues linked to a repository.

#### Endpoint

```http
GET /api/issue/all/:id
```

### Get Issue by ID

Retrieve a single issue by its MongoDB ID.

#### Endpoint

```http
GET /api/issue/:id
```

### Update Issue

Update the title, description, or status of an existing issue.

#### Endpoint

```http
PUT /api/issue/update/:id
```

#### Request Body

```json
{
  "title": "Updated issue title",
  "status": "closed"
}
```

### Delete Issue

Delete an issue by ID.

#### Endpoint

```http
DELETE /api/issue/delete/:id
```

---

## Authentication

Protected routes now require a valid JWT that is stored in an httpOnly cookie named `token`.

* `POST /api/users/signup` and `POST /api/users/login` remain public.
* The backend sets the cookie on successful signup/login and clears it on logout.
* Browser-based clients automatically send the cookie with requests to the same origin.
* API clients should use cookie-based auth (for example, `credentials: 'include'` in fetch/XHR requests) instead of sending a bearer token in the `Authorization` header.
* All user, repository, and issue routes listed below now use `authMiddleware` and require authentication.
* The backend also includes rate limiting middleware for common abuse points:
  * `POST /api/users/signup` — limited to 10 requests per hour
  * `POST /api/users/login` — limited to 5 requests per 15 minutes
  * `POST /api/repo/create` — limited to 50 requests per hour
  * `POST /api/issue/create/:repoId` — limited to 50 requests per hour
* All responses use JSON format.
* The user model includes fields such as `username`, `email`, `password`, `githubUsername`, `bio`, `repositories`, `followedUsers`, and `starRepos`.

---

# Repository API Documentation

Repository endpoints are mounted under the `/api/repo` route prefix.

## Create Repository

Create a new repository object.

### Endpoint

```http
POST /api/repo/create
```

### Request Body

```json
{
  "owner": "<user-id>",
  "name": "my-repo",
  "description": "A sample repository",
  "visibility": true,
  "content": ["initial file content"],
  "issues": []
}
```

### Response

```json
{
  "message": "Repository created!",
  "repositoryID": "<created-repo-id>"
}
```

---

## Fetch Repositories for User

Retrieve all repositories owned by a user.

### Endpoint

```http
GET /api/repo/fetch/:userId
```

### Parameters

* `userId` — MongoDB user ID

### Response

```json
{
  "repositories": [
    {
      "_id": "<repo-id>",
      "name": "my-repo",
      "description": "A sample repository",
      "visibility": true,
      "owner": {
        "_id": "<user-id>",
        "username": "alice",
        "email": "alice@example.com"
      },
      "content": ["initial file content"],
      "issues": []
    }
  ]
}
```

---

## Fetch Repository by ID

Retrieve a repository by its id.

### Endpoint

```http
GET /api/repo/fetch-repo/:repoId
```

### Parameters

* `repoId` — MongoDB repository ID

### Response

```json
{
  "message": "Repository fetched successfully",
  "repository": {
    "_id": "<repo-id>",
    "name": "my-repo",
    "description": "A sample repository",
    "visibility": true,
    "owner": {
      "_id": "<user-id>",
      "username": "alice",
      "email": "alice@example.com"
    },
    "content": ["initial file content"],
    "issues": []
  }
}
```

---

## Fetch Repository by Name

Retrieve a repository by name.

### Endpoint

```http
GET /api/repo/name/:name
```

### Parameters

* `name` — repository name

### Response

```json
{
  "repository": {
    "_id": "<repo-id>",
    "name": "my-repo",
    "description": "A sample repository",
    "visibility": true,
    "owner": {
      "_id": "<user-id>",
      "username": "alice",
      "email": "alice@example.com"
    },
    "content": ["initial file content"],
    "issues": []
  }
}
```

---

## Update Repository

Update repository content and/or description.

### Endpoint

```http
PUT /api/repo/:repoId
```

### Parameters

* `repoId` — MongoDB repository ID

### Request Body

```json
{
  "content": "new file content",
  "description": "Updated description"
}
```

### Response

```json
{
  "message": "Repository updated successfully!",
  "repository": {
    "_id": "<repo-id>",
    "name": "my-repo",
    "description": "Updated description",
    "visibility": true,
    "owner": "<user-id>",
    "content": ["initial file content", "new file content"],
    "issues": []
  }
}
```

---

## Toggle Repository Visibility

Toggle repository visibility between public and private.

### Endpoint

```http
PATCH /api/repo/:repoId/visibility
```

### Parameters

* `repoId` — MongoDB repository ID

### Response

```json
{
  "message": "Repository is now Public",
  "repository": {
    "_id": "<repo-id>",
    "visibility": true,
    ...
  }
}
```

---

## Delete Repository

Delete a repository by its id.

### Endpoint

```http
DELETE /api/repo/:repoId
```

### Parameters

* `repoId` — MongoDB repository ID

### Response

```json
{
  "message": "Repository deleted successfully!"
}
```
