const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.admin) {
    next();
  } else {
    return res.status(401).json({ message: "Unauthorized" });
  }
};

module.exports = isAuthenticated;
