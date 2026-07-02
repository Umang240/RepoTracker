import express from "express";
import {
  createIssue,
  updateIssueById,
  deleteIssueById,
  getAllIssues,
  getIssueById,
} from "../Controllers/issueController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { issueLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/create/:repoId", authMiddleware, issueCreateLimiter, createIssue);
router.put("/update/:id", authMiddleware, updateIssueById);
router.delete("/delete/:id", authMiddleware, deleteIssueById);
router.get("/all/:id", authMiddleware, getAllIssues);
router.get("/:id", authMiddleware, getIssueById);

export default router;