const express = require("express");
const router = express.Router();

// Example controller functions (replace with your real ones)
router.post("/register", (req, res) => {
  res.json({ message: "User registered successfully" });
});

router.post("/login", (req, res) => {
  res.json({ message: "User logged in successfully" });
});

module.exports = router;
