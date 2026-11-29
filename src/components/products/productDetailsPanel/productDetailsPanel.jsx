import "./productDetailsPanel.css";
import { useState } from "react";
import { useCart } from "../../../context/cartContext.jsx";

const priceFormatter = new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
});

function getImageUrls(value) {
    let urls = value;

    if (typeof urls === "string") {
        const text = urls.trim();

        try {
            urls = text.startsWith("[") ? JSON.parse(text) : [text];
        } catch {
            return [];
        }
    }

    if (!Array.isArray(urls)) {
        return [];
    }

    return urls
        .filter((url) => typeof url === "string" && url.trim())
        .map((url) => url.trim());
}

function ProductDetailsPanel({ product, onClose }) {
    const [showMaterial, setShowMaterial] = useState(false);
    const [showCustomerProcessing, setShowCustomerProcessing] = useState(false);
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);

    const imageUrls = getImageUrls(product.imageUrls);

    const activeImageIndex = Math.min(
        selectedImageIndex,
        Math.max(0, imageUrls.length - 1)
    );

    const mainImageUrl = imageUrls[activeImageIndex];

    const price = product.price == null
        ? "—"
        : priceFormatter.format(product.price);

    const salePrice = product.salePrice == null
        ? "—"
        : priceFormatter.format(product.salePrice);

    const { cart, addToCart } = useCart();

    const alreadyInCart = cart.some((item) => item.id === product.id);

    function handleAddToCart() {
        addToCart({
            ...product,
            imageUrl: imageUrls[0],
        });
    }

    console.log(cart);

    return (
        <div className="product-details-panel-content">
            <button
                type="button"
                className="product-details-panel-close-button"
                onClick={onClose}
            >
                ×
            </button>

            <div className="product-details-panel-scroll">
                {mainImageUrl && (
                    <div className="product-details-panel-gallery">
                        <img
                            className="product-details-panel-gallery-image-1"
                            src={mainImageUrl}
                            alt={`${product.productName}, foto ${activeImageIndex + 1}`}
                        />

                        {imageUrls.length > 1 && (
                            <div className="product-details-panel-gallery-column">
                                {imageUrls.map((url, index) => (
                                    <button
                                        key={`${index}-${url}`}
                                        type="button"
                                        className="product-details-panel-gallery-thumbnail"
                                        onClick={() => setSelectedImageIndex(index)}
                                    >
                                        <img src={url} alt="" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                <p className="product-details-panel-header">
                    {product.productName}
                </p>

                <div className="product-details-panel-body">
                    <p className="product-details-panel-description">
                        {product.productDescription || "Geen productbeschrijving beschikbaar."}
                    </p>

                    <ul className="product-details-panel-bulletpoints">
                        <li className="product-details-panel-bullet">
                            Merk: {product.brand || "—"}
                        </li>

                        <li className="product-details-panel-bullet">
                            Maat: {product.size || "—"}
                        </li>

                        <li className="product-details-panel-bullet">
                            Kleur: {product.color || "—"}
                        </li>

                    </ul>
                </div>

                <hr className="product-details-panel-divider" />

                <button
                    type="button"
                    className="toggle-description-button"
                    onClick={() => setShowMaterial((previous) => !previous)}
                >
                    MATERIAAL &amp; WASVOORSCHRIFTEN
                </button>

                {showMaterial && (
                    <div className="material-and-care-instructions-content">
                        <p>Materiaal: {product.material || "Onbekend"}</p>
                    </div>
                )}

                <hr className="product-details-panel-divider" />

                <button
                    type="button"
                    className="toggle-description-button"
                    onClick={() => setShowCustomerProcessing((previous) => !previous)}
                >
                    Hoe werkt het proces?
                </button>

                {showCustomerProcessing && (
                    <div className="material-and-care-instructions-content">
                        <p>
                            Schrijf je in voor jouw favoriete item. Zodra de oorspronkelijke
                            koper het bij de webshop retour meldt, wordt het rechtstreeks
                            naar jou verzonden. Zo slaat jouw item de omweg via het
                            magazijn over en is het sneller bij jou.
                        </p>
                    </div>
                )}

                <hr className="product-details-panel-divider" />
            </div>

            <div className="product-details-panel-add-to-card-container">
                <div className="product-details-panel-add-to-card-container-column">
                    <p className="product-details-panel-add-to-card-title">
                        {product.productName}
                    </p>

                    <div className="product-details-panel-add-to-card-container-row">
                        <p className="product-details-panel-add-to-card-price">
                            {salePrice}
                        </p>
                    </div>
                </div>

                <div className="product-details-panel-add-to-card-button-container">
                    {product.size && (
                        <p className="product-details-panel-add-to-card-button-size">
                            MAAT {product.size}
                        </p>
                    )}

                    <button
                        type="button"
                        className="product-details-panel-add-to-card-button"
                        onClick={handleAddToCart}
                        disabled={alreadyInCart}
                    >
                        {alreadyInCart ? "IN JE WINKELWAGEN" : "SCHRIJF JE IN →"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetailsPanel;