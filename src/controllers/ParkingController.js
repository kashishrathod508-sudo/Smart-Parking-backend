const parkingLotSchema = require("../models/ParkingModel");
// Create Parking Lot
const createParking = async (req, res) => {
  try {
    const { name, location, totalSlots, availableSlots, hourlyRate, admin } =
      req.body;

    if (!name || !location || !totalSlots || !availableSlots || !hourlyRate || !admin) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const newParking = await parkingLotSchema.create(req.body);

    res.status(201).json({
      message: "Parking Lot Created Successfully",
      data: newParking,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Error while creating parking lot",
      err: err,
    });
  }
};

// Get All Parking Lots
const getAllParking = async (req, res) => {
  try {
    const allParking = await parkingLotSchema.find().populate("admin", "name email");

    res.status(200).json({
      message: "Parking Lots fetched successfully",
      data: allParking,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Error while fetching parking lots",
      err: err,
    });
  }
};

// Get Parking by ID
const getParkingById = async (req, res) => {
  try {
    const parking = await parkingLotSchema.findById(req.params.id);

    if (!parking) {
      return res.status(404).json({
        message: "Parking Lot Not Found",
      });
    }

    res.status(200).json({
      message: "Parking fetched successfully",
      data: parking,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Error while fetching parking lot",
      err: err,
    });
  }
};

// Update Parking
const updateParking = async (req, res) => {
  try {
    const updatedParking = await parkingLotSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedParking) {
      return res.status(404).json({
        message: "Parking Lot Not Found",
      });
    }

    res.status(200).json({
      message: "Parking Lot Updated Successfully",
      data: updatedParking,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Error while updating parking lot",
      err: err,
    });
  }
};

// Delete Parking
const deleteParking = async (req, res) => {
  try {
    const deletedParking = await parkingLotSchema.findByIdAndDelete(req.params.id);

    if (!deletedParking) {
      return res.status(404).json({
        message: "Parking Lot Not Found",
      });
    }

    res.status(200).json({
      message: "Parking Lot Deleted Successfully",
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Error while deleting parking lot",
      err: err,
    });
  }
};

// Get Parking Summary (Admin Dashboard)
const getParkingSummary = async (req, res) => {
  try {
    const lots = await parkingLotSchema.find();

    if (!lots) {
      return res.status(200).json({
        totalSlots: 0,
        availableSlots: 0,
        bookedSlots: 0,
      });
    }

    let totalSlots = 0;
    let availableSlots = 0;

    lots.forEach((lot) => {
      totalSlots += lot.totalSlots || 0;
      availableSlots += lot.availableSlots || 0;
    });

    res.status(200).json({
      totalSlots,
      availableSlots,
      bookedSlots: totalSlots - availableSlots,
    });

  } catch (err) {
    console.log("SUMMARY ERROR:", err); // 👈 important for debugging
    res.status(500).json({
      message: "Error while fetching summary",
      error: err.message,
    });
  }
};

module.exports = {
  createParking,
  getAllParking,
  getParkingById,
  updateParking,
  deleteParking,
  getParkingSummary
};