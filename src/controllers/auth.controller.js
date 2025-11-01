const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const connectDB = require("../db");

exports.register = async (req, res) => {
  try {
    const { username, password, role } = req.body;
    if (!username || !password) {
      return res.status(403).json({ message: "need username and password" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const userRole = role || "user";

    const [result] = await connectDB.query("INSERT INTO users (username, passwordHash, role) VALUES (?, ?, ?)", [username, passwordHash, userRole]);
    res.status(201).json({ message: "resgister success", id: result.insertId });
  } catch {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ message: "username already exist" });
    }
    return res.status(500).json({ message: "server error", error: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const [users] = await connectDB.query("SELECT * FROM users WHERE username = ?", [username]);

    if (users.length === 0) {
      return res.status(401).json({ message: "wrong username or password" });
    }

    const user = users[0];
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return res.status(401).json({ message: "wrong username or password" });
    }

    const payload = { id: user.id, username: user.username, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: "1h", algorithm: "HS256" });

    res.json({ message: "login success", token });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};
