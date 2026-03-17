const BASE_URL = "http://localhost:8080/api/customers";

// 🔹 OBTENER TODOS
export async function getCustomers() {
    const response = await fetch(BASE_URL);
    return await response.json();
}

// 🔹 CREAR
export async function createCustomer(data) {
    const response = await fetch(BASE_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Error al crear cliente");
    }

    return await response.json();
}

// 🔹 ACTUALIZAR
export async function updateCustomer(id, data) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    if (!response.ok) {
        throw new Error("Error al actualizar cliente");
    }

    return await response.json();
}

// 🔹 ELIMINAR
export async function deleteCustomer(id) {
    const response = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Error al eliminar cliente");
    }
}