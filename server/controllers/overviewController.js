// backend/controllers/overviewController.js
import db from "../config/db.js";

// GET /api/admin/stats/bookings-count
export const getBookingsCount = async (req, res) => {
  const [rows] = await db.query("SELECT COUNT(*) as total FROM bookings");
  res.json(rows[0].total); // Frontend expects a raw number
};

// GET /api/admin/stats/users-count
export const getUsersCount = async (req, res) => {
  const [rows] = await db.query("SELECT COUNT(*) as total FROM profile");
  res.json(rows[0].total); 
};

// GET /api/admin/stats/checkins-today
export const getTodayCheckins = async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const [rows] = await db.query(
    "SELECT COUNT(*) as total FROM bookings WHERE booking_start_date = ?", 
    [today]
  );
  res.json(rows[0].total);
};

// GET /api/admin/stats/occupied-rooms
export const getOccupiedRooms = async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const [rows] = await db.query(
    "SELECT COUNT(DISTINCT room_id) as total FROM bookings WHERE ? BETWEEN booking_start_date AND booking_end_date",
    [today]
  );
  res.json(rows[0].total);
};

// GET /api/admin/stats/free-rooms
export const getFreeRooms = async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const [totalRooms] = await db.query("SELECT COUNT(*) as total FROM rooms");
  const [occupied] = await db.query(
    "SELECT COUNT(DISTINCT room_id) as total FROM bookings WHERE ? BETWEEN booking_start_date AND booking_end_date",
    [today]
  );
  res.json(totalRooms[0].total - occupied[0].total);
};

// GET /api/admin/stats/rooms-status
export const getRoomsStatus = async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  // Complex query to join rooms with current bookings to see who is inside
  const query = `
    SELECT r.id, r.room_number, r.room_type, 
    CASE WHEN b.id IS NOT NULL THEN 'occupied' ELSE 'free' END AS status,
    b.name AS guest_name
    FROM rooms r
    LEFT JOIN bookings b ON r.id = b.room_id 
    AND ? BETWEEN b.booking_start_date AND b.booking_end_date
  `;
  const [rows] = await db.query(query, [today]);
  res.json(rows); // Frontend expects an array
};