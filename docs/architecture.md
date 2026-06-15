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
  └── revert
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
```

## Backend Data Model

* **User**
  * username, email, password
  * githubUsername, bio
  * repositories, followedUsers, starRepos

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
