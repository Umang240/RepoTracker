import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export async function commit(message) {
  const repoPath = path.resolve(
    process.cwd(),
    ".repotracker"
  );

  try {
    // Check repository exists
    await fs.access(repoPath);

    // Paths
    const indexPath = path.join(
      repoPath,
      "staging",
      "index.json"
    );

    const headPath = path.join(repoPath, "HEAD");

    // Read staging index
    let stagedFiles = {};

    try {
      const data = await fs.readFile(indexPath, "utf-8");
      stagedFiles = JSON.parse(data);
    } catch {
      console.log("Nothing staged to commit");
      return;
    }

    if (Object.keys(stagedFiles).length === 0) {
      console.log("Nothing to commit");
      return;
    }

    const headContent = await fs.readFile(headPath, "utf-8");
    const currentBranch = headContent
      .trim()
      .replace(/^ref:\s*refs\//, "");

    const branchPath = path.join(repoPath, "refs", currentBranch);

    let parentCommit = "";
    try {
      parentCommit = await fs.readFile(branchPath, "utf-8");
    } catch {
      parentCommit = "";
    }

    // Create commit object
    const commitData = {
      message,
      timestamp: new Date().toISOString(),
      parent: parentCommit || null,
      files: stagedFiles,
    };

    // Generate commit hash
    const commitHash = crypto
      .createHash("sha1")
      .update(JSON.stringify(commitData))
      .digest("hex");

    // Save commit metadata
    const commitPath = path.join(repoPath, "commits", `${commitHash}.json`);
    await fs.writeFile(commitPath, JSON.stringify(commitData, null, 2));

    // Update branch reference
    await fs.writeFile(branchPath, commitHash);

    // Clear staging
    await fs.writeFile(indexPath, JSON.stringify({}, null, 2));
    console.log(`Commit created successfully: ${commitHash}`);


  } catch (err) {
    console.error("Commit failed:", err);
  }
}