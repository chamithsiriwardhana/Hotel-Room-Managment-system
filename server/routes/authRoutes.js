// routes/authRoutes.js (ES Module)
import express from 'express';
import { signup, login } from '../controllers/authController.js'; // NOTE: .js extension for ESM

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);

export default router;