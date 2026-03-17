import { request } from "../services/apiClient";

export function transferMoney(data) {
    return request("/transactions", {
        method: "POST",
        body: JSON.stringify(data)
    });
}

export function getTransactions(accountNumber) {
    return request(`/transactions/${accountNumber}`);
}