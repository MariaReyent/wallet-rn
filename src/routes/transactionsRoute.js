import express from "express";
import { Router } from "express";
import {
  createTransaction,
  deleteTransaction,
  getSummaryTransactions,
  getTransactionsByUserId,
} from "../controllers/transactionsController.js";

const router = express.Router();

router.get("/:userId", getTransactionsByUserId);

router.post("/", createTransaction);

router.delete("/:id", deleteTransaction);

router.get("/summary/:userId", getSummaryTransactions);

export default router;
