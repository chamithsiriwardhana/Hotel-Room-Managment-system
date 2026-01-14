// controllers/bookingController.js
import db from "../config/db.js";

// ===== Get available room numbers for a type & date range =====
// For given type + [start,end], return rooms that are NOT booked
export const getAvailableRooms = async (req, res) => {
  try {
    const { type, start, end } = req.query;

    if (!type || !start || !end) {
      return res.status(400).json({
        message: "type, start and end query parameters are required.",
      });
    }

    const validTypes = ["Luxury", "SemiLuxury", "Normal"];
    if (!validTypes.includes(type)) {
      return res.status(400).json({ message: "Invalid room type." });
    }

    const sql = `
      SELECT r.id, r.room_number, r.room_type
      FROM rooms r
      WHERE r.room_type = ?
        AND r.id NOT IN (
          SELECT b.room_id
          FROM bookings b
          WHERE NOT (b.booking_end_date < ? OR b.booking_start_date > ?)
        )
      ORDER BY r.room_number ASC
    `;

    const [rows] = await db.query(sql, [type, start, end]);
    return res.json(rows);
  } catch (err) {
    console.error("Error fetching available rooms:", err);
    return res
      .status(500)
      .json({ message: "Database error while fetching available rooms." });
  }
};

// ===== Create booking (logged-in user & specific room) =====
export const createBooking = async (req, res) => {
  try {
    const userEmail = req.user?.email;
    if (!userEmail) {
      return res.status(401).json({ message: "Unauthorized: no email in token" });
    }

    const {
      name,
      phone,
      nationalId,
      bookingStartDate,
      bookingEndDate,
      roomType,
      roomId, // selected room from frontend
    } = req.body;

    if (
      !name ||
      !phone ||
      !nationalId ||
      !bookingStartDate ||
      !bookingEndDate ||
      !roomType ||
      !roomId
    ) {
      return res
        .status(400)
        .json({ message: "Please fill all required fields." });
    }

    // 1) Check that room exists & matches type
    const [roomRows] = await db.query(
      "SELECT id, room_number, room_type FROM rooms WHERE id = ?",
      [roomId]
    );
    if (roomRows.length === 0) {
      return res.status(400).json({ message: "Selected room does not exist." });
    }
    const room = roomRows[0];
    if (room.room_type !== roomType) {
      return res
        .status(400)
        .json({ message: "Selected room does not match room type." });
    }

    // 2) Check that this room is not already booked in this date range
    const overlapSql = `
      SELECT COUNT(*) AS count
      FROM bookings
      WHERE room_id = ?
        AND NOT (booking_end_date < ? OR booking_start_date > ?)
    `;
    const [overlapRows] = await db.query(overlapSql, [
      roomId,
      bookingStartDate,
      bookingEndDate,
    ]);
    const overlapping = overlapRows[0].count || 0;
    if (overlapping > 0) {
      return res.status(400).json({
        message: `Room ${room.room_number} is already booked for these dates. Please choose another room.`,
      });
    }

    // 3) Insert booking
    const insertSql = `
      INSERT INTO bookings 
        (room_id, name, email, phone, national_id, room_type, booking_start_date, booking_end_date)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const values = [
      roomId,
      name,
      userEmail,
      phone,
      nationalId,
      roomType,
      bookingStartDate,
      bookingEndDate,
    ];

    const [result] = await db.query(insertSql, values);

    return res.status(201).json({
      message: `Booking created successfully for Room ${room.room_number}!`,
      bookingId: result.insertId,
    });
  } catch (err) {
    console.error("Error inserting booking:", err);
    return res
      .status(500)
      .json({ message: "Database error while creating booking." });
  }
};

// ===== Get ONLY current user's bookings (with room number) =====
export const getBookings = async (req, res) => {
  try {
    const userEmail = req.user?.email;
    if (!userEmail) {
      return res.status(401).json({ message: "Unauthorized: no email in token" });
    }

    const sql = `
      SELECT 
        b.*,
        r.room_number
      FROM bookings b
      JOIN rooms r ON b.room_id = r.id
      WHERE b.email = ?
      ORDER BY b.created_at DESC
    `;

    const [rows] = await db.query(sql, [userEmail]);

    return res.json(rows);
  } catch (err) {
    console.error("Error fetching bookings:", err);
    return res
      .status(500)
      .json({ message: "Database error while fetching bookings." });
  }
};
export const cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;
    const userEmail = req.user.email;

    const [rows] = await db.query(
      "SELECT * FROM bookings WHERE id = ? AND email = ?",
      [bookingId, userEmail]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Booking not found or you are not the owner",
      });
    }

    await db.query("DELETE FROM bookings WHERE id = ?", [bookingId]);

    return res.json({ message: "Booking cancelled successfully" });
  } catch (error) {
    console.error("Cancel booking error:", error);
    return res.status(500).json({
      message: "Server error while cancelling booking",
    });
  }
};
