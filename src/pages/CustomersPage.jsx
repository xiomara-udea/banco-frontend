import { useState } from "react";
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from "../api/customerApi";

function CustomersPage() {

    // 🔹 FORM
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [accountNumber, setAccountNumber] = useState("");
    const [balance, setBalance] = useState("");

    // 🔹 LISTA
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loaded, setLoaded] = useState(false);

    // 🔹 EDIT MODE
    const [editingId, setEditingId] = useState(null);

    // 🔹 CREAR / ACTUALIZAR
    async function handleSubmit(e) {
        e.preventDefault();

        const data = {
            firstName,
            lastName,
            accountNumber,
            balance: parseFloat(balance)
        };

        try {
            if (editingId) {
                await updateCustomer(editingId, data);
                alert("Cliente actualizado");
                setEditingId(null);
            } else {
                await createCustomer(data);
                alert("Cliente creado");
            }

            // limpiar
            setFirstName("");
            setLastName("");
            setAccountNumber("");
            setBalance("");

            await handleLoadCustomers();

        } catch (error) {
            console.error(error);
            alert("Error");
        }
    }

    // 🔹 CARGAR CLIENTES
    async function handleLoadCustomers() {
        setLoading(true);

        try {
            const data = await getCustomers();
            setCustomers(data);
            setLoaded(true);
        } catch (error) {
            alert("Error al cargar clientes");
        }

        setLoading(false);
    }

    // 🔹 EDITAR
    function handleEdit(c) {
        setFirstName(c.firstName);
        setLastName(c.lastName);
        setAccountNumber(c.accountNumber);
        setBalance(c.balance);
        setEditingId(c.id);
    }

    // 🔹 ELIMINAR
    async function handleDelete(id) {
        if (!window.confirm("¿Seguro que quieres eliminar este cliente?")) return;

        try {
            await deleteCustomer(id);
            alert("Cliente eliminado");
            await handleLoadCustomers();
        } catch (error) {
            alert("Error al eliminar");
        }
    }

    return (
        <div className="container mt-5">

            <h1 className="text-center mb-4">👥 Clientes</h1>

            {/* 🧾 FORM */}
            <div className="card p-4 mb-4 shadow">
                <h4>{editingId ? "Editar Cliente" : "Agregar Cliente"}</h4>

                <form onSubmit={handleSubmit}>

                    <input className="form-control mb-2"
                        placeholder="Nombre"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                    />

                    <input className="form-control mb-2"
                        placeholder="Apellido"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                    />

                    <input className="form-control mb-2"
                        placeholder="Número de cuenta"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                    />

                    <input className="form-control mb-3"
                        type="number"
                        placeholder="Saldo"
                        value={balance}
                        onChange={(e) => setBalance(e.target.value)}
                    />

                    <button className={`btn ${editingId ? "btn-warning" : "btn-success"}`}>
                        {editingId ? "Actualizar" : "Crear"}
                    </button>

                </form>
            </div>

            {/* 🔘 BOTÓN */}
            <div className="text-center mb-4">
                <button className="btn btn-primary" onClick={handleLoadCustomers}>
                    Consultar clientes
                </button>
            </div>

            {/* 📊 TABLA */}
            {loaded && (
                <div className="card p-3 shadow">

                    <table className="table table-striped">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Apellido</th>
                                <th>Cuenta</th>
                                <th>Saldo</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>

                            {customers.map((c) => (
                                <tr key={c.id}>
                                    <td>{c.id}</td>
                                    <td>{c.firstName}</td>
                                    <td>{c.lastName}</td>
                                    <td>{c.accountNumber}</td>
                                    <td>${c.balance}</td>
                                    <td>
                                        <button 
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleEdit(c)}
                                        >
                                            Editar
                                        </button>

                                        <button 
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(c.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}

                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
}

export default CustomersPage;