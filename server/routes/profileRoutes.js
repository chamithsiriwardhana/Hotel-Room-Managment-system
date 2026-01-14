// routes/profileRoutes.js
import express from "express";
import {
  getProfile,
  updateProfile,
  getProfileBookings,
} from "../controllers/profileController.js";
import { requireAuth } from "../middleware/authMiddleware.js"; // 👈 NOTE { }

const router = express.Router();

// GET /api/profile
router.get("/", requireAuth, getProfile);

// PUT /api/profile
router.put("/", requireAuth, updateProfile);

// GET /api/profile/bookings
router.get("/bookings", requireAuth, getProfileBookings);

export default router;
