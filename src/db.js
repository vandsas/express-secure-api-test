const mysql = require("mysql2/promise");
require("dotenv").config();

const connectDB = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

connectDB
  .getConnection()
  .then((connection) => {
    console.log("connection database success");
    connection.release();
  })
  .catch((err) => {
    console.error("error to connect database", err.message);
  });

module.exports = connectDB;
