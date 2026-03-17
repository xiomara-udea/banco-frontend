import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { transferMoney } from "../api/transactionApi";

function TransferPage() {

    const [fromAccount, setFromAccount] = useState("");
    const [toAccount, setToAccount] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();

        if (!fromAccount || !toAccount || !amount) {
            alert("Todos los campos son obligatorios");
            return;
        }

        const parsedAmount = parseFloat(amount);

        if (isNaN(parsedAmount) || parsedAmount <= 0) {
            alert("Monto inválido");
            return;
        }

        const data = {
            senderAccountNumber: fromAccount,
            receiverAccountNumber: toAccount,
            amount: parsedAmount
        };

        console.log("DATA ENVIADA:", data);

        setLoading(true);

        try {
            const result = await transferMoney(data);

            console.log("RESPUESTA BACKEND:", result);

            alert("Transferencia realizada");

            setFromAccount("");
            setToAccount("");
            setAmount("");

            // 🔥 Redirige al historial
            navigate("/transactions");

        } catch (error) {
            console.error(error);
            alert("Error en la transferencia");
        }

        setLoading(false);
    }

    return (
        <div className="container mt-5">

            <h1 className="mb-4 text-center">💸 Transferir dinero</h1>

            <div className="card p-4 shadow">

                <form onSubmit={handleSubmit}>

                    <div className="mb-3">
                        <label className="form-label">Cuenta origen</label>
                        <input
                            className="form-control"
                            type="text"
                            placeholder="Ej: 1001"
                            value={fromAccount}
                            onChange={(e) => setFromAccount(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Cuenta destino</label>
                        <input
                            className="form-control"
                            type="text"
                            placeholder="Ej: 1002"
                            value={toAccount}
                            onChange={(e) => setToAccount(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label className="form-label">Monto</label>
                        <input
                            className="form-control"
                            type="number"
                            placeholder="Ej: 500"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                        />
                    </div>

                    <button 
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Procesando..." : "Transferir"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default TransferPage;