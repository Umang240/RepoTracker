import express from "express";
import { signup, login, getAllUsers, getUserProfile, updateUserProfile, deleteUserProfile } from "../Controllers/userController.js"

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/allUsers", getAllUsers);
router.get("/:id", getUserProfile);
router.put("/:id", updateUserProfile);
router.delete("/:id", deleteUserProfile);

export default router;

