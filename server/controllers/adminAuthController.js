// backend/controllers/adminAuthController.js
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import db from "../config/db.js";
import "dotenv/config.js";

const JWT_SECRET = process.env.JWT_SECRET || "super_admin_secret";
const JWT_EXPIRATION = "8h";

// POST /api/admin/login
export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  try {
    const [rows] = await db.query(
      "SELECT * FROM admin_users WHERE email = ?",
      [email]
    );

    if (rows.length === 0)
      return res.status(401).json({ message: "Invalid email or password" });

    const admin = rows[0];

    const match = await bcrypt.compare(password, admin.password);
    if (!match)
      return res.status(401).json({ message: "Invalid email or password" });

    // Payload matches DB columns (admin_users)
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: "admin",
        name: admin.fullName, // <-- from admin_users.fullName
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRATION }
    );

    res.json({
      message: "Admin login successful",
      token,
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
