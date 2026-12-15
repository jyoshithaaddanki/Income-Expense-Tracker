
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

function Dashboard() {
  const [transactions, setTransactions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("transactions")) || [];
    } catch {
      return [];
    }
  });

  const [editingTransaction, setEditingTransaction] = useState(null);
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    if (editingTransaction) {
      setTransactions((prev) =>
        prev.map((item) =>
          item.id === editingTransaction.id
            ? { ...transaction, id: item.id }
            : item
        )
      );
      setEditingTransaction(null);
    } else {
      setTransactions((prev) => [
        { ...transaction, id: Date.now() },
        ...prev,
      ]);
    }
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((item) => item.id !== id));

    if (editingTransaction?.id === id) {
      setEditingTransaction(null);
    }
  };

  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesType =
      filterType === "all" || item.type === filterType;

    const matchesCategory =
      filterCategory === "all" || item.category === filterCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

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
          <TransactionForm
            onAdd={addTransaction}
            editingTransaction={editingTransaction}
            onCancel={() => setEditingTransaction(null)}
          />

          <ExpenseChart transactions={transactions} />
        </div>

        <TransactionList
          transactions={filteredTransactions}
          onDelete={deleteTransaction}
          onEdit={setEditingTransaction}
          search={search}
          setSearch={setSearch}
          filterType={filterType}
          setFilterType={setFilterType}
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
        />
      </main>
    </div>
  );
}

export default Dashboard;
