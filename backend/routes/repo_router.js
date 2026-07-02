import express from "express";
import {
  createRepo,
  fetchRepositoriesForCurrentUser,
  fetchRepositoryById,
  fetchRepositoryByName,
  updateRepositoryById,
  toggleVisibilityById,
  deleteRepositoryById,
} from "../Controllers/repoController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { repoCreateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/create", authMiddleware, repoCreateLimiter, createRepo);
router.get("/fetch/:userId", authMiddleware, fetchRepositoriesForCurrentUser);
router.get("/fetch-repo/:repoId", authMiddleware, fetchRepositoryById);
router.get("/name/:name", authMiddleware, fetchRepositoryByName);
router.put("/:repoId", authMiddleware, updateRepositoryById);
router.patch("/:repoId/visibility", authMiddleware, toggleVisibilityById);
router.delete("/:repoId", authMiddleware, deleteRepositoryById);

export default router;
