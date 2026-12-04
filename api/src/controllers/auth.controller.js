import User from "../models/User.js";
import { HttpError } from "../lib/httpError.js";
import { SESSION_COOKIE_NAME } from "../session.js";
import { startUserSession, endUserSession } from "../lib/session.js";
import bcrypt from "bcryptjs";

const BCRYPT_COST = 12;

// Register a new user
export const register = async (req, res) => {
    
    if (!req.body) {
        throw new HttpError(400, "Validation failed", { body: 'Send a JSON object' });
    }
    
    const { password } = req.body;
    
    if (typeof password !== "string" || password.length < 8) {
        throw new HttpError(400, "Validation failed", { password: 'Password must be at least 8 characters' });
    }
    
    if (bcrypt.truncates(password)) {
        throw new HttpError(400, "Validation failed", { password: 'Password must be 72 bytes or fewer' });
    }

    const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

    const user = new User({
       name: req.body.name,
       email: req.body.email,
       passwordHash: passwordHash
    });
    
    try {
        await user.save();
    } catch(error) {
        if (error.code === 11000) {
            throw new HttpError(409, "An account with this email address already exists", { email: 'Already registered' });
        }
        throw error;
    }

    // Start a new session after registration
    await startUserSession(req, user);
    res.status(201).json({data: user});
};

// Log in an existing user
export const login = async (req, res) => {
    
    if (!req.body) {
        throw new HttpError(400, "Validation failed", { body: "Send a valid JSON object" });
    }
    
    const { email, password } = req.body;
    if (typeof email !== "string" || typeof password !== "string") {
        throw new HttpError(401, "Invalid email or password");
    }
    
    const user = await User.findOne({ email: email.trim().toLowerCase() });

    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
        throw new HttpError(401, "Invalid email or password");
    }

    // Regenerate the session after successful login
    await startUserSession(req, user);
    res.status(201).json({ data: user });
};

// Log out the current user
export const logout = async (req, res) => {
    await endUserSession(req);
    
    // Tell the browser the cookie should also be deleted
    res.clearCookie(SESSION_COOKIE_NAME);
    res.status(204).end();
};

// Get the currently logged-in user
export const getMe = (req, res) => {
    res.json({ data: req.user });
};