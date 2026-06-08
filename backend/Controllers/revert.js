import fs from "fs/promises";
import path from "path";

async function exists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function restoreDirectoryFiles(commitDir) {
  const entries = await fs.readdir(commitDir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === "commit.json") continue;

    const srcPath = path.join(commitDir, entry.name);
    const restorePath = path.resolve(process.cwd(), entry.name);

    if (entry.isDirectory()) {
      await fs.mkdir(restorePath, { recursive: true });
      await restoreDirectoryFiles(srcPath);
      continue;
    }

    const content = await fs.readFile(srcPath, "utf-8");
    await fs.writeFile(restorePath, content);
    console.log(`Restored: ${entry.name}`);
  }
}

export async function revertRepo(commitHash) {

  // Locate the .repotracker directory
  const repoPath = path.resolve(
    process.cwd(),
    ".repotracker"
  );

  try {
    const commitFile = path.join(
      repoPath,
      "commits",
      `${commitHash}.json`
    );
    const commitDir = path.join(
      repoPath,
      "commits",
      commitHash
    );

    if (await exists(commitFile)) {
      const commitData = JSON.parse(
        await fs.readFile(commitFile, "utf-8")
      );
      const files = commitData.files || {};

      for (const [fileName, hash] of Object.entries(files)) {
        const objectPath = path.join(
          repoPath,
          "objects",
          hash
        );
        const content = await fs.readFile(objectPath, "utf-8");
        const restorePath = path.resolve(
          process.cwd(),
          fileName
        );
        await fs.writeFile(restorePath, content);
        console.log(`Restored: ${fileName}`);
      }
    } else if (await exists(commitDir)) {
      await restoreDirectoryFiles(commitDir);
    } else {
      throw new Error(`Commit not found: ${commitHash}`);
    }

    console.log(
      `Reverted to commit ${commitHash}`
    );

  } catch (err) {
    console.error(
      "Revert failed:",
      err
    );
  }
}
