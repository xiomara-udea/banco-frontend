import { useState } from "react";
import { getTransactions } from "../api/transactionApi";

function TransactionsPage() {

    const [accountNumber, setAccountNumber] = useState("");
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(false);

    async function handleSearch() {

        if (!accountNumber) {
            alert("Ingrese un número de cuenta");
            return;
        }

        setLoading(true);

        try {
            // 🔥 ya devuelve JSON directo
            const data = await getTransactions(accountNumber);

            console.log("TRANSACCIONES:", data);

            setTransactions(data);

        } catch (error) {
            console.error(error);
            alert("Error al consultar transacciones");
            setTransactions([]);
        }

        setLoading(false);
    }

    return (
        <div className="container mt-5">

            <h1 className="text-center mb-4">📜 Historial de Transacciones</h1>

            {/* 🔍 BUSCADOR */}
            <div className="card p-4 mb-4 shadow">

                <input
                    className="form-control mb-3"
                    type="text"
                    placeholder="Número de cuenta (ej: 1001)"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                />

                <button 
                    className="btn btn-primary"
                    onClick={handleSearch}
                    disabled={loading}
                >
                    {loading ? "Buscando..." : "Buscar"}
                </button>

            </div>

            {/* ⏳ LOADING */}
            {loading && (
                <p className="text-center">Cargando transacciones...</p>
            )}

            {/* 📊 TABLA */}
            <div className="card p-3 shadow">

                <table className="table table-striped">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Origen</th>
                            <th>Destino</th>
                            <th>Monto</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>

                    <tbody>

                        {transactions.length > 0 ? (
                            transactions.map((t) => (
                                <tr key={t.id}>
                                    <td>{t.id}</td>
                                    <td>{t.senderAccountNumber}</td>
                                    <td>{t.receiverAccountNumber}</td>
                                    <td>${t.amount}</td>
                                    <td>{new Date(t.timestamp).toLocaleString()}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No hay transacciones
                                </td>
                            </tr>
                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default TransactionsPage;