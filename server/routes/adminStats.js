// server/routes/adminStats.js
import express from "express";
import db from "../config/db.js";
import verifyAdmin from "../middleware/adminAuth.js";

const router = express.Router();

// All routes are protected by verifyAdmin
router.use(verifyAdmin);

// 1) bookings count (total bookings)
router.get("/bookings-count", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT COUNT(*) AS total FROM bookings");
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("bookings-count error:", err);
    res.status(500).json({ error: "Failed to fetch bookings count" });
  }
});

// 2) users count (total registered users)
router.get("/users-count", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT COUNT(*) AS total FROM profile");
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("users-count error:", err);
    res.status(500).json({ error: "Failed to fetch users count" });
  }
});

// 3) checkins today (bookings where booking_start_date == today)
router.get("/checkins-today", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT COUNT(*) AS total FROM bookings WHERE booking_start_date = CURDATE()"
    );
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("checkins-today error:", err);
    res.status(500).json({ error: "Failed to fetch today's check-ins" });
  }
});

// 4) occupied rooms (rooms that have an active booking today)
router.get("/occupied-rooms", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT COUNT(DISTINCT room_id) AS total
       FROM bookings
       WHERE CURDATE() BETWEEN booking_start_date AND booking_end_date`
    );
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("occupied-rooms error:", err);
    res.status(500).json({ error: "Failed to fetch occupied rooms count" });
  }
});

// 5) free rooms (rooms not currently booked today)
router.get("/free-rooms", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT COUNT(*) AS total
       FROM rooms
       WHERE id NOT IN (
         SELECT room_id FROM bookings
         WHERE CURDATE() BETWEEN booking_start_date AND booking_end_date
       )`
    );
    res.json({ total: rows[0].total });
  } catch (err) {
    console.error("free-rooms error:", err);
    res.status(500).json({ error: "Failed to fetch free rooms count" });
  }
});

// 6) rooms status list (free / occupied with optional guest info)
// returns array of rooms with status, room_number, room_type, guest_name (if occupied)
router.get("/rooms-status", async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT r.id, r.room_number, r.room_type,
        CASE WHEN EXISTS(
          SELECT 1 FROM bookings b WHERE b.room_id = r.id AND CURDATE() BETWEEN b.booking_start_date AND b.booking_end_date
        ) THEN 'occupied' ELSE 'free' END AS status,
        (SELECT b.name FROM bookings b WHERE b.room_id = r.id AND CURDATE() BETWEEN b.booking_start_date AND b.booking_end_date LIMIT 1) AS guest_name,
        (SELECT b.booking_start_date FROM bookings b WHERE b.room_id = r.id AND CURDATE() BETWEEN b.booking_start_date AND b.booking_end_date LIMIT 1) AS booking_start_date,
        (SELECT b.booking_end_date FROM bookings b WHERE b.room_id = r.id AND CURDATE() BETWEEN b.booking_start_date AND b.booking_end_date LIMIT 1) AS booking_end_date
      FROM rooms r
      ORDER BY r.room_type, r.room_number`
    );

    res.json({ rooms: rows });
  } catch (err) {
    console.error("rooms-status error:", err);
    res.status(500).json({ error: "Failed to fetch rooms status" });
  }
});

export default router;
