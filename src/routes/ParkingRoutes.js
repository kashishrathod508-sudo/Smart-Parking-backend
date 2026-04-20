const express = require("express");
const router = express.Router();
const parkingController = require("../controllers/ParkingController");

// Create Parking Lot
router.post("/create", parkingController.createParking);

// Get All Parking Lots
router.get("/all", parkingController.getAllParking);


// Get Parking Summary
router.get("/summary", parkingController.getParkingSummary);

// Get Parking By ID
router.get("/:id", parkingController.getParkingById);

// Update Parking Lot
router.put("/:id", parkingController.updateParking);

// Delete Parking Lot
router.delete("/:id", parkingController.deleteParking);


module.exports = router;