router.get("/", verifyAdmin, (req, res) => {
  const adminId = req.admin?.id;

  if (!adminId) {
    return res.status(400).json({ error: "Invalid admin token" });
  }

  db.query(
    "SELECT id, fullName, email, phone, created_at FROM admin_users WHERE id = ?",
    [adminId],
    (err, result) => {
      if (err) {
        console.error("Admin profile DB error:", err);
        return res.status(500).json({ error: "Database error" });
      }

      if (!result || result.length === 0) {
        return res.status(404).json({ error: "Admin not found" });
      }

      // Remove sensitive data (like password)
      const admin = {
        id: result[0].id,
        fullName: result[0].fullName,
        email: result[0].email,
        phone: result[0].phone,
        created_at: result[0].created_at,
      };

      res.json(admin);
    }
  );
});
