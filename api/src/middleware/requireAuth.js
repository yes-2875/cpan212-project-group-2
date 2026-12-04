import User from "../models/User.js";
import { HttpError } from "../lib/httpError.js";

const requireAuth = async (req, res, next) => {
    const userId = req.session.userId;
    if (!userId) {
        throw new HttpError(401, 'Log in to do this');
    }

    // The session only holds the id. If the account was deleted since, treat it as logged out.
    const user = await User.findById(userId);
    if (!user) {
        throw new HttpError(401, 'Log in to do this');
    }

    req.user = user;
    next();
};


export default requireAuth;