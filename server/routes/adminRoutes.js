import express from "express";
import adminController from "../controllers/adminController.js";

import { 
  getBookingsCount, 
  getUsersCount, 
  getTodayCheckins, 
  getFreeRooms, 
  getOccupiedRooms, 
  getRoomsStatus 
} from "../controllers/overviewController.js";

const router = express.Router();

router.post("/login", adminController.login);

// bookings
router.get("/bookings", adminController.getAllBookings);
router.post("/bookings", adminController.createBooking);
router.put("/bookings/:id", adminController.updateBooking);
router.delete("/bookings/:id", adminController.deleteBooking);


router.get("/stats/bookings-count", getBookingsCount);
router.get("/stats/users-count", getUsersCount);
router.get("/stats/checkins-today", getTodayCheckins);
router.get("/stats/free-rooms", getFreeRooms);
router.get("/stats/occupied-rooms", getOccupiedRooms);
router.get("/stats/rooms-status", getRoomsStatus);

// users
router.get("/users", adminController.getAllUsers);
router.delete("/users/:id", adminController.deleteUser);

router.get("/reports/bookings/csv", adminController.exportBookingsCSV);
router.get("/reports/bookings/pdf", adminController.exportBookingsPDF);


export default router;
