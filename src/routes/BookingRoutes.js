const express = require("express");
const router = express.Router();
const bookingController = require("../controllers/BookingController");

/**
 * USER ROUTE
 * Create booking request
 */
router.post("/create", bookingController.createBooking);


/**
 * ADMIN ROUTES
 * Get all bookings (dashboard)
 */
router.get("/all", bookingController.getAllBookings);


/**
 * ADMIN ROUTE
 * Update booking status (approve/reject/complete)
 */
router.put("/update-status/:bookingId", bookingController.updateBookingStatus);

/**
 * USER ROUTE
 * Get user bookings
 */
router.get("/user/:userId", bookingController.getUserBookings);

module.exports = router;