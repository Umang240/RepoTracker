import express from "express";
import {
  signup,
  login,
  getAllUsers,
  getUserProfile,
  updateUserProfile,
  deleteUserProfile,
  getCurrentUser
} from "../Controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { signupLimiter } from "../middleware/rateLimiter.js";
import { loginLimiter } from "../middleware/rateLimiter.js";
import { logout } from "../Controllers/userController.js";

const router = express.Router();

router.post("/signup", signupLimiter, signup);
router.post("/login", loginLimiter, login);
router.get("/allUsers", authMiddleware, getAllUsers);
router.get("/me", authMiddleware, getCurrentUser);
router.get("/:id", authMiddleware, getUserProfile);
router.put("/:id", authMiddleware, updateUserProfile);
router.delete("/:id", authMiddleware, deleteUserProfile);
router.post("/logout", logout);

export default router;



