const depthLimit = require('graphql-depth-limit');
const rateLimit = require('express-rate-limit');

function createRateLimiter() {
    return rateLimit({
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 300, // limit per IP
        standardHeaders: true,
        legacyHeaders: false
    });
}

module.exports = { depthLimit, createRateLimiter };
