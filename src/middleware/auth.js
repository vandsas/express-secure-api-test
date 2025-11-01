const jwt = require("jsonwebtoken");

const authToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (token == null) {
    return res.status(401).json({ message: "token not found" });
  }

  jwt.verify(token, process.env.JWT_TOKEN, (err, userPayload) => {
    if (err) {
      return res.status(403).json({ message: "token not valid" });
    }

    req.user = userPayload;
    next();
  });
};

const authAdmin = (req, res, next) => {
  if (req.user.role != "admin") {
    return res.status(403).json({ message: "admin only" });
  }
  next();
};

module.exports = {
  authToken,
  authAdmin,
};
