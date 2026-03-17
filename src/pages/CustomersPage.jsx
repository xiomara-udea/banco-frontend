import { useState } from "react";
import useCustomers from "../hooks/useCustomers.js";
import { createCustomer } from "../api/customerApi";

function CustomersPage() {

    const { customers, loadCustomers } = useCustomers();

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [balance, setBalance] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();

        const customer = {
            firstName,
            lastName,
            balance: parseFloat(balance),
            accountNumber: Date.now().toString() // 🔥 genera uno automático
        };

        await createCustomer(customer);

        setFirstName("");
        setLastName("");
        setBalance("");

        loadCustomers();
    }

    return (
        <div>

            <h1>Clientes</h1>

            <h2>Crear cliente</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Nombre"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Apellido"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Balance"
                    value={balance}
                    onChange={(e) => setBalance(e.target.value)}
                />

                <button type="submit">
                    Crear
                </button>

            </form>

            <h2>Lista de clientes</h2>

            <table border="1">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Apellido</th>
                        <th>Balance</th>
                    </tr>
                </thead>

                <tbody>

                    {Array.isArray(customers) && customers.map((c) => (
                        <tr key={c.id}>
                            <td>{c.id}</td>
                            <td>{c.firstName}</td>
                            <td>{c.lastName}</td>
                            <td>{c.balance}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    );
}

export default CustomersPage;