const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/Users");
require("dotenv").config();

const router = express.Router();


router.post("/signup", async (req, res) => {
  try {
    const { email, password, pin } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ msg: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let hashedPin = null;
    if (pin) {
      const pinSalt = await bcrypt.genSalt(10);
      hashedPin = await bcrypt.hash(pin, pinSalt);
    }

    const newUser = new User({ email, password: hashedPassword, pin: hashedPin });
    await newUser.save();

    res.json({ msg: "User registered successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });


    const tempToken = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "10m" });

    res.json({
      msg: "Password verified. Enter PIN.",
      tempToken
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/verify-pin", async (req, res) => {
  try {
    const { pin } = req.body;
    const tempToken = req.header("Authorization")?.split(" ")[1];

    if (!tempToken) return res.status(401).json({ msg: "No token provided" });


    const decoded = jwt.verify(tempToken, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) return res.status(404).json({ msg: "User not found" });

    const isPinCorrect = await bcrypt.compare(pin, user.pin);
    if (!isPinCorrect) return res.status(400).json({ msg: "Invalid PIN" });


    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.json({
      msg: "Login successful",
      token,
      user: { id: user._id, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


module.exports = router;
