
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

function SummaryCards({ income, expense, balance }) {
  const cards = [
    {
      title: "Total Balance",
      amount: balance,
      icon: <Wallet />,
      className: "balance-card",
    },
    {
      title: "Total Income",
      amount: income,
      icon: <TrendingUp />,
      className: "income-card",
    },
    {
      title: "Total Expenses",
      amount: expense,
      icon: <TrendingDown />,
      className: "expense-card",
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div className={`summary-card ${card.className}`} key={card.title}>
          <div className="card-icon">{card.icon}</div>
          <h3>{card.title}</h3>
          <h2>₹{card.amount.toLocaleString("en-IN")}</h2>
        </div>
      ))}
    </div>
  );
}

export default SummaryCards;
