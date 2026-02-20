const db = require("../config/db");

const login = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }

  const sql = `
    SELECT id,email, password
    FROM admins
    WHERE email = ?
    LIMIT 1
  `;

  db.query(sql, [email], (err, results) => {
    if (err) {
      console.error("Login DB error:", err);
      return res.status(500).json({
        message: "Server error",
      });
    }

    if (results.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const admin = results[0];

    if (admin.password !== password) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    req.session.admin = {
      id: admin.id,
      email: admin.email
    };

    return res.status(200).json({
      message: "Login successful",
      admin: {
        id: admin.id,
        email: admin.email,
      },
    });
  });
};

const logout = (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out successfully" });
  });
};

const me = (req, res) => {
  if (!req.session.admin) {
    return res.status(401).json({ message: "Please Log-in First" });
  }

  res.json({
    admin: req.session.admin,
  });
};

module.exports = {
  login,
  logout,
  me,
};
