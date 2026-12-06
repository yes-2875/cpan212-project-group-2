import { rateLimit } from 'express-rate-limit';
const TEN_MINUTES = 15 * 60 * 1000;

// Rate limiting for register and login routes.
// Each IP address gets 5 failed tries every 10 minutes, counted for both routes together
// A 6th failed try gets a 429 with the error message in the JSON shape.
// Restarting the API resets the failed attempts count to 0
export const loginLimiter = rateLimit({
  windowMs: TEN_MINUTES,
  limit: 5,
  message: { error: { message: "Too many failed attempts. Wait 10 minutes and try again." } },
  
  skipSuccessfulRequests: true,
  standardHeaders: 'draft-8',
  legacyHeaders: false
});