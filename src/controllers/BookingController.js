const Booking = require("../models/BookingModel");

/**
 * CREATE BOOKING (USER SIDE)
 */
const createBooking = async (req, res) => {
  try {
    const {
      user_id,
      parkingLot,
      date,
      time,
      duration,
      price,
      vehicleNumber,
      vehicleType
    } = req.body;

    // ✅ VALIDATION
    if (!user_id || !parkingLot) {
      return res.status(400).json({
        message: "user_id & parkingLot required"
      });
    }

    if (!date || !time || !duration) {
      return res.status(400).json({
        message: "date, time and duration are required"
      });
    }

    if (!vehicleNumber || !vehicleType) {
      return res.status(400).json({
        message: "vehicleNumber & vehicleType are required"
      });
    }

    // ⏰ TIME CALCULATION
    const startTime = new Date(`${date}T${time}`);

    if (isNaN(startTime.getTime())) {
      return res.status(400).json({
        message: "Invalid date or time format"
      });
    }

    const endTime = new Date(
      startTime.getTime() + duration * 60 * 60 * 1000
    );

    // 🅿️ SLOT ALLOCATION
    const occupiedSlots = await Booking.find({ parking_id: parkingLot });

    const usedSlots = occupiedSlots.map((b) => b.slotNumber);

    let slotNumber;

    for (let i = 1; i <= 100; i++) {
      if (!usedSlots.includes(i)) {
        slotNumber = i;
        break;
      }
    }

    // ❌ NO SLOT AVAILABLE
    if (!slotNumber) {
      return res.status(400).json({
        message: "No slots available for this parking lot"
      });
    }

    // 💾 CREATE BOOKING
    const newBooking = await Booking.create({
      booking_id: "BK" + Date.now(),
      user_id,
      parking_id: parkingLot,

      vehicleNumber,
      vehicleType,

      slotNumber,

      startTime,
      endTime,

      amount: price || 0,
      status: "pending",
      paymentStatus: "pending"
    });

    res.status(201).json({
      message: "Booking Created Successfully",
      data: newBooking
    });

  } catch (err) {
    console.log("BOOKING ERROR:", err);
    res.status(500).json({
      message: err.message
    });
  }
};


/**
 * GET ALL BOOKINGS (ADMIN DASHBOARD)
 */
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user_id")
      .populate("parking_id")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "All bookings fetched successfully",
      data: bookings
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};


/**
 * UPDATE BOOKING STATUS (ADMIN ACTION)
 */
const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    const allowedStatus = ["pending", "confirmed", "cancelled", "completed"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        message: "Invalid status value"
      });
    }

const updated = await Booking.findByIdAndUpdate(
  bookingId,
  { status },
  { returnDocument: "after" }
);

    if (!updated) {
      return res.status(404).json({
        message: "Booking not found"
      });
    }

    res.status(200).json({
      message: "Booking status updated",
      data: updated
    });

  } catch (err) {
    res.status(500).json({
      message: err.message
    });
  }
};

/**
 * GET USER BOOKINGS (USER SIDE)
 */
const getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;

    const bookings = await Booking.find({ user_id: userId })
      .populate("parking_id")
      .sort({ createdAt: -1 });

    res.status(200).json({
      message: "User bookings fetched",
      data: bookings,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = {
  createBooking,
  getAllBookings,
  updateBookingStatus,
  getUserBookings
};