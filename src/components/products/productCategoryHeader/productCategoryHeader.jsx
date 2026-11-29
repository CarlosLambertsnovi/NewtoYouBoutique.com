import "./productCategoryHeader.css"

function ProductCategoryHeader({ gender, category }) {
    return (
        <div className="product-category-header">
            {gender && <h2>{gender}</h2>}
            <h1>{category || "Producten"}</h1>

            <div className="product-category-header-row">
                <p>Geselecteerde items. Schrijf je in vóór ze beschikbaar zijn.</p>
            </div>
        </div>
    );
}

export default ProductCategoryHeader;