// routes/bookingRoutes.js
import express from "express";
import {
  createBooking,
  getBookings,
  getAvailableRooms,
  cancelBooking         // ✅ IMPORTANT: ADD THIS
} from "../controllers/bookingController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get available rooms for given type & date range
// GET /api/rooms/available?type=Luxury&start=2025-11-20&end=2025-11-22
router.get("/rooms/available", getAvailableRooms);

// User bookings (must be logged in)
router.post("/bookings", requireAuth, createBooking);
router.get("/bookings", requireAuth, getBookings);

// Cancel booking (must be logged in)
router.delete("/bookings/:id", requireAuth, cancelBooking);

export default router;
