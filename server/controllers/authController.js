import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import db from "../config/db.js"; 
import 'dotenv/config';

// JWT Secret from .env
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRATION = '1h';

// --- SIGNUP LOGIC ---
export const signup = async (req, res) => {
  const { fullName, email, password, phone } = req.body;
  const saltRounds = 10;

  if (!fullName || !email || !password) {
    return res.status(400).json({ message: 'Full Name, Email, and Password are required.' });
  }

  try {
    // 1. Check if user already exists
    // UPDATE: Querying the 'profile' table
    const [existingUsers] = await db.query('SELECT id FROM profile WHERE email = ?', [email]);
    if (existingUsers.length > 0) {
      return res.status(409).json({ message: 'User with this email already exists.' });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Insert new user into the database
    // UPDATE: Inserting into the 'profile' table
    const query = 'INSERT INTO profile (fullName, email, password, phone) VALUES (?, ?, ?, ?)';
    await db.query(query, [fullName, email, hashedPassword, phone]);

    res.status(201).json({ message: 'Account created successfully!' });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Internal server error during signup.' });
  }
};

// --- LOGIN LOGIC (Fixed and Debug-Ready) ---
export const login = async (req, res) => {
  const { email, password } = req.body; 

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and Password are required.' });
  }

  try {
    // 1. Find the user by email
    console.log(`[AUTH] Attempting login for email: ${email}`); 
    
    // UPDATE: Selecting from the 'profile' table
    const [rows] = await db.query('SELECT * FROM profile WHERE email = ?', [email]);
    
    if (rows.length === 0) {
      console.warn(`[AUTH] User not found for email: ${email}`); 
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    
    const user = rows[0];
    
    // Use a safety check for the password field before bcrypt.compare
    if (!user.password) {
      console.error(`[AUTH] User found, but password field is null/undefined for: ${email}`);
      return res.status(500).json({ message: 'User data integrity issue.' });
    }

    // 2. Compare the provided password with the stored hash
    console.log(`[AUTH] User found. Comparing password hash...`);
    const passwordMatch = await bcrypt.compare(password, user.password);
    
    if (!passwordMatch) {
      console.warn(`[AUTH] Password mismatch for user: ${email}`); 
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // 3. Generate a JWT Token - UPDATED PAYLOAD with fullName
    const token = jwt.sign(
      { 
        id: user.id, 
        email: user.email,
        fullName: user.fullName 
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRATION }
    );

    // 4. Send the token back to the client
    console.log(`[AUTH] Login successful for user: ${email}`); 
    res.status(200).json({
      message: 'Login successful',
      token: token,
    });
  } catch (error) {
    // This detailed logging will help you debug the 500 error in your terminal
    console.error('--- FATAL LOGIN ERROR ---');
    console.error(`Request Body: Email=${email}, Password Length=${password ? password.length : 'N/A'}`);
    console.error('Database Error or Bcrypt/JWT Failure:', error.message);
    console.error(error); // Log the full error stack
    console.error('---------------------------');
    
    // Send a generic 500 back to the client
    res.status(500).json({ message: 'Internal server error during login. Check server logs for details.' });
  }
};