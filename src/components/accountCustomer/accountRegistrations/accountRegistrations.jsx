import "./accountRegistrations.css";
import { Trash } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";

import { UserContext } from "../../../context/userContext.jsx";
import { getProducts } from "../../../connections/noviProducts.js";
import {
    getSubscriptionItemById,
    updateSubscriptionItemById,
} from "../../../connections/noviSubscriptionItems.js";
import { getSubscriptionsByCustomerId } from "../../../services/customer/subscriptionsByCustomer.js";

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

function AccountRegistrations() {
    const { customer } = useOutletContext();
    const { token } = useContext(UserContext);
    const customerId = customer.id;

    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [reloadCount, setReloadCount] = useState(0);
    const [isCancelling, setIsCancelling] = useState(false);

    useEffect(() => {
        let ignore = false;

        setData(null);
        setError("");

        async function fetchRegistrationsFromCustomer() {
            try {
                const subscriptions = await getSubscriptionsByCustomerId(
                    customerId,
                    token
                );

                const activeSubscriptions = subscriptions.filter((subscription) =>
                    subscription.items.some((item) => item.approvalStatus === "waiting")
                );

                const activeItems = activeSubscriptions.flatMap((subscription) =>
                    subscription.items.filter((item) => item.approvalStatus === "waiting")
                );

                const products = activeItems.length > 0 ? await getProducts(token) : [];
                const productsById = new Map(
                    products.map((product) => [String(product.id), product])
                );

                if (ignore) return;

                setData({
                    activeCount: activeSubscriptions.length,
                    almostYoursCount: activeItems.filter(
                        (item) => Number(item.queuePosition) === 1
                    ).length,
                    rows: activeItems.map((item) => {
                        const product = productsById.get(String(item.productId));

                        return {
                            ...item,
                            product,
                            imageUrl: getFirstImageUrl(product?.imageUrls),
                        };
                    }),
                });
            } catch {
                if (!ignore) {
                    setError("Je inschrijvingen konden niet worden geladen.");
                }
            }
        }

        fetchRegistrationsFromCustomer();

        return () => {
            ignore = true;
        };
    }, [customerId, token, reloadCount]);

    async function handleDelete(id) {
        if (isCancelling) return;

        setIsCancelling(true);
        setError("");
        setSuccessMessage("");

        try {
            const item = await getSubscriptionItemById(id, token);

            if (item.approvalStatus !== "waiting") {
                setError("Deze inschrijfregel wacht niet meer op goedkeuring.");
                return;
            }

            await updateSubscriptionItemById(
                id,
                {
                    ...item,
                    id,
                    approvalStatus: "cancelled",
                },
                token
            );

            setSuccessMessage("Inschrijfregel geannuleerd.");
            setReloadCount((count) => count + 1);
        } catch {
            setError("Deze inschrijfregel kon niet worden geannuleerd.");
        } finally {
            setIsCancelling(false);
        }
    }

    return (
        <>
            <p className="account-subtitle">Mijn inschrijvingen.</p>
            <p className="account-description">
                VOLG JE POSITIE EN BEHEER JE VERWACHTE RETOUREN
            </p>

            <div className="account-customer-registrations-statistics-container">
                <div className="account-customer-registrations-statistics">
                    <p className="account-customer-registrations-statistics-count">
                        {data?.activeCount ?? "—"}
                    </p>
                    <p className="account-customer-registrations-statistics-description">
                        ACTIEVE INSCHRIJVINGEN
                    </p>
                </div>

                <div className="account-customer-registrations-statistics-secondary">
                    <p className="account-customer-registrations-statistics-count-secondary">
                        {data?.almostYoursCount ?? "—"}
                    </p>
                    <p className="account-customer-registrations-statistics-description-secondary">
                        BIJNA VAN JOU
                    </p>
                </div>

                <div className="account-customer-registrations-statistics-third">
                    <p className="account-customer-registrations-statistics-count-third">
                        —
                    </p>
                    <p className="account-customer-registrations-statistics-description-third">
                        VERLOPEN INSCHRIJVINGEN
                    </p>
                </div>
            </div>

            <div className="account-registrations">
                <div className="account-section-header">
                    <p className="account-section-title">ACTIEVE INSCHRIJVINGEN</p>
                </div>

                {error && <p role="alert">{error}</p>}
                {successMessage && <p role="status">{successMessage}</p>}
                {!error && !data && <p>Inschrijvingen laden…</p>}
                {data?.rows.length === 0 && <p>Je hebt geen actieve inschrijvingen.</p>}

                {data?.rows.map((item) => (
                    <div className="registration-row" key={item.id}>
                        <div className="registration-thumbnail">
                            {item.imageUrl && (
                                <img
                                    src={item.imageUrl}
                                    alt={item.product?.productName ?? ""}
                                />
                            )}
                        </div>

                        <div className="registration-product-info">
                            <p className="registration-product-name">
                                {item.product?.productName ?? `Product #${item.productId}`}
                            </p>

                            <div className="registration-product-details">
                                {item.product?.size && <p>Maat {item.product.size}</p>}
                                {item.product?.color && <p>{item.product.color}</p>}
                            </div>

                            <span className="registration-position">
                                {Number(item.queuePosition) > 0
                                    ? `POSITIE ${String(item.queuePosition).padStart(2, "0")} IN DE RIJ`
                                    : "POSITIE ONBEKEND"}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="registration-delete"
                            onClick={() => handleDelete(item.id)}
                            disabled={isCancelling}
                        >
                            <span className="registration-delete-button">Verwijder</span>
                            <Trash />
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}

export default AccountRegistrations;