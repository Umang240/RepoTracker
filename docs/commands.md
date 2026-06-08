# RepoTracker Commands

## Initialize Repository

```bash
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
node server.js push
```

Actions:

1. Reads commits
2. Reads objects
3. Reads refs
4. Uploads repository data to AWS S3

---

## Upcoming Commands

### Log

```bash
node server.js log
```

Display commit history.

### Checkout

```bash
node server.js checkout <commitHash>
```

Restore repository state.

### Branch

```bash
node server.js branch <branchName>
```

Create a new branch.

### Merge

```bash
node server.js merge <branchName>
```

Merge branches.

```
```
