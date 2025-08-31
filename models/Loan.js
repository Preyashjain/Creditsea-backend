import mongoose from "mongoose";

const loanSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true },
  tenure: { type: Number, required: true }, // in months
  status: { 
    type: String, 
    enum: ["Submitted", "Under Review", "Approved", "Rejected", "Disbursed"], 
    default: "Submitted" 
  },
}, { timestamps: true });

export default mongoose.model("Loan", loanSchema);
