// Mock OTP generator (in real case, integrate Twilio / Firebase)
export const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOTP = (mobile, otp) => {
  console.log(`Sending OTP ${otp} to mobile: ${mobile}`);
  return true; // Mock send
};
