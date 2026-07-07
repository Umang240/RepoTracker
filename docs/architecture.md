# RepoTracker Architecture

## High-Level Architecture

```text
Client
  │
  ▼
CLI / Express API
  │
  ▼
Backend Controllers
  │
  ├── init
  ├── add
  ├── commit
  ├── push
  ├── pull
  ├── revert
  └── user auth (signup/login)
  │
  ▼
Repository Engine
  │
  ├── objects/
  ├── commits/
  ├── refs/
  └── staging/
  │
  ▼
AWS S3 (Remote Storage)

Meanwhile:

Express API
  │
  ▼
MongoDB / Mongoose
  ├── User
  ├── Repository
  └── Issue

User management flow:

Client
  │
  ▼
API endpoints
  ├── POST /api/users/signup
  ├── POST /api/users/login
  ├── GET /api/users/allUsers
  ├── GET /api/users/:id
  ├── PUT /api/users/:id
  └── DELETE /api/users/:id
  │
  ▼
Controllers / MongoDB

Authentication flow:

User client
  │
  ▼
POST /api/users/signup or /api/users/login
  │
  ▼
user_router.js -> userController.js
  │
  ▼
Hash password / compare password
  │
  ▼
Create JWT token
  │
  ▼
Set `token` as an httpOnly cookie
  │
  ▼
authMiddleware reads the cookie on protected requests
  │
  ▼
MongoDB User collection
```

## Backend Data Model

* **User**
  * username, email, password
  * githubUsername, bio
  * repositories, followedUsers, starRepos
  * JWT token stored in an httpOnly cookie after signup/login

* **Repository**
  * name, description, content entries
  * visibility, owner reference
  * linked issues

* **Issue**
  * title, description, status
  * repository reference

## Repository Structure

```text
backend/
├── Controllers/
├── config/
├── models/
│   ├── issue_model.js
│   ├── repo_model.js
│   └── user_model.js
├── routes/
│   └── user_router.js
├── server.js
└── package.json

.repotracker/
├── commits/
├── objects/
├── refs/
└── staging/
```

## Add Flow

```text
File
  │
  ▼
Read Content
  │
  ▼
Generate SHA-1 Hash
  │
  ▼
Store in objects/
  │
  ▼
Update staging/index.json
```

## Commit Flow

```text
Read Staging
  │
  ▼
Create Commit Metadata
  │
  ▼
Generate Commit Hash
  │
  ▼
Store in commits/
  │
  ▼
Update refs/main
```

## Push Flow

```text
Local Repository
  │
  ├── commits/
  ├── objects/
  └── refs/
  │
  ▼
AWS S3 Bucket
```

## Pull Flow

```text
AWS S3 Bucket
 │
 ▼
Download Commits
 │
 ▼
Download Objects
 │
 ▼
Download Refs
 │
 ▼
Update Local Repository
```

## Revert Flow

```text
Commit Hash
 │
 ▼
Read Commit Metadata
 │
 ▼
Get Object Hashes
 │
 ▼
Read Objects
 │
 ▼
Restore Files
```
