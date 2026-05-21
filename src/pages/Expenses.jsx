import { useState, useEffect } from "react";

import axios from "axios";

import ExpenseChart
from "../components/ExpenseChart";

function Expenses() {

  // Expenses State

  const [expenses, setExpenses] =
    useState([]);

  // Form States

  const [name, setName] =
    useState("");

  const [amount, setAmount] =
    useState("");

  const [purpose, setPurpose] =
    useState("");

  // ==========================
  // FETCH EXPENSES
  // ==========================

  const fetchExpenses =
    async () => {

      try {

        const response =
          await axios.get(
            "http://localhost:5000/expenses"
          );

        setExpenses(response.data);

      }

      catch (error) {

        console.log(error);

      }

    };

  useEffect(() => {

    fetchExpenses();

  }, []);

  // ==========================
  // ADD EXPENSE
  // ==========================

  const addExpense =
    async () => {

      if (
        name === "" ||
        amount === "" ||
        purpose === ""
      ) {

        alert(
          "Please fill all fields"
        );

        return;
      }

      try {

        await axios.post(
          "http://localhost:5000/add-expense",

          {
            name,
            amount,
            purpose
          }
        );

        fetchExpenses();

        setName("");
        setAmount("");
        setPurpose("");

      }

      catch (error) {

        console.log(error);

      }

    };

  // ==========================
  // DELETE EXPENSE
  // ==========================

  const deleteExpense =
    async (id) => {

      try {

        await axios.delete(

          `http://localhost:5000/delete-expense/${id}`

        );

        fetchExpenses();

      }

      catch (error) {

        console.log(error);

      }

    };

  // ==========================
  // TOTAL EXPENSE
  // ==========================

  const totalExpense =
    expenses.reduce(

      (total, expense) =>

        total +
        Number(expense.amount),

      0
    );

  // Members

  const totalMembers = 5;

  // Split Amount

  const splitAmount =
    totalExpense / totalMembers;

  return (

    <div className="expenses">

      <h1>Expenses</h1>

      {/* Summary */}

      <div className="summary-box">

        <h2>
          Total Expense:
          ₹ {totalExpense}
        </h2>

        <h2>
          Members:
          {totalMembers}
        </h2>

        <h2>
          Per Person:
          ₹ {splitAmount.toFixed(2)}
        </h2>

      </div>

      {/* Expense Form */}

      <div className="expense-form">

        <input
          type="text"
          placeholder="Member Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) =>
            setAmount(e.target.value)
          }
        />

        <input
          type="text"
          placeholder="Purpose"
          value={purpose}
          onChange={(e) =>
            setPurpose(e.target.value)
          }
        />

        <button onClick={addExpense}>
          Add Expense
        </button>

      </div>

      {/* Chart */}

      <ExpenseChart
        expenses={expenses}
      />

      {/* Expense List */}

      <div className="expense-list">

        {expenses.map((expense) => (

          <div
            className="expense-card"
            key={expense._id}
          >

            <h3>
              {expense.name}
            </h3>

            <p>
              ₹ {expense.amount}
            </p>

            <span>
              {expense.purpose}
            </span>

            <br />

            <button
              className="delete-btn"

              onClick={() =>
                deleteExpense(
                  expense._id
                )
              }
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Expenses;