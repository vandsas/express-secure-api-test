const express = require("express");
const { apiLimiter, authLimiter } = require("./src/middleware/rateLimiter");
const mainroute = require("./src/routes");

require("dotenv").config();
const port = process.env.PORT || 3000;

const app = express();

app.use(express.json());

app.use("/api", apiLimiter);
app.use("/api/auth", authLimiter);

app.use("/api", mainroute);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
