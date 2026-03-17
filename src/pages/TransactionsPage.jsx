import { useState } from "react";
import useTransactions from "../hooks/useTransactions";

function TransactionsPage() {

    const [account, setAccount] = useState("");

    const { transactions, search } = useTransactions();

    return (

        <div>

            <h1>Historial de Transacciones</h1>

            <div className="card">

                <input
                    placeholder="Número de cuenta"
                    onChange={(e) => setAccount(e.target.value)}
                />

                <button onClick={() => search(account)}>
                    Buscar
                </button>

            </div>

            <table>

                <thead>

                    <tr>
                        <th>Origen</th>
                        <th>Destino</th>
                        <th>Monto</th>
                    </tr>

                </thead>

                <tbody>

                    {transactions.map((t, i) => (

                        <tr key={i}>

                            <td>{t.senderAccountNumber}</td>
                            <td>{t.receiverAccountNumber}</td>
                            <td>{t.amount}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default TransactionsPage;