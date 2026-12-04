import User from "../models/User.js";

const requireAuth = async (req, res, next) => {
    try {
        // Check if the user is logged in
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        // Find the user using the session ID
        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        // Make the logged-in user available to other routes
        req.user = user;

        next();
    } catch (error) {
        next(error);
    }
};

export default requireAuth;