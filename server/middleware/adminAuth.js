// backend/middleware/adminAuth.js
import jwt from "jsonwebtoken";
import "dotenv/config.js";

const JWT_SECRET = process.env.JWT_SECRET || "super_admin_secret";

const verifyAdmin = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No admin token found" });
  }

  const token = header.split(" ")[1];

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Admins only" });
    }

    req.admin = decoded;
    next();
  });
};

export default verifyAdmin;
