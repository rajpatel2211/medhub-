require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mysql = require("mysql");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const sendSms = require('./sendSms'); // Import the sendSms file



const app = express(); // ✅ Define `app` first
app.use(cors());
app.use(express.json());
app.post('/api/send-sms', (req, res) => {
  const query = "SELECT * FROM users";  // Adjust query as per your database structure

  db.query(query, (err, result) => {
    if (err) {
      console.error("❌ Error fetching users:", err);
      return res.status(500).send("Error fetching users");
    }

    console.log("Fetched users:", result);  // Log the fetched users to verify
    sendSms.sendExpiryReminderSMS(result);  // Call the function here
    res.send('Reminders sent successfully');
  });
});

 
const PORT = process.env.PORT || 5001;
const SECRET_KEY = process.env.SECRET_KEY;
const ADMIN_EMAIL = process.env.EMAIL_USER;
const ADMIN_PASSWORD = process.env.EMAIL_PASS;
// ====== MySQL Database Connection ======
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "medhub",
});

db.connect((err) => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

// ====== Middleware for Authentication ======
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log("🔎 Auth Header:", authHeader); // Debugging log ✅

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized: No token provided" });
  }

  const token = authHeader.split(" ")[1];
  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
    req.userId = decoded.id;
    req.isAdmin = decoded.isAdmin || false; // Add isAdmin flag
    next();
  });
};

// ====== ADMIN LOGIN ======
// ====== ADMIN LOGIN ======
app.post("/admin/login", (req, res) => {
  const { email, password } = req.body;

  console.log("🔍 Received:", email, password);
  console.log("✅ Expected:", ADMIN_EMAIL, ADMIN_PASSWORD);

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required!" });
  }

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ id: "admin", isAdmin: true }, SECRET_KEY, { expiresIn: "24h" });
    return res.json({
      message: "Admin login successful",
      token,
      user: { id: "admin", email, isAdmin: true }, // Explicitly send isAdmin flag
    });
  }

  res.status(401).json({ message: "Invalid admin credentials" });
});


// ====== GET ALL USERS (Admin Only) ======
app.get("/users", verifyToken, (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }

  const query = `
    SELECT 
      u.id AS user_id, u.name AS user_name, u.email AS user_email, 
      i.id AS inventory_id, i.name AS inventory_name, i.quantity AS inventory_quantity, 
      d.ngo_name, d.quantity AS donation_quantity
    FROM 
      users u 
      LEFT JOIN inventory i ON u.id = i.user_id 
      LEFT JOIN donations d ON i.id = d.inventory_id 
    ORDER BY 
      u.id, i.id, d.ngo_name;
  `;

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Database error", error: err });
    }

    const usersMap = new Map();

    results.forEach((row) => {
      if (!usersMap.has(row.user_id)) {
        usersMap.set(row.user_id, {
          id: row.user_id,
          name: row.user_name,
          email: row.user_email,
          inventory: [],
        });
      }
      const user = usersMap.get(row.user_id);

      if (row.inventory_id) {
        let inventoryItem = user.inventory.find((item) => item.id === row.inventory_id);
        if (!inventoryItem) {
          inventoryItem = {
            id: row.inventory_id,
            name: row.inventory_name || "No Inventory",
            quantity: row.inventory_quantity || 0,
            donations: [],
          };
          user.inventory.push(inventoryItem);
        }
        if (row.ngo_name) {
          inventoryItem.donations.push({
            ngo_name: row.ngo_name,
            quantity: row.donation_quantity || 0,
          });
        }
      }
    });

    const users = Array.from(usersMap.values()).map((user) => {
      if (user.inventory.length === 0) {
        user.inventory.push({
          id: null,
          name: "No Inventory",
          quantity: 0,
          donations: [],
        });
      }
      return user;
    });

    res.json(users);
  });
});


// ====== GET USER DETAILS (Admin Only) ======
// ====== GET USER DETAILS (Admin Only) ======
app.get("/users/:id", verifyToken, (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ message: "Forbidden: Admins only" });
  }

  const userId = req.params.id;
  const query = `
     
    SELECT 
  u.id, u.name, u.email, 
  GROUP_CONCAT(DISTINCT i.name ORDER BY i.name) AS inventory_names, 
  GROUP_CONCAT(DISTINCT i.quantity ORDER BY i.name) AS inventory_quantities,
  GROUP_CONCAT(DISTINCT d.ngo_name ORDER BY d.ngo_name) AS ngo_names,
  GROUP_CONCAT(DISTINCT d.quantity ORDER BY d.ngo_name) AS donation_quantities
FROM 
  users u 
  LEFT JOIN inventory i ON u.id = i.user_id 
  LEFT JOIN donations d ON u.id = d.donor_id 
WHERE 
  u.id = ? 
GROUP BY 
  u.id
ORDER BY 
  u.id;

  `;

  db.query(query, [userId], (err, results) => {
    if (err) {
      console.error("❌ Error fetching user data:", err);
      return res.status(500).json({ message: "Error fetching data", error: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = results[0];

    // Parsing comma-separated lists into arrays
    const inventory = user.inventory_names ? user.inventory_names.split(',').map((name, index) => ({
      name: name,
      quantity: user.inventory_quantities.split(',')[index]
    })) : [];

    const donations = user.ngo_names ? user.ngo_names.split(',').map((name, index) => ({
      ngo_name: name,
      quantity: user.donation_quantities.split(',')[index]
    })) : [];

    // Returning the user with aggregated inventory and donation data
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      inventory: inventory,
      donations: donations
    });
  });
});



// ====== DELETE USER (Admin Only) ======
app.delete("/users/:id", verifyToken, (req, res) => {
  if (!req.isAdmin) {
    return res.status(403).json({ message: "Forbidden: Admins only" });
  }

  const userId = req.params.id;
  const deleteUser = "DELETE FROM users WHERE id = ?";
  const deleteInventory = "DELETE FROM inventory WHERE user_id = ?";
  const deleteDonations = "DELETE FROM donations WHERE donor_id = ?";

  db.query(deleteDonations, [userId], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting donations", error: err });
    db.query(deleteInventory, [userId], (err) => {
      if (err) return res.status(500).json({ message: "Error deleting inventory", error: err });
      db.query(deleteUser, [userId], (err) => {
        if (err) return res.status(500).json({ message: "Error deleting user", error: err });
        res.json({ message: "User and associated data deleted successfully" });
      });
    });
  });
});

// ====== USER REGISTRATION ======
app.post("/register", async (req, res) => {
  const { name, email, phone, gender, address, password } = req.body;

  const validGenders = ["male", "female", "other"];
  if (!validGenders.includes(gender)) {
    return res.status(400).json({ message: "Invalid gender value!" });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = "INSERT INTO users (name, email, phone, gender, address, password) VALUES (?, ?, ?, ?, ?, ?)";

    db.query(sql, [name, email, phone, gender, address, hashedPassword], (err) => {
      if (err) {
        console.error("❌ Database Error:", err);
        return res.status(500).json({ message: "Error registering user", error: err });
      }
      res.status(201).json({ message: "User registered successfully!" });
    });
  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({ message: "Server error", error });
  }
});

// ====== USER LOGIN ======
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ?";
  db.query(sql, [email], async (err, results) => {
    if (err) return res.status(500).json({ message: "Server error" });

    if (results.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = results[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: "1h" });

    console.log("🔑 Generated Token:", token); // ✅ Debugging log

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
      },
    });
  });
});

// ====== GET USER DATA ======
app.get("/user", verifyToken, (req, res) => {
  console.log("🔎 User ID from Token:", req.userId); // Debugging log ✅

  const sql = "SELECT id, name, email, phone FROM users WHERE id = ?";
  db.query(sql, [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching user", error: err });

    if (results.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(results[0]);
  });
});



// ====== INVENTORY MANAGEMENT ======

// ✅ GET Inventory (Only for logged-in user)
app.get("/inventory", verifyToken, (req, res) => {
  const sql = `
    SELECT id, name, quantity, price, category, user_id,
    DATE_FORMAT(expiry_date, '%Y-%m-%d') AS expiry_date,
    IFNULL(TIME_FORMAT(Prescription_Time, '%H:%i'), '') AS prescription_time
    FROM inventory WHERE user_id = ?
  `;

  db.query(sql, [req.userId], (err, result) => {
    if (err) return res.status(500).json({ message: "Error fetching data", error: err });

    console.log("📦 Inventory Data Sent:", result);  // ✅ Debugging log
    res.json(result);
  });
});




// ✅ ADD Inventory Item (Linked to logged-in user)
app.post("/inventory", verifyToken, (req, res) => {
  const { name, quantity, price, category, expiry_date, Prescription_Time } = req.body;

  const formattedTime = Prescription_Time && Prescription_Time !== "N/A" ? Prescription_Time + ":00" : null;

  const sql = `
    INSERT INTO inventory (name, quantity, price, category, expiry_date, Prescription_Time, user_id) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [name, quantity, price, category, expiry_date, formattedTime, req.userId], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding item", error: err });

    res.status(201).json({ id: result.insertId, name, quantity, price, category, expiry_date, Prescription_Time: formattedTime });
  });
});

// ✅ DELETE Inventory Item (Only by item owner)
app.delete("/inventory/:id", verifyToken, (req, res) => {
  const itemId = req.params.id;

  const checkSql = "SELECT * FROM inventory WHERE id = ? AND user_id = ?";
  db.query(checkSql, [itemId, req.userId], (err, result) => {
    if (err) return res.status(500).json({ message: "Error checking item", error: err });

    if (result.length === 0) {
      return res.status(404).json({ message: "❌ Item not found or unauthorized" });
    }

    const deleteSql = "DELETE FROM inventory WHERE id = ?";
    db.query(deleteSql, [itemId], (err) => {
      if (err) return res.status(500).json({ message: "Error deleting item", error: err });
      res.json({ message: "✅ Item deleted successfully!" });
    });
  });
});

// ✅ GET Expired Inventory Items
app.get("/expiry-alerts", verifyToken, (req, res) => {
  const sql = "SELECT * FROM inventory WHERE expiry_date < NOW() AND user_id = ?";
  db.query(sql, [req.userId], (err, results) => {
    if (err) return res.status(500).json({ message: "Server error", error: err });
    res.json(results);
  });
});

// ✅ DONATE INVENTORY ITEMS
app.post("/donate", verifyToken, (req, res) => {
  const { items, ngo_name, ngo_contact, ngo_address } = req.body;

  if (!items || !ngo_name || !ngo_contact || !ngo_address) {
      return res.status(400).json({ message: "All fields are required" });
  }

  const userId = req.userId;

  items.forEach((item) => {
      const { item_id, quantity } = item;

      // Step 1: Insert into the donations table
      const sqlInsertDonation = `
          INSERT INTO donations (inventory_id, donor_id, ngo_name, ngo_contact, ngo_address, quantity)
          VALUES (?, ?, ?, ?, ?, ?)
      `;
      db.query(sqlInsertDonation, [item_id, userId, ngo_name, ngo_contact, ngo_address, quantity], (err) => {
          if (err) {
              console.error("❌ Error inserting donation:", err);
              return res.status(500).json({ message: "Database error", error: err });
          }

          // Step 2: Reduce quantity in inventory
          const sqlUpdateInventory = "UPDATE inventory SET quantity = quantity - ? WHERE id = ?";
          db.query(sqlUpdateInventory, [quantity, item_id], (err) => {
              if (err) {
                  console.error("❌ Error updating inventory:", err);
                  return res.status(500).json({ message: "Error updating inventory", error: err });
              }
          });
      });
  });

  res.status(201).json({ message: "✅ Donation successful!" });
});


// ====== START SERVER ======
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
