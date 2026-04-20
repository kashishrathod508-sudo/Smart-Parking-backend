const mongoose = require("mongoose")

const bookingSchema = new mongoose.Schema({
    booking_id: {
        type: String,
        unique: true
    },
    user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
},
   parking_id: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "ParkingLot",
  required: true
},
    slotNumber: {
        type: Number,
        required: true
    },

    // ✅ NEW VEHICLE INFO
    vehicleNumber: {
        type: String,
        required: true
    },
    vehicleType: {
        type: String,
        required: true
    },

    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date
    },
    status: {
        type: String,
        enum: ["pending","confirmed", "cancelled", "completed"],
        default: "pending"   // 👈 request goes to admin first
    },
    amount: {
        type: Number,
        default: 0
    },
    paymentStatus: {
        type: String,
        enum: ["paid", "pending"],
        default: "pending"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Booking", bookingSchema);