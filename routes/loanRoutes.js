// routes/loanRoutes.js
import express from "express";
import { applyLoan, getLoanStatus } from "../controllers/loanController.js";

const router = express.Router();

router.post("/apply", applyLoan);
router.get("/:userId", getLoanStatus);

export default router;
