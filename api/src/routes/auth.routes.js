import express from "express";

import { register, login, logout, getMe } from "../controllers/auth.controller.js";

import { rateLimit } from "express-rate-limit";

const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many registration attempts. Please try again later."
    }
});

const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        message: "Too many login attempts. Please try again later."
    }
});

const router = express.Router();

// Register a new account
router.post("/register", registerLimiter, register);

// Log in
router.post("/login", loginLimiter, login);

// Log out
router.post("/logout", logout);

// Get the current user
router.get("/me", getMe);

export default router;