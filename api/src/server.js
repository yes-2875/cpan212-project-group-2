import mongoose from 'mongoose';
import express from "express";
import helmet from "helmet";

import watchlistsRouter from "./routes/watchlists.routes.js";
import watchlistEntriesRouter from "./routes/watchlistEntries.routes.js";
import externalRouter from "./routes/external.routes.js";
import authRouter from "./routes/auth.routes.js";

import errorHandler from "./middleware/errorHandler.js";
import requestLogger from "./middleware/requestLogger.js";
import connectDB from "./db/connect.js";
import { sessionMiddleware } from "./session.js";

const app = express();
const PORT = process.env.PORT || 4000;

// The web frontend on port 3000 forwards every /api request to this API, and tells it the browser's
// address in an X-Forwarded-For header. Trusting 1 proxy makes req.ip that browser's address,
// so the login limit counts each person on their own instead of everyone together.
app.set('trust proxy', 1);

// General middleware
app.use(helmet());
app.use(requestLogger);
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: false, limit: '10kb' }));

// Connect to MongoDB before starting the server
await connectDB();

// Session middleware
app.use(sessionMiddleware);

// /api/health route
app.get('/api/health', (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ status: 'error', database: 'disconnected' });
    return;
  }
  
  res.status(200).json({ status: 'ok', database: 'connected' });
});

// Authentication routes
app.use("/api/auth", authRouter);

// Watchlist routes
app.use("/api/watchlists", watchlistsRouter);

// Watchlist entry routes
app.use("/api/watchlist-entries", watchlistEntriesRouter);

// External API searching route
app.use("/api/anime", externalRouter);

// Handle unknown endpoints
app.use((req, res, next) => {
  const error = new Error(
    `${req.method} ${req.originalUrl}: Endpoint not found`
  );
  error.status = 404;
  next(error);
});

// Error handler
app.use(errorHandler);

const server = app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Server running at http://localhost:${PORT}`);
});

// Graceful shutdown of server to prevent data loss
const shutDown = () => {
  console.log("Shutting down...");
  server.close(async() => {
    await mongoose.connection.close();
    process.exit(0);
  });
};

// Render closes the server with SIGTERM,
// Ctrl + C on the terminal does so with SIGINT.
process.on('SIGTERM', shutDown);
process.on('SIGINT', shutDown);