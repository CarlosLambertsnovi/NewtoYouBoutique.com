import "./shoppingBagPage.css";
import CheckOutProgressDivider from "../../components/checkOutProgressDivider/checkOutProgressDivider.jsx";
import { useCart } from "../../context/cartContext.jsx";
import { Link } from "react-router-dom";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function ShoppingBagPage() {
    const { cart, removeFromCart } = useCart();

    const itemLabel = cart.length === 1 ? "ITEM" : "ITEMS";

    const subtotal = cart.reduce(
        (total, item) => total + Number(item.price ?? 0),
        0
    );

    const saleSubtotal = cart.reduce(
        (total, item) => total + Number(item.salePrice ?? item.price ?? 0),
        0
    );

    const discountInEuro = (subtotal - saleSubtotal).toFixed(2);


    return (
        <div className="shopping-bag-page">
            <p className="account-subtitle">WINKELWAGEN</p>
            <p className="account-description">
                {cart.length} {itemLabel} IN JE WINKELWAGEN
            </p>

            <CheckOutProgressDivider />

            <div className="shopping-bag-row">
                <div className="shopping-overview-container">
                    {cart.length === 0 && <p>Je winkelwagen is leeg.</p>}

                    {cart.map((item, index) => (
                        <div className="shopping-overview-items" key={item.id}>
                            {item.imageUrl && (
                                <img src={item.imageUrl} alt={item.productName} />
                            )}

                            <p className="shopping-overview-items-index">
                                {index + 1}
                            </p>

                            <div className="shopping-overview-items-container">
                                <p className="shopping-overview-items-titel">
                                    {item.productName}
                                </p>

                                <div className="shopping-overview-items-properties-container">
                                    <p className="shopping-overview-items-properties">
                                        MAAT {item.size}
                                    </p>
                                    <p className="shopping-overview-items-properties">
                                        KLEUR {item.color}
                                    </p>
                                </div>

                                <p className="shopping-overview-items-delivery">
                                    VERWACHT RETOUR
                                </p>

                                <div className="shopping-overview-items-button-container">
                                    <button
                                        type="button"
                                        className="shopping-overview-items-delete"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        Verwijderen
                                    </button>
                                </div>
                            </div>

                            <div className="shopping-overview-items-price-container">
                                <p className="shopping-overview-items-price">
                                    {priceFormatter.format(
                                        item.salePrice ?? item.price ?? 0
                                    )}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-summary">
                    <p className="order-summary-title">JOUW TOTAAL</p>
                    <p className="order-summary-count-items">
                        {cart.length} {itemLabel}
                    </p>

                    <hr className="order-summary-divider" />

                    <div className="order-summary-row">
                        <p className="order-summary-subtitle">
                            Originele prijs
                        </p>
                        <p className="order-summary-variable-small-total">
                            {priceFormatter.format(subtotal)}
                        </p>
                    </div>


                    <div className="order-summary-row">
                        <p className="order-summary-subtitle">
                            Korting
                        </p>
                        <p className="order-summary-variable-small">
                            {priceFormatter.format(discountInEuro)}
                        </p>
                    </div>

                    <div className="order-summary-row">
                        <p className="order-summary-subtitle-total">
                            Totaal
                        </p>
                        <p className="order-summary-variable-small-total">
                            {priceFormatter.format(saleSubtotal)}
                        </p>
                    </div>

                    {cart.length > 0 && (
                        <Link
                            to="/afrekenen"
                            className="shopping-bag-checkout-button"
                        >
                            AFREKENEN →
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ShoppingBagPage;