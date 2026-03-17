import { request } from "../services/apiClient";

export function getCustomers() {
    return request("/customers");
}

export function createCustomer(customer) {
    return request("/customers", {
        method: "POST",
        body: JSON.stringify(customer)
    });
}