import express from "express";
import {createRepo, 
    fetchRepositoriesForCurrentUser,
    fetchRepositoryById,
    fetchRepositoryByName,
    updateRepositoryById,
    toggleVisibilityById,
    deleteRepositoryById} from "../Controllers/repoController.js";

const router = express.Router();

router.post("/create", createRepo);
router.get("/fetch/:userId", fetchRepositoriesForCurrentUser);
router.get("/fetch-repo/:repoId", fetchRepositoryById);
router.get("/name/:name", fetchRepositoryByName);
router.put("/:repoId", updateRepositoryById);
router.patch("/:repoId/visibility", toggleVisibilityById);
router.delete("/:repoId", deleteRepositoryById);

export default router;
