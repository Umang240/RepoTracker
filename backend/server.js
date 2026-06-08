import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import { initRepo } from "./Controllers/init.js";
import { addFile } from "./Controllers/add.js";
import { commit } from "./Controllers/commit.js";
import { pushRepo } from "./Controllers/push.js";
import {pullRepo} from "./Controllers/pull.js";
import { revertRepo } from "./Controllers/revert.js"

yargs(hideBin(process.argv))
  .command(
    "init",
    "Initialize repository",
    () => {},
    () => {
      console.log("repo initialized");
      initRepo();
    }
  )
  .command(
    "add <file>",
    "Stage the file",
    (yargs) => {
      yargs.positional("file", {
        describe: "File to add",
        type: "string"
      });
    },
    async (argv) => {
      console.log("adding a file", argv.file);
      await addFile(argv.file);
    }
  )
  .command(
    "commit <message>",
    "Commit changes",
    (yargs) => {
      yargs.positional("message", {
        describe: "Commit message",
        type: "string"
      });
    },
    async (argv) => {
      console.log("commit =>", argv.message);
      await commit(argv.message);
    }
  )
   .command(
  "push",
  "Push repository to S3",
  {},
  async () => {
    await pushRepo();
  }
  )
  .command(
    "pull",
    "pull commits from s3",
    {},
    async () => {
      await pullRepo();
  }
  )
  .command(
  "revert <commitHash>",
  "Revert repository to a commit",
  (yargs) => {
    yargs.positional("commitHash", {
      describe: "Commit hash to revert to",
      type: "string"
    });
  },
  async (argv) => {
    console.log("commit reverted successfully");
    await revertRepo(argv.commitHash);
  }
  )
  .demandCommand(1, "Please provide a command")
  .help()
  .parse();