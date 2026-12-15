
import { Trash2 } from "lucide-react";

function TransactionList({ transactions, onDelete }) {
  return (
    <div className="panel transaction-panel">
      <h2>Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="empty-message">
          No transactions yet. Add your first transaction!
        </p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Date</th>
                <th>Type</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((item) => (
                <tr key={item.id}>
                  <td>{item.title}</td>
                  <td>{item.category}</td>
                  <td>{item.date}</td>
                  <td>{item.type}</td>
                  <td className={item.type}>
                    {item.type === "income" ? "+" : "-"}₹
                    {Number(item.amount).toLocaleString("en-IN")}
                  </td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => onDelete(item.id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TransactionList;
