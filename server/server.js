// backend/server.js
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import 'dotenv/config.js';

// MAIN ROUTES
import authRoutes from './routes/authRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';
import profileRoutes from './routes/profileRoutes.js';
import adminRoutes from "./routes/adminRoutes.js";
import adminStatsRouter from "./routes/adminStats.js";  // this one is valid

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

// USER AUTH + BOOKINGS
app.use('/api', authRoutes);
app.use('/api', bookingRoutes);

// USER PROFILE
app.use("/api/profile", profileRoutes);

// ADMIN
app.use("/api/admin", adminRoutes);
app.use("/api/admin/stats", adminStatsRouter);  // stats here

app.get('/', (req, res) => {
  res.send('Backend is Running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
