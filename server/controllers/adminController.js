import db from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import PDFDocument from "pdfkit";

/**
 * REPORT filter helper
 * type=all | daily | monthly
 * daily => date=YYYY-MM-DD (filters booking_start_date)
 * monthly => month=YYYY-MM (filters booking_start_date month)
 */
const buildBookingsFilter = (type, date, month) => {
  let where = "";
  let params = [];

  if (type === "daily") {
    if (!date) throw new Error("date is required for daily report (YYYY-MM-DD)");
    where = "WHERE booking_start_date = ?";
    params = [date];
  } else if (type === "monthly") {
    if (!month) throw new Error("month is required for monthly report (YYYY-MM)");
    where = "WHERE DATE_FORMAT(booking_start_date, '%Y-%m') = ?";
    params = [month];
  } else if (type && type !== "all") {
    throw new Error("type must be one of: all, daily, monthly");
  }

  return { where, params };
};

const adminController = {
  // -------------------------
  // AUTH
  // -------------------------
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      const [rows] = await db.execute(
        "SELECT * FROM admin_users WHERE email = ?",
        [email]
      );
      const admin = rows[0];
      if (!admin) return res.status(401).json({ message: "Invalid credentials" });

      const isMatch = await bcrypt.compare(password, admin.password);
      if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

      const token = jwt.sign(
        { id: admin.id, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      res.json({
        token,
        admin: { id: admin.id, fullName: admin.fullName, email: admin.email },
      });
    } catch (err) {
      res.status(500).json({ message: "Server error", error: err.message });
    }
  },

  // -------------------------
  // DASHBOARD STATS
  // -------------------------
  getBookingsCount: async (req, res) => {
    try {
      const [[result]] = await db.execute("SELECT COUNT(*) as count FROM bookings");
      res.json(result.count);
    } catch (err) {
      res.status(500).json({ message: "Failed to load bookings count", error: err.message });
    }
  },

  getUsersCount: async (req, res) => {
    try {
      const [[result]] = await db.execute("SELECT COUNT(*) as count FROM profile");
      res.json(result.count);
    } catch (err) {
      res.status(500).json({ message: "Failed to load users count", error: err.message });
    }
  },

  getCheckinsToday: async (req, res) => {
    try {
      const [[result]] = await db.execute(
        "SELECT COUNT(*) as count FROM bookings WHERE booking_start_date = CURDATE()"
      );
      res.json(result.count);
    } catch (err) {
      res.status(500).json({ message: "Failed to load checkins", error: err.message });
    }
  },

  getFreeRoomsCount: async (req, res) => {
    try {
      const query = `
        SELECT COUNT(*) as count FROM rooms 
        WHERE id NOT IN (
          SELECT room_id FROM bookings 
          WHERE CURDATE() BETWEEN booking_start_date AND booking_end_date
        )`;
      const [[result]] = await db.execute(query);
      res.json(result.count);
    } catch (err) {
      res.status(500).json({ message: "Failed to load free rooms count", error: err.message });
    }
  },

  getOccupiedRoomsCount: async (req, res) => {
    try {
      const query = `
        SELECT COUNT(DISTINCT room_id) as count FROM bookings 
        WHERE CURDATE() BETWEEN booking_start_date AND booking_end_date`;
      const [[result]] = await db.execute(query);
      res.json(result.count);
    } catch (err) {
      res.status(500).json({ message: "Failed to load occupied rooms count", error: err.message });
    }
  },

  // -------------------------
  // ROOM STATUS
  // -------------------------
  getAllRoomsStatus: async (req, res) => {
    try {
      const query = `
        SELECT r.id, r.room_number, r.room_type, 
        CASE WHEN b.id IS NOT NULL THEN 'occupied' ELSE 'free' END AS status,
        b.name AS guest_name
        FROM rooms r
        LEFT JOIN bookings b ON r.id = b.room_id 
        AND CURDATE() BETWEEN b.booking_start_date AND b.booking_end_date
      `;
      const [rooms] = await db.execute(query);
      res.json(rooms);
    } catch (err) {
      res.status(500).json({ message: "Failed to load room status", error: err.message });
    }
  },

  // -------------------------
  // BOOKINGS CRUD
  // -------------------------
  getAllBookings: async (req, res) => {
    try {
      const [rows] = await db.execute("SELECT * FROM bookings ORDER BY created_at DESC");
      res.json(rows);
    } catch (err) {
      res.status(500).json({ message: "Failed to load bookings", error: err.message });
    }
  },

  createBooking: async (req, res) => {
    const {
      roomId,
      name,
      email,
      phone,
      nationalId,
      roomType,
      bookingStartDate,
      bookingEndDate,
    } = req.body;

    const parsedRoomId = Number(roomId);

    if (!Number.isInteger(parsedRoomId) || parsedRoomId <= 0) {
      return res.status(400).json({ message: "roomId must be a positive integer" });
    }
    if (!name?.trim()) return res.status(400).json({ message: "name is required" });
    if (!bookingStartDate || !bookingEndDate) {
      return res.status(400).json({ message: "bookingStartDate and bookingEndDate are required" });
    }
    if (bookingEndDate < bookingStartDate) {
      return res.status(400).json({ message: "bookingEndDate cannot be before bookingStartDate" });
    }

    try {
      const query = `
        INSERT INTO bookings 
          (room_id, name, email, phone, national_id, room_type, booking_start_date, booking_end_date)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

      const [result] = await db.execute(query, [
        parsedRoomId,
        name,
        email || null,
        phone || null,
        nationalId || null,
        roomType || "Normal",
        bookingStartDate,
        bookingEndDate,
      ]);

      res.status(201).json({ message: "Booking created successfully", id: result.insertId });
    } catch (err) {
      res.status(500).json({ message: "Failed to create booking", error: err.message });
    }
  },

  updateBooking: async (req, res) => {
    const bookingId = Number(req.params.id);
    const {
      roomId,
      name,
      email,
      phone,
      nationalId,
      roomType,
      bookingStartDate,
      bookingEndDate,
    } = req.body;

    const parsedRoomId = Number(roomId);

    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      return res.status(400).json({ message: "Invalid booking id" });
    }
    if (!Number.isInteger(parsedRoomId) || parsedRoomId <= 0) {
      return res.status(400).json({ message: "roomId must be a positive integer" });
    }
    if (!name?.trim()) return res.status(400).json({ message: "name is required" });
    if (!bookingStartDate || !bookingEndDate) {
      return res.status(400).json({ message: "bookingStartDate and bookingEndDate are required" });
    }
    if (bookingEndDate < bookingStartDate) {
      return res.status(400).json({ message: "bookingEndDate cannot be before bookingStartDate" });
    }

    try {
      const query = `
        UPDATE bookings SET 
          room_id = ?, 
          name = ?, 
          email = ?, 
          phone = ?, 
          national_id = ?, 
          room_type = ?, 
          booking_start_date = ?, 
          booking_end_date = ?
        WHERE id = ?`;

      const [result] = await db.execute(query, [
        parsedRoomId,
        name,
        email || null,
        phone || null,
        nationalId || null,
        roomType || "Normal",
        bookingStartDate,
        bookingEndDate,
        bookingId,
      ]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Booking not found" });
      }

      res.json({ message: "Booking updated successfully" });
    } catch (err) {
      res.status(500).json({ message: "Update failed", error: err.message });
    }
  },

  deleteBooking: async (req, res) => {
    const bookingId = Number(req.params.id);
    if (!Number.isInteger(bookingId) || bookingId <= 0) {
      return res.status(400).json({ message: "Invalid booking id" });
    }

    try {
      const [result] = await db.execute("DELETE FROM bookings WHERE id = ?", [bookingId]);

      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Booking not found" });
      }

      res.json({ message: "Booking deleted" });
    } catch (err) {
      res.status(500).json({ message: "Delete failed", error: err.message });
    }
  },

  // -------------------------
  // USERS
  // -------------------------
  getAllUsers: async (req, res) => {
    try {
      const [rows] = await db.execute("SELECT id, fullName, email, phone FROM profile");
      res.json(rows);
    } catch (err) {
      res.status(500).json({ message: "Failed to load users", error: err.message });
    }
  },

  deleteUser: async (req, res) => {
    try {
      const [result] = await db.execute("DELETE FROM profile WHERE id = ?", [req.params.id]);
      if (result.affectedRows === 0) return res.status(404).json({ message: "User not found" });
      res.json({ message: "User deleted" });
    } catch (err) {
      res.status(500).json({ message: "Delete failed", error: err.message });
    }
  },

  // -------------------------
  // REPORTS: CSV
  // GET /api/admin/reports/bookings/csv?type=daily&date=YYYY-MM-DD
  // GET /api/admin/reports/bookings/csv?type=monthly&month=YYYY-MM
  // GET /api/admin/reports/bookings/csv?type=all
  // -------------------------
  exportBookingsCSV: async (req, res) => {
    try {
      const { type = "all", date, month } = req.query;
      const { where, params } = buildBookingsFilter(type, date, month);

      const [rows] = await db.execute(
        `SELECT id, room_id, room_type, name, email, phone, national_id, booking_start_date, booking_end_date, created_at
         FROM bookings
         ${where}
         ORDER BY booking_start_date DESC`,
        params
      );

      let csv = "ID,Room ID,Room Type,Guest,Email,Phone,NIC,Start Date,End Date,Created At\n";

      const safe = (v) => {
        if (v === null || v === undefined) return '""';
        const s = String(v).replace(/"/g, '""');
        return `"${s}"`;
      };

      rows.forEach((r) => {
        csv += [
          r.id,
          r.room_id,
          r.room_type,
          r.name,
          r.email,
          r.phone,
          r.national_id,
          r.booking_start_date,
          r.booking_end_date,
          r.created_at,
        ]
          .map(safe)
          .join(",") + "\n";
      });

      res.header("Content-Type", "text/csv");
      res.attachment(
        type === "daily"
          ? `bookings_daily_${date}.csv`
          : type === "monthly"
          ? `bookings_monthly_${month}.csv`
          : "bookings_all.csv"
      );

      return res.send(csv);
    } catch (err) {
      return res.status(400).json({ message: "Report generation failed", error: err.message });
    }
  },

  // -------------------------
  // REPORTS: PDF
  // GET /api/admin/reports/bookings/pdf?type=daily&date=YYYY-MM-DD
  // GET /api/admin/reports/bookings/pdf?type=monthly&month=YYYY-MM
  // GET /api/admin/reports/bookings/pdf?type=all
  // -------------------------
  exportBookingsPDF: async (req, res) => {
    try {
      const { type = "all", date, month } = req.query;
      const { where, params } = buildBookingsFilter(type, date, month);

      const [rows] = await db.execute(
        `SELECT id, room_id, room_type, name, email, phone, national_id, booking_start_date, booking_end_date
         FROM bookings
         ${where}
         ORDER BY booking_start_date DESC`,
        params
      );

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename=${
          type === "daily"
            ? `bookings_daily_${date}.pdf`
            : type === "monthly"
            ? `bookings_monthly_${month}.pdf`
            : "bookings_all.pdf"
        }`
      );

      const doc = new PDFDocument({ margin: 40, size: "A4" });
      doc.pipe(res);

      doc.fontSize(18).text("Bookings Report", { align: "center" });
      doc.moveDown(0.5);

      const subtitle =
        type === "daily"
          ? `Daily report for: ${date}`
          : type === "monthly"
          ? `Monthly report for: ${month}`
          : "All bookings";

      doc.fontSize(11).fillColor("#444").text(subtitle, { align: "center" });
      doc.moveDown(1);
      doc.fillColor("#000").fontSize(10);

      const headers = ["ID", "Guest", "Room", "Start", "End", "Phone"];
      const colX = [40, 80, 240, 330, 405, 480];

      headers.forEach((h, i) => doc.text(h, colX[i], doc.y, { width: 90 }));
      doc.moveDown(0.4);
      doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
      doc.moveDown(0.4);

      rows.forEach((r) => {
        if (doc.y > 780) doc.addPage();

        doc.text(String(r.id), colX[0], doc.y);
        doc.text(r.name || "-", colX[1], doc.y, { width: 150 });
        doc.text(`${r.room_type || "-"} / ${r.room_id || "-"}`, colX[2], doc.y, { width: 90 });
        doc.text(String(r.booking_start_date || "-").slice(0, 10), colX[3], doc.y);
        doc.text(String(r.booking_end_date || "-").slice(0, 10), colX[4], doc.y);
        doc.text(r.phone || "-", colX[5], doc.y, { width: 80 });

        doc.moveDown(0.6);
      });

      doc.moveDown(0.5);
      doc.fontSize(10).fillColor("#444").text(`Total bookings: ${rows.length}`, { align: "right" });

      doc.end();
    } catch (err) {
      return res.status(400).json({ message: "Report generation failed", error: err.message });
    }
  },
};


export default adminController;
