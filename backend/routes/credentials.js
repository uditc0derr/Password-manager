const express = require("express");
const router = express.Router();
const Credential = require("../models/Credential");
const auth = require("../middleware/auth"); 
const CryptoJS = require("crypto-js");
require("dotenv").config();

const SECRET_KEY = process.env.SECRET_KEY || "mysecretkey"; 


router.post("/", auth, async (req, res) => {
  try {
    const { website, username, password } = req.body;

    // Encrypt password
    const encryptedPassword = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();

    const newCredential = new Credential({
      userId: req.user,
      website,
      username,
      password: encryptedPassword
    });

    await newCredential.save();
    res.json({ msg: "Credential saved successfully", credential: newCredential });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.get("/",auth, async (req, res) => {
  try {
    const credentials = await Credential.find({ userId: req.user });


    const decrypted = credentials.map(item => {
      const bytes = CryptoJS.AES.decrypt(item.password, SECRET_KEY);
      const originalPassword = bytes.toString(CryptoJS.enc.Utf8);
      return {
        _id: item._id,
        website: item.website,
        username: item.username,
        password: originalPassword
      };
    });

    res.json(decrypted);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.put("/:id", auth, async (req, res) => {
  try {
    const { website, username, password } = req.body;

    const updateData = {};
    if (website) updateData.website = website;
    if (username) updateData.username = username;
    if (password) {
      const encryptedPassword = CryptoJS.AES.encrypt(password, SECRET_KEY).toString();
      updateData.password = encryptedPassword;
    }

    const updatedCredential = await Credential.findOneAndUpdate(
      { _id: req.params.id, userId: req.user },
      { $set: updateData },
      { new: true } 
    );

    if (!updatedCredential) return res.status(404).json({ msg: "Credential not found" });

    res.json({ msg: "Credential updated successfully", credential: updatedCredential });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", auth, async (req, res) => {
  try {
    const deleted = await Credential.findOneAndDelete({ _id: req.params.id, userId: req.user });
    if (!deleted) return res.status(404).json({ msg: "Credential not found" });
    res.json({ msg: "Credential deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
