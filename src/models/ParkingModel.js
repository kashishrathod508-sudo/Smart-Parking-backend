const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const parkingLotSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    totalSlots: { type: Number, required: true },
    availableSlots: { type: Number, required: true },
    hourlyRate: { type: Number, required: true },
    admin: { type: Schema.Types.ObjectId, ref: "User", required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParkingLot", parkingLotSchema);