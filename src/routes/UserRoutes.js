const router = require("express").Router();
const userController = require("../controllers/UserController");

// CREATE USER
router.post("/register", userController.registerUser);

// LOGIN USER
router.post("/login", userController.loginUser);

// 🔥 GET TOTAL USERS (FOR ADMIN DASHBOARD)
router.get("/all", userController.getAllUsers);

module.exports = router;