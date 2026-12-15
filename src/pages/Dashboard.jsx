
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  const [transactions, setTransactions] = useState(() => {
    return JSON.parse(localStorage.getItem("transactions")) || [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { ...transaction, id: Date.now() },
      ...prev,
    ]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="dashboard">
      <Navbar />

      <main className="main-content">
        <h1>Income & Expense Tracker</h1>
        <p>Manage your money smartly.</p>

        <SummaryCards
          income={income}
          expense={expense}
          balance={income - expense}
        />

        <div className="content-grid">
          <TransactionForm onAdd={addTransaction} />
          <ExpenseChart transactions={transactions} />
        </div>

        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
        />
      </main>
    </div>
  );
}

export default Dashboard;
