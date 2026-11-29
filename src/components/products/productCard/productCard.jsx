import "./productCard.css";
import { normalizeColor } from "../../../untils/normalizeColor.js";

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

function ProductCard({ product, onSelect }) {
    const imageUrl = getFirstImageUrl(product.imageUrls);

    const price = product.price == null
        ? "—"
        : priceFormatter.format(product.price);

    const salePrice = product.salePrice == null
        ? "—"
        : priceFormatter.format(product.salePrice);

    const discountPercentage = Math.round(
        ((product.price - product.salePrice) / product.price) * 100
    );

    const color = normalizeColor(product.color);

    return (
        <button
            type="button"
            className="product-card"
            onClick={() => onSelect(product)}
        >
            <div className="product-card-image-container">
                <img
                    src={imageUrl}
                    className="product-card-image"
                    alt=""
                />

                <span className="product-card-discount">
                    -{discountPercentage}%
                </span>
            </div>

            <span className="product-card-title">
                {product.productName}
            </span>

            <span className="product-card-divider" />

            <span className="product-card-properties">
                <span className="product-card-properties-column">
                    <span className="product-card-properties-description">
                        SIZE
                    </span>

                    <span className="product-card-properties-value">
                        {product.size || "—"}
                    </span>
                </span>

                <span className="product-card-properties-column">
                    <span className="product-card-properties-description">
                        KLEUR
                    </span>

                    <span className="product-card-properties-value-color">
                        {color && (
                            <span
                                className={`product-card-color-bullet product-card-color-bullet--${color}`}
                            />
                        )}
                        {color || "—"}
                    </span>
                </span>
            </span>

            <span className="product-card-price">
                {salePrice}
            </span>

            <span className="product-card-most-seen-price">
                Meest getoonde prijs {price}
            </span>

            <span className="product-card-deadline">
               03:05:23
            </span>
        </button>
    );
}

export default ProductCard;