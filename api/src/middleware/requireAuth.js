import User from "../models/User.js";
import Watchlist from "../models/Watchlist.js";
import { HttpError } from "../lib/httpError.js";

// This validation middleware should precede a route that requires a logged-in user.
// 401 for no session otherwise the user goes in req.user for the route's controller.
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

export const checkWatchlistCreator = (watchlist, user) => {
    if (!watchlist.userId || !(watchlist.userId.equals(user._id))) {
        throw new HttpError(403, 'Only the creator of this watchlist can do this');
    }
};

export const checkWatchlistEntryCreator = async (entry, user) => {
    
    const watchlist = await Watchlist.findById(entry.watchlistId);
    if (!watchlist.userId || !(watchlist.userId.equals(user._id))) {
        throw new HttpError(403, 'Only the creator of this watchlist can do this');
    }
};


export default requireAuth;