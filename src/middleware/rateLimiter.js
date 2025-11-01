const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 7 * 30 * 1000,
  max: 16,
  standardHeaders: true,
  legacyHeaders: false,
  message: "too much API request",
});

const authLimiter = rateLimit({
  windowMs: 2 * 30 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: "too much authentication request",
});

module.exports = {
  apiLimiter,
  authLimiter,
};
