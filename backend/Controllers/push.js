import fs from "fs/promises";
import path from "path";
import { s3, S3_BUCKET } from "../config/aws-config.js";

export async function pushRepo() {
  const repoPath = path.resolve(
    process.cwd(),
    ".repotracker"
  );

  try {
    await fs.access(repoPath);

    const folders = [
      "commits",
      "objects",
      "refs",
    ];

    for (const folder of folders) {
      const folderPath = path.join(
        repoPath,
        folder
      );

      const files = await fs.readdir(
        folderPath
      );

      for (const file of files) {
        const filePath = path.join(
          folderPath,
          file
        );

        const content =
          await fs.readFile(filePath);

        const params = {
          Bucket: S3_BUCKET,
          Key: `${folder}/${file}`,
          Body: content,
        };

        await s3
          .upload(params)
          .promise();

        console.log(
          `Uploaded ${folder}/${file}`
        );
      }
    }

    console.log(
      "Repository pushed successfully"
    );

  } catch (err) {
    console.error(
      "Push failed:",
      err
    );
  }
}