// controllers/loanController.js
let loanApplications = {};

export const applyLoan = (req, res) => {
  const { userId, amount, tenure } = req.body;
  if (!userId || !amount || !tenure) {
    return res.status(400).json({ message: "UserId, amount, and tenure are required" });
  }

  loanApplications[userId] = {
    amount,
    tenure,
    status: "Pending",
  };

  return res.status(201).json({
    message: "Loan application submitted successfully",
    data: loanApplications[userId],
  });
};

export const getLoanStatus = (req, res) => {
  const { userId } = req.params;
  if (!loanApplications[userId]) {
    return res.status(404).json({ message: "No loan found for this user" });
  }

  return res.status(200).json({
    userId,
    loan: loanApplications[userId],
  });
};
