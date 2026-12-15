
import { useState } from "react";

function TransactionForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("Other");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || Number(amount) <= 0) {
      alert("Please enter valid transaction details");
      return;
    }

    onAdd({
      title,
      amount: Number(amount),
      type,
      category,
      date: new Date().toLocaleDateString(),
    });

    setTitle("");
    setAmount("");
    setType("income");
    setCategory("Other");
  };

  return (
    <div className="panel">
      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>
        <label>Transaction Name</label>
        <input
          type="text"
          placeholder="Enter transaction name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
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

        <button type="submit">Add Transaction</button>
      </form>
    </div>
  );
}

export default TransactionForm;
