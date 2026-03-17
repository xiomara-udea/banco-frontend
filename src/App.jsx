import CustomersPage from "./pages/CustomersPage";
import TransferPage from "./pages/TransferPage";
import TransactionsPage from "./pages/TransactionsPage";

function App() {
  return (
    <div>
      <h1>Banco 2026</h1>

      <CustomersPage />
      <hr />

      <TransferPage />
      <hr />

      <TransactionsPage />
    </div>
  );
}

export default App;