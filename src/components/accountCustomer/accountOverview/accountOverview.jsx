import "./accountOverview.css";
import { useContext, useEffect, useState } from "react";
import { useOutletContext, useNavigate } from "react-router-dom";

import { UserContext } from "../../../context/userContext.jsx";
import { getProducts } from "../../../connections/noviProducts.js";
import { getSubscriptionsByCustomerId } from "../../../services/customer/subscriptionsByCustomer.js";
import { getOrdersByCustomerId } from "../../../services/customer/ordersByCustomer.js";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function getFirstImageUrl(imageUrls) {
    if (Array.isArray(imageUrls)) {
        return imageUrls[0];
    }

    if (typeof imageUrls !== "string") {
        return undefined;
    }

    const value = imageUrls.trim();

    if (!value.startsWith("[")) {
        return value;
    }

    try {
        const urls = JSON.parse(value);
        return urls[0];
    } catch {
        return undefined;
    }
}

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

function AccountOverview() {
    const { customer } = useOutletContext();
    const { token } = useContext(UserContext);
    const navigate = useNavigate();

    const customerId = customer?.id;

    const [greeting, setGreeting] = useState("Goedemorgen");
    const [data, setData] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        const currentHour = new Date().getHours();

        if (currentHour >= 17) {
            setGreeting("Goedenavond");
        } else if (currentHour >= 12) {
            setGreeting("Goedemiddag");
        } else {
            setGreeting("Goedemorgen");
        }
    }, []);

    useEffect(() => {
        let ignore = false;

        setData(null);
        setError("");

        if (customerId == null || !token) return;

        async function fetchAccountOverview() {
            try {
                const subscriptions = await getSubscriptionsByCustomerId(
                    customerId,
                    token
                );

                const orders = await getOrdersByCustomerId(
                    customerId,
                    token
                );

                const activeSubscriptions = subscriptions.filter(
                    (subscription) =>
                        subscription.items.some(
                            (item) => item.approvalStatus === "waiting"
                        )
                );

                const activeItems = activeSubscriptions.flatMap(
                    (subscription) =>
                        subscription.items.filter(
                            (item) => item.approvalStatus === "waiting"
                        )
                );

                const products = activeItems.length > 0
                    ? await getProducts(token)
                    : [];

                const productsById = new Map(
                    products.map((product) => [
                        String(product.id),
                        product
                    ])
                );

                const registrationRows = activeItems.map((item) => {
                    const product = productsById.get(
                        String(item.productId)
                    );

                    return {
                        ...item,
                        product,
                        imageUrl: getFirstImageUrl(product?.imageUrls),
                    };
                });

                const sortedOrders = [...orders].sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );

                if (ignore) return;

                setData({
                    activeCount: activeSubscriptions.length,
                    orderCount: orders.length,
                    registrations: registrationRows,
                    latestOrder: sortedOrders[0] ?? null,
                });

            } catch (error) {
                console.error(
                    "Accountoverzicht ophalen mislukt:",
                    error
                );

                if (!ignore) {
                    setError(
                        "Je accountoverzicht kon niet worden geladen."
                    );
                }
            }
        }

        fetchAccountOverview();

        return () => {
            ignore = true;
        };

    }, [customerId, token]);

    const latestOrder = data?.latestOrder;

    return (
        <>
            <p className="account-subtitle">
                {greeting}, {customer?.contactFirstName}{" "}
                {customer?.contactLastName}.
            </p>

            <p className="account-description">
                JOUW PERSOONLIJKE NEW TO YOU OVERZICHT
            </p>

            {error && <p role="alert">{error}</p>}

            {!error && !data && (
                <p>Accountoverzicht laden…</p>
            )}

            <div className="account-section">

                <div className="membership-card">

                    <p className="membership-title">
                        Club status
                    </p>

                    <div className="membership-card-container">

                        <p className="type-member">
                            {customer?.membershipType ?? "Member"}
                        </p>

                        <p className="member-benefit">
                            WELKOM BIJ DE NEW TO YOU CLUB.
                        </p>

                        <p className="member-number-badge">
                            # {customerId != null
                            ? String(customerId).padStart(4, "0")
                            : "—"}
                        </p>

                    </div>

                    <p className="member-since">
                        SINDS {customer?.createdAt
                        ? new Date(customer.createdAt).getFullYear()
                        : "—"}
                    </p>

                </div>

            </div>

            <div className="account-section">

                <div className="account-customer-statistics-container">

                    <div className="account-customer-statistics">

                        <p className="account-customer-statistics-count">
                            {data
                                ? String(data.activeCount).padStart(2, "0")
                                : "—"}
                        </p>

                        <p className="account-customer-statistics-description">
                            ACTIEVE<br />
                            INSCHRIJVINGEN
                        </p>

                    </div>

                    <div className="account-customer-statistics">

                        <p className="account-customer-statistics-count">
                            {data
                                ? String(data.orderCount).padStart(2, "0")
                                : "—"}
                        </p>

                        <p className="account-customer-statistics-description">
                            AANTAL<br />
                            BESTELLINGEN
                        </p>

                    </div>

                    <div className="account-customer-statistics">

                        <p className="account-customer-statistics-count">
                            —
                        </p>

                        <p className="account-customer-statistics-description">
                            TOTAAL<br />
                            BESPAARD
                        </p>

                    </div>

                    <div className="account-customer-statistics">

                        <p className="account-customer-statistics-count">
                            —
                        </p>

                        <p className="account-customer-statistics-description">
                            GESCHATTE CO₂<br />
                            BESPAARD
                        </p>

                    </div>

                </div>

            </div>

            <div className="account-section">

                <div className="account-section-header">

                    <p className="account-section-title">
                        ACTIEVE INSCHRIJVINGEN
                    </p>

                    <button
                        type="button"
                        className="account-section-view-all"
                        onClick={() => navigate("/account/registrations")}
                    >
                        BEKIJK ALLES →
                    </button>

                </div>

                {data?.registrations.length === 0 && (
                    <p>Je hebt geen actieve inschrijvingen.</p>
                )}

                {data?.registrations.slice(0, 3).map((item) => (

                    <div className="registration-row" key={item.id}>

                        <div className="registration-thumbnail">

                            {item.imageUrl && (
                                <img
                                    className="registration-img"
                                    src={item.imageUrl}
                                    alt={item.product?.productName ?? ""}
                                />
                            )}

                        </div>

                        <div className="registration-product-info">

                            <p className="registration-product-name">
                                {item.product?.productName
                                    ?? `Product #${item.productId}`}
                            </p>

                            <div className="registration-product-details">

                                {item.product?.size && (
                                    <p>Maat {item.product.size}</p>
                                )}

                                {item.product?.color && (
                                    <p>{item.product.color}</p>
                                )}

                            </div>

                            <span className="registration-position">

                                {Number(item.queuePosition) > 0
                                    ? `POSITIE ${String(
                                        item.queuePosition
                                    ).padStart(2, "0")} IN DE RIJ`
                                    : "POSITIE ONBEKEND"}

                            </span>

                        </div>

                        <div className="registration-priority">

                            <p>
                                {Number(item.queuePosition) === 1
                                    ? "BIJNA VAN JOU"
                                    : "IN AFWACHTING"}
                            </p>

                        </div>

                        <div className="registration-expiration">

                            <p className="registration-expiration-variable">
                                Verloopt over
                            </p>

                            <p className="registration-expiration-value">

                                {item.expiresAt
                                    ? `${Math.max(
                                        0,
                                        Math.ceil(
                                            (
                                                new Date(item.expiresAt).getTime()
                                                - Date.now()
                                            ) / 86400000
                                        )
                                    )} dagen`
                                    : "—"}

                            </p>

                        </div>

                    </div>

                ))}

            </div>

            <div className="account-section">

                <div className="account-section-header">

                    <p className="account-section-title">
                        LAATSTE BESTELLING
                    </p>

                    <button
                        type="button"
                        className="account-section-view-all"
                        onClick={() => navigate("/account/orders")}
                    >
                        BEKIJK ALLES →
                    </button>

                </div>

                {data && !latestOrder && (
                    <p>Je hebt nog geen bestellingen.</p>
                )}

                {latestOrder && (

                    <div className="order-row">

                        <div className="order-information">

                            <p className="order-reference">
                                {latestOrder.orderNumber
                                    ?? `NTY-${latestOrder.id}`}
                            </p>

                            <div className="order-details">

                                <p>
                                    {String(
                                        latestOrder.items.length
                                    ).padStart(2, "0")}{" "}
                                    {latestOrder.items.length === 1
                                        ? "ITEM"
                                        : "ITEMS"}
                                </p>

                                <p>
                                    {latestOrder.totalAmount != null
                                        ? priceFormatter.format(
                                            Number(latestOrder.totalAmount)
                                        )
                                        : "—"}
                                </p>

                            </div>

                        </div>

                        <span className="order-state">
                            {getOrderStatus(latestOrder.status)}
                        </span>

                        <button
                            type="button"
                            className="button-order-view"
                            onClick={() => navigate("/account/orders")}
                        >
                            BEKIJK BESTELLING →
                        </button>

                    </div>

                )}

            </div>
        </>
    );
}

export default AccountOverview;