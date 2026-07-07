# RepoTracker Commands

## Backend Server

The backend runs an Express API server that connects to MongoDB and exposes repository-related services.

```bash
cd backend
npm install
npm start
```

The server listens on `process.env.PORT || 3000` and includes a health route at `GET /`.

---

## User Authentication

The API includes signup and login routes under the `/api/users` prefix.

### Signup

```bash
POST /api/users/signup
```

Request body:

```json
{
	"username": "alice",
	"email": "alice@example.com",
	"password": "your-password"
}
```

Sets an httpOnly `token` cookie and returns the created user id when the user is created successfully.

### Login

```bash
POST /api/users/login
```

Request body:

```json
{
	"email": "alice@example.com",
	"password": "your-password"
}
```

Sets an httpOnly `token` cookie and returns the authenticated user id when credentials are valid.

---

## Initialize Repository

```bash
cd backend
node server.js init
```

Creates:

```text
.repotracker/
├── commits/
├── objects/
├── refs/
└── staging/
```

---

## Add File

```bash
cd backend
node server.js add app.js
```

Actions:

1. Reads file content
2. Generates SHA-1 hash
3. Stores object in `objects/`
4. Updates `staging/index.json`

---

## Commit Changes

```bash
cd backend
node server.js commit "Initial commit"
```

Actions:

1. Reads staged files
2. Creates commit metadata
3. Generates commit hash
4. Stores commit in `commits/`
5. Updates `refs/main`

---

## Push Repository

```bash
cd backend
node server.js push
```

Actions:

1. Reads commits
2. Reads objects
3. Reads refs
4. Uploads repository data to AWS S3

---

## Pull Repository

Pull repository data from AWS S3.

```bash
cd backend
node server.js pull
```

Actions:

- Download commits
- Download objects
- Download refs
- Update local repository

---

## Revert Repository

Restore repository files from a previous commit.

```bash
cd backend
node server.js revert <commitHash>
```

Actions:

- Read commit metadata
- Locate objects
- Restore file contents

---

## Backend Models

The backend defines the following MongoDB models in `backend/models`:

* `User` — username, email, password, githubUsername, bio, repositories, followedUsers, starRepos
* `Repository` — name, description, content, visibility, owner, issues
* `Issue` — title, description, status, repository

---

## Notes

This repository combines version control operations with a backend data model layer for user authentication, repository, and issue management.
```


