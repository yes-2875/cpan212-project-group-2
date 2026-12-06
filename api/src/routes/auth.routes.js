import express from "express";
import requireAuth from "../middleware/requireAuth.js";
import { loginLimiter } from "../middleware/rateLimiter.js";

import {
    register,
    login,
    logout,
    getMe
} from "../controllers/auth.controller.js";

const router = express.Router();

// Register a new account
router.post("/register", loginLimiter, register);

// Log in
router.post("/login", loginLimiter, login);

// Log out
router.post("/logout", logout);

// Get the current user
router.get("/me", requireAuth, getMe);

export default router;