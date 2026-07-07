import express from "express";
import userRouter from "./user_router.js";
import repoRouter from "./repo_router.js";
import issueRouter from "./issue_router.js";

const mainRouter = express.Router();

mainRouter.get("/", (req,res) => {
    res.send("Welcome to RepTarcker");
});

mainRouter.use("/users", userRouter);
mainRouter.use("/repo", repoRouter);
mainRouter.use("/issue", issueRouter);
// mainRouter.use("/ai", aiRouter);

export default mainRouter;