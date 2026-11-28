import "./checkoutPage.css";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { Navigate, useLocation, useNavigate } from "react-router-dom";

import CheckOutProgressDivider from "../../components/checkOutProgressDivider/checkOutProgressDivider.jsx";
import { useCart } from "../../context/cartContext.jsx";
import { UserContext } from "../../context/userContext.jsx";

import { getCustomerByUserId } from "../../connections/noviCustomers.js";
import { createAddresses } from "../../connections/noviAddresses.js";
import { createSubscription } from "../../connections/noviSubscriptions.js";
import { createSubscriptionItem } from "../../connections/noviSubscriptionItems.js";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function CheckoutPage() {
    const { cart } = useCart();
    const { user, token } = useContext(UserContext);

    const location = useLocation();
    const navigate = useNavigate();

    const [errorMessage, setErrorMessage] = useState("");
    const [isIncomplete, setIsIncomplete] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm({
        defaultValues: {
            purchaseObligationAccepted: false,
        },
    });

    const isLoggedInCustomer =
        token &&
        user?.id != null &&
        user?.roles?.includes("customer");

    if (!isLoggedInCustomer) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    const requiredAddressField = {
        setValueAs: (value) => value.trim(),
        required: "Vul dit veld in.",
    };

    const subtotal = cart.reduce(
        (total, item) =>
            total + Number(item.price ?? 0) * Number(item.quantity ?? 1),
        0
    );

    const saleSubtotal = cart.reduce(
        (total, item) =>
            total + Number(item.salePrice ?? item.price ?? 0) *
            Number(item.quantity ?? 1),
        0
    );

    const discountInEuro = subtotal - saleSubtotal;

    async function onSubmit({ shippingAddress, purchaseObligationAccepted }) {
        if (isIncomplete || cart.length === 0) return;

        setErrorMessage("");

        const items = cart.map((item) => ({
            productId: Number(item.id),
            partnerId: String(item.partnerId ?? "").trim(),
            quantity: Number(item.quantity ?? 1),
            unitPrice: Number(item.salePrice ?? item.price ?? NaN),
        }));

        const hasInvalidItem = items.some(
            (item) =>
                !Number.isSafeInteger(item.productId) ||
                item.productId <= 0 ||
                !item.partnerId ||
                !Number.isSafeInteger(item.quantity) ||
                item.quantity < 1 ||
                !Number.isFinite(item.unitPrice) ||
                item.unitPrice < 0
        );

        if (hasInvalidItem) {
            setErrorMessage(
                "Een product mist geldige gegevens in de winkelwagen."
            );
            return;
        }

        let startedSaving = false;

        try {
            const customer = await getCustomerByUserId(user.id, token);

            if (customer?.id == null) {
                throw new Error("Geen klant-ID ontvangen.");
            }

            const customerId = String(customer.id);
            const createdAt = new Date().toISOString();

            startedSaving = true;

            // Verzendadres aanmaken
            const address = await createAddresses(token, {
                ...shippingAddress,
                customerId,
                addressType: "shipping",
                addressLabel: "Verzendadres inschrijving",
                isDefault: false,
                country: "Nederland",
                createdAt,
            });

            if (address?.id == null) {
                throw new Error("Geen adres-ID ontvangen.");
            }

            // Inschrijving aanmaken
            const subscription = await createSubscription(
                {
                    customerId,
                    shippingAddressId: address.id,
                    purchaseObligationAccepted,
                    subscriptionStatus: "pending",
                    createdAt,
                },
                token
            );

            if (subscription?.id == null) {
                throw new Error("Geen inschrijf-ID ontvangen.");
            }

            // Producten toevoegen aan de inschrijving
            for (const item of items) {
                await createSubscriptionItem(
                    {
                        ...item,
                        subscriptionId: subscription.id,
                        approvalStatus: "waiting",
                        queuePosition: 0,
                        createdAt,
                    },
                    token
                );
            }

            // Doorverwijzen naar de bevestigingspagina
            navigate("/besteloverzicht", {
                replace: true,
                state: {
                    subscriptionId: subscription.id,
                    shippingAddress,
                    subtotal: saleSubtotal,
                    email: user.email,
                    createdAt,
                },
            });

        } catch (error) {
            console.error("Inschrijving opslaan mislukt:", error);

            setIsIncomplete(startedSaving);

            setErrorMessage(
                startedSaving
                    ? "De inschrijving is mogelijk deels opgeslagen. Controleer je inschrijvingen voordat je opnieuw indient."
                    : "Je inschrijving kon niet worden verwerkt. Probeer het opnieuw."
            );
        }
    }

    return (
        <div className="check-out-page">
            <p className="account-subtitle">INSCHRIJVEN</p>

            <p className="account-description">
                CONTROLEER JE ITEMS EN VUL JE VERZENDADRES IN
            </p>

            <CheckOutProgressDivider />

            <div className="check-out-page-content">
                <form
                    id="checkout-form"
                    className="check-out-page-form"
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                >
                    <p className="form-title--small">VERZENDADRES</p>

                    <div className="form-row">
                        <div className="form-field">
                            <label className="form-label" htmlFor="firstName">
                                VOORNAAM
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="firstName"
                                placeholder="Voornaam"
                                {...register(
                                    "shippingAddress.firstName",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.firstName && (
                                <p>{errors.shippingAddress.firstName.message}</p>
                            )}
                        </div>

                        <div className="form-field">
                            <label className="form-label" htmlFor="lastName">
                                ACHTERNAAM
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="lastName"
                                placeholder="Achternaam"
                                {...register(
                                    "shippingAddress.lastName",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.lastName && (
                                <p>{errors.shippingAddress.lastName.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-field">
                            <label className="form-label" htmlFor="street">
                                STRAATNAAM
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="street"
                                placeholder="Voorbeeldstraat"
                                {...register(
                                    "shippingAddress.street",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.street && (
                                <p>{errors.shippingAddress.street.message}</p>
                            )}
                        </div>

                        <div className="form-field">
                            <label className="form-label" htmlFor="houseNumber">
                                HUISNUMMER
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="houseNumber"
                                placeholder="18 A"
                                {...register(
                                    "shippingAddress.houseNumber",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.houseNumber && (
                                <p>{errors.shippingAddress.houseNumber.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-field">
                            <label className="form-label" htmlFor="postalCode">
                                POSTCODE
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="postalCode"
                                placeholder="1234 AB"
                                {...register(
                                    "shippingAddress.postalCode",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.postalCode && (
                                <p>{errors.shippingAddress.postalCode.message}</p>
                            )}
                        </div>

                        <div className="form-field">
                            <label className="form-label" htmlFor="city">
                                PLAATS
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                id="city"
                                placeholder="Amsterdam"
                                {...register(
                                    "shippingAddress.city",
                                    requiredAddressField
                                )}
                            />

                            {errors.shippingAddress?.city && (
                                <p>{errors.shippingAddress.city.message}</p>
                            )}
                        </div>
                    </div>

                    <label className="form-input-aankoop-verplichting">
                        <input

                            type="checkbox"
                            {...register("purchaseObligationAccepted", {
                                required: "Ga akkoord met de aankoopverplichting.",
                            })}
                        />

                        Ik ga akkoord met de aankoopverplichting voor deze items.
                    </label>

                    {errors.purchaseObligationAccepted && (
                        <p>{errors.purchaseObligationAccepted.message}</p>
                    )}
                </form>

                <div className="check-out-page-order-overview">
                    <p className="check-out-summary-title">
                        INSCHRIJFOVERZICHT
                    </p>

                    <p className="check-out-summary-count-items">
                        {cart.length} {cart.length === 1 ? "ITEM" : "ITEMS"}
                    </p>

                    {cart.map((item) => (
                        <div className="check-out-summary-row" key={item.id}>
                            <div className="check-out-summary-column">
                                <p className="check-out-summary-subtitle">
                                    {item.productName}
                                </p>

                                <p className="check-out-summary-size">
                                    MAAT {item.size} · AANTAL {item.quantity ?? 1}
                                </p>
                            </div>

                            <p className="check-out-summary-price">
                                {priceFormatter.format(
                                    Number(item.salePrice ?? item.price ?? 0) *
                                    Number(item.quantity ?? 1)
                                )}
                            </p>
                        </div>
                    ))}

                    <div className="check-out-total-row">
                        <p className="check-out-total-subtitle">
                            Originele prijs
                        </p>

                        <p className="check-out-summary-variable-small">
                            {priceFormatter.format(subtotal)}
                        </p>
                    </div>

                    <div className="check-out-total-row">
                        <p className="check-out-total-subtitle">
                            Korting
                        </p>

                        <p className="check-out-summary-variable-small">
                            {priceFormatter.format(discountInEuro)}
                        </p>
                    </div>

                    <div className="check-out-total-row">
                        <p className="check-out-total-subtitle">
                            VERZENDING
                        </p>

                        <p className="check-out-summary-variable-small">
                            GRATIS
                        </p>
                    </div>

                    <hr className="check-out-summary-divider" />

                    <div className="check-out-total-row">
                        <p className="check-out-summary-subtitle-total">
                            Totaal
                        </p>

                        <p className="check-out-summary-variable-big-total">
                            {priceFormatter.format(saleSubtotal)}
                        </p>
                    </div>

                    <button
                        type="submit"
                        form="checkout-form"
                        className="check-out-page-order-overview-button"
                        disabled={
                            cart.length === 0 ||
                            isSubmitting ||
                            isIncomplete
                        }
                    >
                        {isSubmitting
                            ? "INSCHRIJVING OPSLAAN..."
                            : "INSCHRIJVING BEVESTIGEN →"}
                    </button>

                    {errorMessage && <p>{errorMessage}</p>}
                </div>
            </div>
        </div>
    );
}

export default CheckoutPage;