const mysql = require("mysql");
require("dotenv").config();

// MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // Update this with your MySQL password
  database: "medhub",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err);
  } else {
    console.log("✅ Connected to MySQL Database!");
  }
});

module.exports = db;
