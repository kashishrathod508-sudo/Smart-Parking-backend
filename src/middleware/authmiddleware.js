const jwt = require("jsonwebtoken");
const secret = "secret";

// VERIFY LOGIN
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded; // { id, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ADMIN ONLY
const isAdmin = (req, res, next) => {
  if (req.user.role !== "Admin") {
    return res.status(403).json({ message: "Admin access only" });
  }
  next();
};

// USER ONLY (optional)
const isUser = (req, res, next) => {
  if (req.user.role !== "User") {
    return res.status(403).json({ message: "User access only" });
  }
  next();
};

module.exports = { verifyToken, isAdmin, isUser };