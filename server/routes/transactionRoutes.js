const express = require("express");
const router = express.Router();
const { 
  issueBook, 
  returnBook, 
  getAllTransactions 
} = require("../controllers/transactionController");

// @route   GET /api/transactions
// @desc    Get all transactions (Used for Monitor Page)
router.get("/", getAllTransactions); 

// @route   POST /api/transactions/issue
// @desc    Issue a book to a student
router.post("/issue", issueBook);

// @route   POST /api/transactions/return
// @desc    Return a book
router.post("/return", returnBook);

module.exports = router;