import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Banco</h2>

      <div className="nav-links">
        <Link to="/">Clientes</Link>
        <Link to="/transfer">Transferencia</Link>
        <Link to="/transactions">Transacciones</Link>
      </div>
    </nav>
  );
}

export default Navbar;