const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  amount: {
    type: Number,
    required: true
  },

  purpose: {
    type: String,
    required: true
  }

});

module.exports =
  mongoose.model(
    "Expense",
    expenseSchema
  );