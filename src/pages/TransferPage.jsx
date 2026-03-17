import { useState } from "react";
import { transferMoney } from "../api/transactionApi";

function TransferPage() {

    const [sender, setSender] = useState("");
    const [receiver, setReceiver] = useState("");
    const [amount, setAmount] = useState("");

    async function handleTransfer() {

        await transferMoney({
            senderAccountNumber: sender,
            receiverAccountNumber: receiver,
            amount: amount
        });

        alert("Transferencia realizada");
    }

    return (

        <div>

            <h1>Transferencia</h1>

            <div className="card">

                <input
                    placeholder="Cuenta origen"
                    onChange={(e) => setSender(e.target.value)}
                />

                <input
                    placeholder="Cuenta destino"
                    onChange={(e) => setReceiver(e.target.value)}
                />

                <input
                    placeholder="Monto"
                    onChange={(e) => setAmount(e.target.value)}
                />

                <button onClick={handleTransfer}>
                    Transferir
                </button>

            </div>

        </div>

    );

}

export default TransferPage;