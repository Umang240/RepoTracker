# RepoTracker

RepoTracker is a Git-inspired version control system with a Node.js backend API. It combines repository management concepts such as initialization, staging, commits, and remote synchronization with MongoDB-backed models for users, repositories, and issues.

## Features

* Initialize and manage repository objects
* Git-style add/commit/push/pull/revert flows
* Backend API with Express and MongoDB
* User signup, login, and full user CRUD operations with JWT authentication
* Repository CRUD endpoints for create, fetch, update, visibility toggle, and delete
* Issue CRUD endpoints for create, fetch, update, and delete
* User, repository, and issue data models
* AWS S3 support for remote repository storage

## Tech Stack

* Node.js
* JavaScript (ES Modules)
* Express
* MongoDB
* Mongoose
* AWS S3
* Yargs (CLI)
* Crypto (SHA-1 hashing)

## Backend Models

* **User** — username, email, password, GitHub username, bio, repositories, followed users, starred repositories
* **Repository** — name, description, content entries, visibility, owner, linked issues
* **Issue** — title, description, status, linked repository

## Authentication API

The backend exposes user authentication endpoints through the API router:

* `POST /api/users/signup` — creates a new user, hashes the password, and returns a JWT token
* `POST /api/users/login` — verifies credentials and returns a JWT token

The backend also supports user CRUD and profile management:

* `GET /api/users/allUsers` — retrieves all user profiles (excluding passwords)
* `GET /api/users/:id` — retrieves a single user profile by id
* `PUT /api/users/:id` — updates a user profile (email and/or password)
* `DELETE /api/users/:id` — deletes a user profile

The backend also supports repository CRUD management via `/api/repo`:

* `POST /api/repo/create` — create a new repository
* `GET /api/repo/fetch/:userId` — list repositories for a user
* `GET /api/repo/fetch-repo/:repoId` — fetch a repository by id
* `GET /api/repo/name/:name` — fetch a repository by name
* `PUT /api/repo/:repoId` — update repository content or description
* `PATCH /api/repo/:repoId/visibility` — toggle public/private visibility
* `DELETE /api/repo/:repoId` — delete a repository

The backend also exposes issue management endpoints through `/api/issue`:

* `POST /api/issue/create/:repoId` — create a new issue for a repository
* `GET /api/issue/all/:id` — list all issues for a repository
* `GET /api/issue/:id` — fetch a single issue by id
* `PUT /api/issue/update/:id` — update an issue title, description, or status
* `DELETE /api/issue/delete/:id` — delete an issue by id

Signup expects `username`, `email`, and `password` in the request body. Login expects `email` and `password`. Update expects optional `email` and/or `password` fields. All endpoints use `JWT_SECRET_KEY` to sign tokens for auth flows.

## Project Structure

```text
backend/
  ├── Controllers/
  ├── config/
  ├── models/
  │   ├── issue_model.js
  │   ├── repo_model.js
  │   └── user_model.js
  ├── routes/
  ├── server.js
  ├── package.json
docs/
README.md
```

## Running the Backend

```bash
cd backend
npm install
npm start
```

The backend starts an Express server on `process.env.PORT || 3000` and connects to MongoDB using `process.env.MONGODB_URI`.

## Commands

The repository includes CLI-style command handlers for version control actions and a backend API layer. Example repository operations are:

```bash
cd backend
node server.js init
node server.js add <filename>
node server.js commit "message"
node server.js push
node server.js pull
node server.js revert <commit.hash>
```

The API also supports user management via HTTP endpoints:

```bash
POST /api/users/signup
POST /api/users/login
GET /api/users/allUsers
GET /api/users/:id
PUT /api/users/:id
DELETE /api/users/:id
```

## Current Progress

* ✅ Backend Express API server
* ✅ User signup and login endpoints with JWT auth
* ✅ MongoDB user/repository/issue models
* ✅ Git-inspired repository operations
* ✅ AWS S3 integration for remote storage

## Learning Goals

* Understand Git internals
* Learn content-addressable storage
* Build a Node.js API with Express and MongoDB
* Implement backend data models for users, repos, and issues
* Explore cloud storage integration using AWS S3


