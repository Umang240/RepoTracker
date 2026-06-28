import express from "express";
import { createIssue,
    updateIssueById,
    deleteIssueById,
    getAllIssues,
    getIssueById
 } from "../Controllers/issueController.js";

const router = express.Router();

router.post("/create/:repoId", createIssue);
router.put("/update/:id", updateIssueById);
router.delete("/delete/:id", deleteIssueById);
router.get("/all/:id", getAllIssues);
router.get("/:id", getIssueById);

export default router;