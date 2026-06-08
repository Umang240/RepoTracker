import fs from "fs/promises";
import path from "path";
import crypto from "crypto";

export async function addFile(fileName) {
  const repoPath = path.resolve(process.cwd(), ".repotracker");

  // Check repository exists
  try {
    await fs.access(repoPath);
  } catch {
    console.log("Not a RepoTracker repository");
    return;
  }

  const filePath = path.resolve(process.cwd(), fileName);

  // Read file
  const content = await fs.readFile(filePath, "utf-8");

  // Generate hash
  const hash = crypto.createHash("sha1").update(content).digest("hex");

  // Store object
  const objectPath = path.join(repoPath, "objects", hash);
  await fs.writeFile(objectPath, content);

  // Update staging index
  const indexPath = path.join(repoPath, "staging", "index.json");
  let index = {};

  try {
    const data = await fs.readFile(indexPath, "utf-8");
    index = JSON.parse(data);
  } catch {
    index = {};
  }

  index[fileName] = hash;
  await fs.writeFile(indexPath, JSON.stringify(index, null, 2));

  console.log(`${fileName} added to staging area`);
}
