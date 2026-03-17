import { BrowserRouter, Routes, Route } from "react-router-dom";

import CustomersPage from "./pages/CustomersPage";
import TransferPage from "./pages/TransferPage";
import TransactionsPage from "./pages/TransactionsPage";

function App() {
    return (
        <BrowserRouter>

            {/* 🔥 NAVBAR */}
            <nav className="navbar navbar-dark bg-dark px-3">

              <span className="navbar-brand">🏦 Banco</span>

              <div>
                <a className="btn btn-outline-light me-2" href="/">Clientes</a>
                <a className="btn btn-outline-light me-2" href="/transfer">Transferir</a>
                <a className="btn btn-outline-light" href="/transactions">Historial</a>
              </div>

            </nav>

            <Routes>
                <Route path="/" element={<CustomersPage />} />
                <Route path="/transfer" element={<TransferPage />} />
                <Route path="/transactions" element={<TransactionsPage />} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;