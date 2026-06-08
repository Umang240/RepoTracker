import fs from "fs/promises";
import path from "path";
import { s3, S3_BUCKET } from "../config/aws-config.js";

export async function pullRepo() {
  const repoPath = path.resolve(process.cwd(), ".repotracker");

  try {
    await fs.access(repoPath);

    const folders = ["commits", "objects", "refs"];

    for (const folder of folders) {
      console.log(`Pulling ${folder}...`);

      // 1. List files from S3
      const data = await s3.listObjectsV2({
        Bucket: S3_BUCKET,
        Prefix: `${folder}/`
      }).promise();

      const files = data.Contents || [];

      for (const fileObj of files) {
        const key = fileObj.Key; // e.g. commits/a1.json

        // 2. Get file from S3
        const fileData = await s3.getObject({
          Bucket: S3_BUCKET,
          Key: key
        }).promise();

        // 3. Convert key → local path
        const localPath = path.join(repoPath, key);

        // 4. Ensure folder exists
        await fs.mkdir(path.dirname(localPath), {
          recursive: true
        });

        // 5. Write file locally
        await fs.writeFile(localPath, fileData.Body);

        console.log(`Downloaded ${key}`);
      }
    }

    console.log("Pull completed successfully");

  } catch (err) {
    console.error("Pull failed:", err);
  }
}