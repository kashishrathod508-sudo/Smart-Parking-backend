
const mongoose = require("mongoose")
const Schema = mongoose.Schema

const userSchema = new Schema( {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    mobile: {
      type: String,
      required: true,
      minlength: 10,
      maxlength: 10,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["Admin", "User"],
      default: "User",
      required: true,
    },

    // Only for USER (not admin)
    vehicleNumber: {
      type: String,
      default: null,
    },

    vehicleType: {
      type: String,
      enum: ["Two-Wheeler", "Four-Wheeler", null],
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);