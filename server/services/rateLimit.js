import {rateLimit} from "express-rate-limit";

// General API rate limiter

export const generalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// Authentication rate limiter
export const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many authentication attempts. Try again later."
    }
});

// AI rate limiter
export const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        success: false,
        message: "AI request limit reached. Please try again later."
    }
});

// Understand the configuration
// Take this example:
// windowMs: 15 * 60 * 1000,
// limit: 10
// - windowMs: The time window is 15 minutes.
// - limit: A client can make up to 10 requests during that window.
// - After exceeding the limit, the middleware rejects further requests until the window resets.
// Why do we have different limits?
// - Login and registration need stricter protection against automated attempts.
// - AI endpoints may incur API costs, so they need their own limits.
// - Other API requests can have a more generous limit.