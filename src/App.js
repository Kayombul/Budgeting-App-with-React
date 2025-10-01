import React, { useState } from "react";
import "./App.css";
import TransactionForm from "./components/TransactionForm.js";
import TransactionList from "./components/TransactionList.js";

function App() {
  const [transactions, setTransactions] = useState([]);

  // Function to add a new transaction
  const addTransaction = (text, amount) => {
    const newTransaction = { id: Date.now(), text, amount: parseFloat(amount) };
    setTransactions([newTransaction, ...transactions]);
  };

  // Calculate total income
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  // Calculate total expense
  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="App">
      <h1>Budget Tracker</h1>
      <div className="balance">Balance: ${balance.toFixed(2)}</div>

      <div className="summary">
        <div className="income">Income: ${income.toFixed(2)}</div>
        <div className="expense">Expense: ${expense.toFixed(2)}</div>
      </div>

      {/* Form to add a new transaction */}
      <TransactionForm addTransaction={addTransaction} />

      {/* List of transactions */}
      <TransactionList transactions={transactions} />
    </div>
  );
}

export default App;
