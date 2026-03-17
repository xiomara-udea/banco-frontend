import { useState } from "react";
import { transferMoney } from "../api/transactionApi";

function TransferPage() {

    const [fromAccount, setFromAccount] = useState("");
    const [toAccount, setToAccount] = useState("");
    const [amount, setAmount] = useState("");

    async function handleSubmit(e) {
    e.preventDefault();

    if (!fromAccount || !toAccount || !amount) {
        alert("Todos los campos son obligatorios");
        return;
    }

    const parsedAmount = parseFloat(amount);

    if (isNaN(parsedAmount)) {
        alert("Monto inválido");
        return;
    }

    const data = {
        senderAccountNumber: fromAccount,
        receiverAccountNumber: toAccount,
        amount: parsedAmount
    };

    console.log("DATA ENVIADA:", data);

    try {
        // 🔥 AQUÍ ya viene el JSON directo
        const result = await transferMoney(data);

        console.log("RESPUESTA BACKEND:", result);

        alert("Transferencia realizada");

        setFromAccount("");
        setToAccount("");
        setAmount("");

    } catch (error) {
        console.error(error);

        // 🔥 aquí normalmente viene el error del backend
        alert("Error en la transferencia");
    }
}

    return (
        <div>

            <h1>Transferir dinero</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Cuenta origen"
                    value={fromAccount}
                    onChange={(e) => setFromAccount(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Cuenta destino"
                    value={toAccount}
                    onChange={(e) => setToAccount(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Monto"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />

                <button type="submit">
                    Transferir
                </button>

            </form>

        </div>
    );
}

export default TransferPage;