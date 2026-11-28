import "./orderConfirmationPage.css";
import { Link, useLocation, Navigate } from "react-router-dom";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function OrderConfirmationPage() {
    const { state } = useLocation();

    if (!state?.subscriptionId) {
        return <Navigate to="/home" replace />;
    }

    const {
        subscriptionId,
        shippingAddress,
        subtotal,
        email,
        createdAt,
    } = state;

    const formattedDate = new Date(createdAt).toLocaleDateString("nl-NL", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    const formattedTime = new Date(createdAt).toLocaleTimeString("nl-NL", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (
        <div className="order-confirmation-page">

            <div className="order-confirmation-hero">

                <div className="order-confirmation-hero-column-left">

                    <p className="order-confirmation-hero-icon">
                        ✓
                    </p>

                    <p className="order-confirmation-hero-title">
                        INSCHRIJVING <br />
                        BEVESTIGD
                    </p>

                    <p className="order-confirmation-hero-description-left">
                        BEDANKT {shippingAddress.firstName}.
                        WE HEBBEN JE INSCHRIJVING ONTVANGEN.
                    </p>

                </div>

                <div className="order-confirmation-hero-column-right">

                    <p className="order-confirmation-hero-order-number-label">
                        INSCHRIJFNUMMER
                    </p>

                    <p className="order-confirmation-hero-order-number-value">
                        NTY–{subscriptionId}
                    </p>

                    <hr className="order-confirmation-hero-order-number-divider" />

                    <p className="order-confirmation-hero-total-price">
                        {priceFormatter.format(subtotal)}
                    </p>

                    <p className="order-confirmation-hero-description-right">
                        JOUW E-MAILADRES<br />
                        {email}
                    </p>

                </div>

            </div>

            <p>WAT GEBEURT ER NU?</p>

            <div className="order-confirmation-steps">

                <div className="order-confirmation-step-first">

                    <p className="order-confirmation-step-first-number">
                        01
                    </p>

                    <div className="order-confirmation-step-first-dot-row">

                        <p className="order-confirmation-step-first-title">
                            INSCHRIJVING ONTVANGEN
                        </p>

                        <div className="order-confirmation-step-first-dot"></div>

                    </div>

                    <p className="order-confirmation-step-first-description">
                        {formattedDate} · {formattedTime}
                    </p>

                </div>

                <div className="order-confirmation-step">

                    <p className="order-confirmation-step-number">
                        02
                    </p>

                    <div className="order-confirmation-step-dot-row">

                        <p className="order-confirmation-step-title">
                            WACHTEN OP BESCHIKBAARHEID
                        </p>

                        <div className="order-confirmation-step-dot"></div>

                    </div>

                    <p className="order-confirmation-step-description">
                        JE STAAT OP DE LIJST
                    </p>

                </div>

                <div className="order-confirmation-step">

                    <p className="order-confirmation-step-number">
                        03
                    </p>

                    <div className="order-confirmation-step-dot-row">

                        <p className="order-confirmation-step-title">
                            INSCHRIJVING GOEDGEKEURD
                        </p>

                        <div className="order-confirmation-step-dot"></div>

                    </div>

                    <p className="order-confirmation-step-description">
                        JE ITEM IS BESCHIKBAAR
                    </p>

                </div>

                <div className="order-confirmation-step">

                    <p className="order-confirmation-step-number">
                        04
                    </p>

                    <div className="order-confirmation-step-dot-row">

                        <p className="order-confirmation-step-title">
                            NIEUW VOOR JOU
                        </p>

                        <div className="order-confirmation-step-dot"></div>

                    </div>

                    <p className="order-confirmation-step-description">
                        JOUW ITEM KOMT NAAR JE TOE
                    </p>

                </div>

            </div>

            <div className="order-confirmation-overview">

                <div className="order-confirmation-overview-left">

                    <p className="order-confirmation-overview-title">
                        BEZORGADRES
                    </p>

                    <p className="order-confirmation-overview-adres">

                        {shippingAddress.firstName}{" "}
                        {shippingAddress.lastName} ·{" "}
                        {shippingAddress.street}{" "}
                        {shippingAddress.houseNumber}

                        <br />

                        {shippingAddress.postalCode}{" "}
                        {shippingAddress.city}

                    </p>

                </div>

                <div className="order-confirmation-overview-right">

                    <Link
                        to="/account"
                        className="order-confirmation-overview-button-black"
                    >
                        BEKIJK MIJN INSCHRIJVING
                    </Link>

                    <Link
                        to="/home"
                        className="order-confirmation-overview-button-white"
                    >
                        VERDER WINKELEN →
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default OrderConfirmationPage;