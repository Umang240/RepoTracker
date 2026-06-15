# RepoTracker

RepoTracker is a Git-inspired version control system with a Node.js backend API. It combines repository management concepts such as initialization, staging, commits, and remote synchronization with MongoDB-backed models for users, repositories, and issues.

## Features

* Initialize and manage repository objects
* Git-style add/commit/push/pull/revert flows
* Backend API with Express and MongoDB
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

## Project Structure

```text
backend/
  ├── Controllers/
  ├── config/
  ├── models/
  │   ├── issue_model.js
  │   ├── repo_model.js
  │   └── user_model.js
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

## Current Progress

* ✅ Backend Express API server
* ✅ MongoDB user/repository/issue models
* ✅ Git-inspired repository operations
* ✅ AWS S3 integration for remote storage

## Learning Goals

* Understand Git internals
* Learn content-addressable storage
* Build a Node.js API with Express and MongoDB
* Implement backend data models for users, repos, and issues
* Explore cloud storage integration using AWS S3


