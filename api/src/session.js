import session from "express-session";
import MongoStore from "connect-mongo";

export const SESSION_COOKIE_NAME = "connect.sid";

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

const secret = process.env.SESSION_SECRET;
const mongoUrl = process.env.MONGODB_URI;

if (!secret) {
    console.error("SESSION_SECRET is missing from the .env file");
    process.exit(1);
}

if (!mongoUrl) {
    console.error("MONGODB_URI is missing from the .env file");
    process.exit(1);
}

const store = MongoStore.create({ mongoUrl: mongoUrl, collectionName: 'sessions' });

const cookieSettings = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: SEVEN_DAYS,
};

export const sessionMiddleware = session({
    name: SESSION_COOKIE_NAME,
    secret,
    store,
    resave: false,
    
    saveUninitialized: false,
    cookie: cookieSettings
});