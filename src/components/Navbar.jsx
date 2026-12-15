
import { Wallet } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Wallet size={28} />
        <h2>MoneyManager</h2>
      </div>

      <div className="nav-profile">
        <span>My Dashboard</span>
      </div>
    </nav>
  );
}

export default Navbar;
