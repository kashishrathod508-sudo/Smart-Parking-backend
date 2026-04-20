const userSchema = require("../models/UserModel");
const bcrypt = require("bcrypt");
const mailSend = require("../utils/MailUtil");
const jwt = require("jsonwebtoken");
const secret = "secret";

// ⭐ REGISTER USER
const registerUser = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const savedUser = await userSchema.create({
      ...req.body,
      password: hashedPassword
    });

    await mailSend(
      savedUser.email,
      "Welcome to our app",
      "Thank you for registering with our app."
    );

    res.status(201).json({
      message: "user created successfully",
      data: savedUser
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "error while creating user",
      err
    });
  }
};

// ⭐ LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const foundUser = await userSchema.findOne({ email });

    if (!foundUser) {
      return res.status(404).json({ message: "user not found" });
    }

    const isPasswordMatched = await bcrypt.compare(
      password,
      foundUser.password
    );

    if (!isPasswordMatched) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }

    const token = jwt.sign(
      {
        id: foundUser._id,
        role: foundUser.role
      },
      secret,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login Success",
      token,
      role: foundUser.role,
      userId: foundUser._id
    });

  } catch (err) {
    res.status(500).json({
      message: "error while logging in",
      err
    });
  }
};

// ⭐⭐ NEW FUNCTION — RETURN ALL USERS FOR ADMIN
const getAllUsers = async (req, res) => {
  try {
    const users = await userSchema.find();

    res.status(200).json({
      message: "All users fetched successfully",
      totalUsers: users.length,
      data: users,
    });
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch users",
      err,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getAllUsers
};