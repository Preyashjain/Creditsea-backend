// Mock OTP storage (in-memory for testing)
let otpStorage = {};

const sendOtp = (req, res) => {
  const { phone } = req.body;
  if (!phone) {
    return res.status(400).json({ message: "Phone number is required" });
  }

  // Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000);
  otpStorage[phone] = otp;

  console.log(`OTP for ${phone}: ${otp}`); // For testing, you’d send via SMS service

  return res.status(200).json({ message: "OTP sent successfully" });
};

const verifyOtp = (req, res) => {
  const { phone, otp } = req.body;
  if (!phone || !otp) {
    return res.status(400).json({ message: "Phone and OTP are required" });
  }

  if (otpStorage[phone] && otpStorage[phone] == otp) {
    delete otpStorage[phone]; // OTP used, remove it
    return res.status(200).json({ message: "OTP verified successfully" });
  } else {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }
};

const updateProfile = (req, res) => {
  const { userId, name, email } = req.body;
  if (!userId || !name || !email) {
    return res.status(400).json({ message: "UserId, name and email are required" });
  }

  // Normally save/update user profile in DB
  return res.status(200).json({
    message: "Profile updated successfully",
    data: { userId, name, email },
  });
};

module.exports = { sendOtp, verifyOtp, updateProfile };
