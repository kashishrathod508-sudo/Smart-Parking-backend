const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connect
mongoose.connect("mongodb://localhost:27017/spotsaver");

// Simple test route
app.get("/", (req, res) => {
  res.send("Backend running...");
});

app.listen(3002, () => {
  console.log("Server running on 3002");
});