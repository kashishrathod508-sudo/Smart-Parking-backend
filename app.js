const express = require("express")
const app = express()
const cors = require("cors")
require("dotenv").config()

app.use(express.json())
app.use(cors())

// FIXED PATH
const DBConnection = require("./src/utils/DBConnection")
DBConnection()

const userRoutes = require("./src/routes/UserRoutes")
app.use("/user", userRoutes)

const parkingRoutes = require("./src/routes/ParkingRoutes")
app.use("/parking", parkingRoutes)

const bookingRoutes = require("./src/routes/BookingRoutes")
app.use("/booking", bookingRoutes)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log("Server running on port " + PORT)
})