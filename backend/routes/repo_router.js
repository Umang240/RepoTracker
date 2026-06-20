import express from "express";
import {repoFetch} from "../Controllers/repoController.js";

const router = express.Router();

router.post("/fetch", repoFetch);

export default router;
