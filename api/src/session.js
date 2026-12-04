import session from "express-session";
import MongoStore from "connect-mongo";

export const SESSION_COOKIE_NAME = "connect.sid";

const SEVEN_DAYS = 7 * 24 * 60 * 60;

const createSessionMiddleware = () => {
    if (!process.env.SESSION_SECRET) {
        throw new Error("SESSION_SECRET is missing from the .env file");
    }

    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is missing from the .env file");
    }

    return session({
        name: SESSION_COOKIE_NAME,
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            mongoUrl: process.env.MONGODB_URI,
            collectionName: "sessions",
        }),

        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
            maxAge: SEVEN_DAYS * 1000,
        }
    });
};

export default createSessionMiddleware;