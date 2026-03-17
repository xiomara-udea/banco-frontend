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
            // 🔥 AQUÍ ya viene el JSON directo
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
        <div>

            <h1>Historial de Transacciones</h1>

            <input
                type="text"
                placeholder="Número de cuenta"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
            />

            <button onClick={handleSearch}>
                Buscar
            </button>

            {loading && <p>Cargando...</p>}

            <table border="1">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Cuenta Origen</th>
                        <th>Cuenta Destino</th>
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
                                <td>{t.amount}</td>
                                <td>{new Date(t.timestamp).toLocaleString()}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No hay transacciones</td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default TransactionsPage;