import "./accountOrders.css";
import { useContext, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import { UserContext } from "../../../context/userContext.jsx";
import { getOrdersByCustomerId } from "../../../services/customer/ordersByCustomer.js";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function AccountOrders() {
    const { customer } = useOutletContext();
    const { token } = useContext(UserContext);
    const customerId = customer?.id;

    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let ignore = false;

        setData(null);
        setError("");

        if (customerId == null || !token) return;

        async function fetchOrdersFromCustomer() {
            try {
                const orders = await getOrdersByCustomerId(
                    customerId,
                    token
                );

                const shippedOrders = orders.filter(
                    (order) => order.status === "shipped"
                );

                const deliveredOrders = orders.filter(
                    (order) => order.status === "delivered"
                );

                if (ignore) return;

                setData({
                    totalCount: orders.length,
                    shippedCount: shippedOrders.length,
                    deliveredCount: deliveredOrders.length,
                    rows: orders,
                });

            } catch {
                if (!ignore) {
                    setError(
                        "Je bestellingen konden niet worden geladen."
                    );
                }
            }
        }

        fetchOrdersFromCustomer();

        return () => {
            ignore = true;
        };

    }, [customerId, token]);

    function getOrderStatus(status) {
        switch (status) {
            case "pending":
                return "IN AFWACHTING";

            case "confirmed":
                return "BESTELLING BEVESTIGD";

            case "processing":
                return "WORDT VOORBEREID";

            case "shipped":
                return "ONDERWEG NAAR JOU";

            case "delivered":
                return "GELEVERD";

            case "cancelled":
                return "GEANNULEERD";

            default:
                return status?.toUpperCase() ?? "STATUS ONBEKEND";
        }
    }

    return (
        <>
            <p className="account-subtitle">
                MIJN BESTELLINGEN
            </p>

            <p className="account-description">
                BEKIJK DE STATUS, DETAILS EN LEVERING VAN JE ITEMS
            </p>

            <div className="account-customer-orders-statistics-container">

                <div className="account-customer-orders-statistics">
                    <p className="account-customer-orders-statistics-description">
                        ALLE
                    </p>

                    <p className="account-customer-orders-statistics-count">
                        {data
                            ? String(data.totalCount).padStart(2, "0")
                            : "—"}
                    </p>
                </div>

                <div className="account-customer-orders-statistics-secondary">
                    <p className="account-customer-orders-statistics-description-secondary">
                        ONDERWEG
                    </p>

                    <p className="account-customer-orders-statistics-count-secondary">
                        {data
                            ? String(data.shippedCount).padStart(2, "0")
                            : "—"}
                    </p>
                </div>

                <div className="account-customer-orders-statistics-third">
                    <p className="account-customer-orders-statistics-description-third">
                        GELEVERD
                    </p>

                    <p className="account-customer-orders-statistics-count-third">
                        {data
                            ? String(data.deliveredCount).padStart(2, "0")
                            : "—"}
                    </p>
                </div>

            </div>

            {error && <p role="alert">{error}</p>}

            {!error && !data && (
                <p>Bestellingen laden…</p>
            )}

            {data?.rows.length === 0 && (
                <p>Je hebt nog geen bestellingen.</p>
            )}

            {data?.rows.map((order) => (
                <div className="order-row" key={order.id}>

                    <div className="order-information">

                        <p className="order-reference">
                            {order.orderNumber ?? `NTY-${order.id}`}
                        </p>

                        <div className="order-details">

                            <p>
                                {String(order.items.length).padStart(2, "0")}
                                {" "}
                                {order.items.length === 1 ? "ITEM" : "ITEMS"}
                            </p>

                            <p>
                                {order.totalAmount != null
                                    ? priceFormatter.format(
                                        Number(order.totalAmount)
                                    )
                                    : "—"}
                            </p>

                        </div>

                    </div>

                    <span className="order-state">
                        {getOrderStatus(order.status)}
                    </span>

                    <button
                        type="button"
                        className="button-order-view"
                    >
                        BEKIJK BESTELLING →
                    </button>

                </div>
            ))}
        </>
    );
}

export default AccountOrders;