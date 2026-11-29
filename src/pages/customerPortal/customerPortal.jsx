import "./customerPortal.css";
import { useContext, useEffect, useState } from "react";
import { Outlet } from "react-router-dom";

import AccountNavigation from "../../components/accountCustomer/accountNavigation/accountNavigation.jsx";
import { UserContext } from "../../context/userContext.jsx";
import { getCustomerByUserId } from "../../connections/noviCustomers.js";

function CustomerPortal() {
    const { user, token } = useContext(UserContext);
    const userId = user?.id;

    const [customer, setCustomer] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");

    useEffect(() => {
        setCustomer(null);
        setErrorMessage("");

        if (userId == null || !token) return;

        let ignore = false;

        async function fetchCustomer() {
            try {
                const customerData = await getCustomerByUserId(userId, token);

                if (ignore) return;

                if (!customerData) {
                    setErrorMessage("Er is geen klantprofiel gevonden voor dit account.");
                    return;
                }

                setCustomer(customerData);
            } catch (error) {
                if (ignore) return;

                console.error("Klant ophalen mislukt", error);
                setErrorMessage("Je klantgegevens konden niet worden opgehaald.");
            }
        }

        fetchCustomer();

        return () => {
            ignore = true;
        };
    }, [userId, token]);

    return (
        <div className="customer-portal-container">
            <AccountNavigation customer={customer} />

            <div className="account-customer-content">
                {errorMessage && <p role="alert">{errorMessage}</p>}

                {userId != null && token && !customer && !errorMessage && (
                    <p>Klantgegevens laden…</p>
                )}

                {customer && <Outlet context={{ customer }} />}
            </div>
        </div>
    );
}

export default CustomerPortal;