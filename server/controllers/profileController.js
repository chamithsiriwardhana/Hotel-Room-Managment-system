// controllers/profileController.js
import db from "../config/db.js";

// ==========================
// GET /api/profile
// ==========================
export const getProfile = async (req, res) => {
  try {
    const userId = req.user.id; // from authMiddleware (JWT)

    const [rows] = await db.query(
      `SELECT id, fullName, email, phone, address, profile_photo, created_at
       FROM profile
       WHERE id = ?`,
      [userId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const p = rows[0];

    // Shape it to match your React ProfilePage
    return res.json({
      id: p.id,
      name: p.fullName,
      email: p.email,
      phone: p.phone,
      address: p.address,
      profilePhoto: p.profile_photo === "update" ? null : p.profile_photo,
      memberSince: p.created_at,
    });
  } catch (error) {
    console.error("Get profile error:", error);
    return res
      .status(500)
      .json({ message: "Server error while fetching profile" });
  }
};

// ==========================
// PUT /api/profile
// Body: { name, phone, address, profilePhoto }
// ==========================
export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, phone, address, profilePhoto } = req.body;

    // Update DB (note: fullName column, not name)
    await db.query(
      `UPDATE profile
       SET fullName = ?, phone = ?, address = ?, profile_photo = ?
       WHERE id = ?`,
      [name, phone, address, profilePhoto || "update", userId]
    );

    return res.json({ message: "Profile updated successfully" });
  } catch (error) {
    console.error("Update profile error:", error);
    return res
      .status(500)
      .json({ message: "Server error while updating profile" });
  }
};

// ==========================
// GET /api/profile/bookings
// Fetch bookings for this profile (matching by email)
// ==========================
export const getProfileBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1) Get this user's email from profile table
    const [profileRows] = await db.query(
      `SELECT email FROM profile WHERE id = ?`,
      [userId]
    );

    if (profileRows.length === 0) {
      return res.status(404).json({ message: "Profile not found" });
    }

    const userEmail = profileRows[0].email;

    // 2) Get bookings where bookings.email = user's email
    //    Join rooms to get room_number & room_type
    const [bookingRows] = await db.query(
      `SELECT 
          b.id,
          b.room_id,
          b.name,
          b.email,
          b.phone,
          b.national_id,
          b.room_type,
          b.booking_start_date,
          b.booking_end_date,
          b.created_at,
          r.room_number,
          r.room_type AS room_type_from_rooms
       FROM bookings b
       JOIN rooms r ON b.room_id = r.id
       WHERE b.email = ?
       ORDER BY b.booking_start_date DESC`,
      [userEmail]
    );

    // Optional: normalize room_type (use b.room_type or r.room_type)
    const normalized = bookingRows.map((b) => ({
      id: b.id,
      room_id: b.room_id,
      room_number: b.room_number,
      room_type: b.room_type || b.room_type_from_rooms,
      name: b.name,
      email: b.email,
      phone: b.phone,
      national_id: b.national_id,
      booking_start_date: b.booking_start_date,
      booking_end_date: b.booking_end_date,
      created_at: b.created_at,
    }));

    return res.json(normalized);
  } catch (error) {
    console.error("Get profile bookings error:", error);
    return res
      .status(500)
      .json({ message: "Server error while fetching bookings" });
  }
};
