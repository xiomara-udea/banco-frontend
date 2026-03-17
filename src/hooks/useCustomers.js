import { useEffect, useState } from "react";
import { getCustomers } from "../api/customerApi";

function useCustomers() {

    const [customers, setCustomers] = useState([]);

    async function loadCustomers() {
        const data = await getCustomers();
        setCustomers(data);
    }

    useEffect(() => {
        loadCustomers();
    }, []);

    return { customers, loadCustomers };
}

export default useCustomers;