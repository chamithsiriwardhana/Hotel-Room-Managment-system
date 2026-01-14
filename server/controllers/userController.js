// Hotel-Room-Managment-system/server/controllers/userController.js (Updated)

import db from '../config/db.js';

// --- GET PROFILE ---
export const getProfile = async (req, res) => {
  const userId = req.userId;

  try {
    // Fetches from the 'profile' table
    const [userRows] = await db.query(
      'SELECT id, fullName, email, phone, address, profile_photo, created_at FROM profile WHERE id = ?',
      [userId]
    );

    if (userRows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    // ... (Rest of the function remains the same for booking logic)
    // ...

    // Fetch all bookings for the user
    const [bookingRows] = await db.query(
      'SELECT id, room_name, check_in, check_out, guests, status, price, total_nights, image_url FROM bookings WHERE user_id = ? ORDER BY check_in DESC',
      [userId]
    );
    
    // ... (rest of filtering logic) ...

    res.status(200).json({
      // ... (profile data structure) ...
    });

  } catch (error) {
    console.error('Error fetching user profile data:', error);
    res.status(500).json({ message: 'Server error while fetching profile data.' });
  }
};

// --- UPDATE PROFILE ---
export const updateProfile = async (req, res) => {
  const userId = req.userId;
  const { name, phone, address, profilePhoto } = req.body;

  try {
    const query = `
      -- Updates the 'profile' table
      UPDATE profile
      SET fullName = ?, phone = ?, address = ?, profile_photo = ?
      WHERE id = ?
    `;
    const [result] = await db.query(query, [name, phone, address, profilePhoto, userId]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found or no changes made.' });
    }

    res.status(200).json({ message: 'Profile updated successfully!' });
  } catch (error) {
    console.error('Error updating user profile:', error);
    res.status(500).json({ message: 'Server error while updating profile.' });
  }
};

// ... (cancelBooking remains the same as it only references the 'bookings' table)