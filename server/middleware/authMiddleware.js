// middleware/authMiddleware.js
import jwt from "jsonwebtoken";

export const requireAuth = (req, res, next) => {
  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({ message: "No token, authorization denied" });
  }

  // Accept "Bearer xyz" or "bearer xyz"
  const token = authHeader.replace(/Bearer\s+/i, "").trim();

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "secretKey123"
    );

    // decoded should look like: { id: 1, email: "user@gmail.com", ... }
    req.user = decoded;
    next();
  } catch (err) {
    console.error("JWT verify error:", err);
    return res.status(401).json({ message: "Invalid token" });
  }
};
