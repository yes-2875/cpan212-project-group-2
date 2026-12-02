import User from "../models/User.js";

// Register a new user
export const register = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({ email: normalizedEmail });

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        const user = await User.create({
            email: normalizedEmail,
            password
        });

        // Start a new session after registration
        req.session.regenerate((error) => {
            if (error) return next(error);

            req.session.userId = user._id.toString();

            req.session.save((error) => {
                if (error) return next(error);

                res.status(201).json({
                    message: "Registration successful",
                    user
                });
            });
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email is already registered"
            });
        }

        next(error);
    }
};

// Log in an existing user
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select("+password");

        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // Regenerate the session after successful login
        req.session.regenerate((error) => {
            if (error) return next(error);

            req.session.userId = user._id.toString();

            req.session.save((error) => {
                if (error) return next(error);

                res.status(200).json({
                    message: "Login successful",
                    user
                });
            });
        });
    } catch (error) {
        next(error);
    }
};

// Log out the current user
export const logout = (req, res, next) => {
    req.session.destroy((error) => {
        if (error) return next(error);

        res.clearCookie("connect.sid");

        res.status(200).json({
            message: "Logout successful"
        });
    });
};

// Get the currently logged-in user
export const getMe = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "You must be logged in"
            });
        }

        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({
                message: "You must be logged in"
            });
        }

        res.status(200).json({ user });
    } catch (error) {
        next(error);
    }
};