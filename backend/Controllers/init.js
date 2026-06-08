import fs from "fs/promises";
import path from "path";

export async function initRepo() {
  const repoPath = path.resolve(process.cwd(), ".repotracker");

  try {
    // Check if repo already exists
    try {
      await fs.access(repoPath);
      console.log("Repository already exists");
      return;
    } catch {}

    // Create repository structure
    await fs.mkdir(repoPath);

    await fs.mkdir(path.join(repoPath, "commits"));
    await fs.mkdir(path.join(repoPath, "objects"));
    await fs.mkdir(path.join(repoPath, "refs"));
    await fs.mkdir(path.join(repoPath, "staging"));

    // HEAD file
    await fs.writeFile(
      path.join(repoPath, "HEAD"),
      "ref: refs/main"
    );

    // Default branch
    await fs.writeFile(
      path.join(repoPath, "refs", "main"),
      ""
    );

    // Config
    await fs.writeFile(
      path.join(repoPath, "config.json"),
      JSON.stringify(
        {
          version: "1.0.0",
        },
        null,
        2
      )
    );

    console.log("Repository initialized successfully!");
  } catch (err) {
    console.error("Error initializing repository:", err);
  }
}

