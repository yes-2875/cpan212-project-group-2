import User from "../models/User.js";

const requireAuth = async (req, res, next) => {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const user = await User.findById(req.session.userId);

        if (!user) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        // Make the logged-in user available to the route
        req.user = user;

        next();
    } catch (error) {
        next(error);
    }
};

export default requireAuth;