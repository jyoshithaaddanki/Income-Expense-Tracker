
import { useState, useEffect } from "react";

function TransactionForm({ onAdd, editingTransaction, onCancel }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Other");

  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(String(editingTransaction.amount));
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
    }
  }, [editingTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !Number.isFinite(Number(amount)) || Number(amount) <= 0) {
      alert("Please enter a valid name and amount.");
      return;
    }

    onAdd({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: editingTransaction?.date || new Date().toLocaleDateString(),
    });

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("Other");
  };

  const handleCancel = () => {
    setTitle("");
    setAmount("");
    setType("income");
    setCategory("Other");
    onCancel();
  };

  return (
    <div className="panel">
      <h2>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="Enter transaction name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={60}
          required
        />

        <label>Amount (₹)</label>
        <input
          type="number"
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Other</option>
          <option>Salary</option>
          <option>Food</option>
          <option>Shopping</option>
          <option>Travel</option>
          <option>Education</option>
          <option>Bills</option>
        </select>

        <button type="submit">
          {editingTransaction ? "Update Transaction" : "Add Transaction"}
        </button>

        {editingTransaction && (
          <button type="button" onClick={handleCancel}>
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  );
}

export default TransactionForm;
