import { ErrorRequestHandler } from "express";

export const stripeErrorHandler: ErrorRequestHandler = async (err, req, res, next) => {

    // Stripe card error (e.g., card declined)
    if (err.type === 'StripeCardError') {
        res.status(402).json({
            status: 402,
            name: err.type,
            message: err.message || "There was an issue with your card.",
        });
        return;
    }

    // Too many requests to Stripe API
    if (err.type === 'StripeRateLimitError') {
        res.status(429).json({
            status: 429,
            name: err.type,
            message: "Too many requests. Please try again later.",
        });
        return;
    }

    // Invalid parameters passed to Stripe API
    if (err.type === 'StripeInvalidRequestError') {
        res.status(400).json({
            status: 400,
            name: err.type,
            message: "Invalid parameters were supplied. Please check your input.",
        });
        return;
    }

    // Internal Stripe API error
    if (err.type === 'StripeAPIError') {
        res.status(500).json({
            status: 500,
            name: err.type,
            message: "An internal error occurred with Stripe. Please try again later.",
        });
        return;
    }

    // Network communication error with Stripe
    if (err.type === 'StripeConnectionError') {
        res.status(503).json({
            status: 503,
            name: err.type,
            message: "Network communication issue. Please try again.",
        });
        return;
    }

    // Authentication error with Stripe (e.g., wrong API key)
    if (err.type === 'StripeAuthenticationError') {
        res.status(401).json({
            status: 401,
            name: err.type,
            message: "Authentication failed. Please check your API keys.",
        });
        return;
    }

    next(err);
};
