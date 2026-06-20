import express from "express";
import { createIssue } from "../Controllers/issueController.js";

const router = express.Router();

router.post("/create", createIssue);

export default router;