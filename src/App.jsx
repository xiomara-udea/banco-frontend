import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomersPage from "./pages/CustomersPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CustomersPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;