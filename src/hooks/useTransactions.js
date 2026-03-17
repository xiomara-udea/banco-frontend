import { useState } from "react";
import { getTransactions } from "../api/transactionApi";

export default function useTransactions() {

    const [transactions, setTransactions] = useState([]);

    async function search(accountNumber) {
        const data = await getTransactions(accountNumber);
        setTransactions(data);
    }

    return { transactions, search };
}