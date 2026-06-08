# RepoTracker
```
RepoTracker is a Git-inspired version control system built with MERN stack. It implements core version control concepts such as repository initialization, object storage, commits, staging, and remote synchronization using AWS S3.

## Features

* Initialize a repository (`init`)
* Add files to staging (`add`)
* Store file contents as objects using SHA-1 hashing
* Create commits with metadata (`commit`)
* Push commits and objects to AWS S3 (`push`)
* Git-inspired repository architecture

## Tech Stack

* Node.js
* JavaScript (ES Modules)
* AWS S3
* Yargs (CLI)
* Crypto (SHA-1 hashing)

## Project Structure

```text
.repotracker/
│
├── commits/
├── objects/
├── refs/
└── staging/
```

## Commands

```bash
node server.js init
node server.js add <filename>
node server.js commit "message"
node server.js push
node server.js pull
node server.js revert <commit.hash>
```

## Current Progress

* ✅ init
* ✅ add
* ✅ commit
* ✅ push
* ✅ pull
* ✅ revert

## Learning Goals

* Understand Git internals
* Learn content-addressable storage
* Implement distributed version control concepts
* Explore cloud storage integration using AWS S3

```

