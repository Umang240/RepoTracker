# RepoTracker Architecture

## High-Level Architecture

```text
User
  │
  ▼
CLI (Yargs)
  │
  ▼
Command Handlers
  │
  ├── init
  ├── add
  ├── commit
  └── push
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
```

## Repository Structure

```text
.repotracker/
│
├── commits/
│   └── commitHash.json
│
├── objects/
│   └── objectHash
│
├── refs/
│   └── main
│
└── staging/
    └── index.json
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


## pull flow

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


## revert flow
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
