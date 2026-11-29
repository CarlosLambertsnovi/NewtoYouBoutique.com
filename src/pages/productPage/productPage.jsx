import "./productPage.css";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import ProductCategoryHeader from "../../components/products/productCategoryHeader/productCategoryHeader.jsx";
import ProductFilters from "../../components/products/productFilters/productFilters.jsx";
import ProductCard from "../../components/products/productCard/productCard.jsx";
import ProductDetailsPanel from "../../components/products/productDetailsPanel/productDetailsPanel.jsx";
import { getProducts } from "../../connections/noviProducts.js";
import { normalizeColor } from "../../untils/normalizeColor.js";

function toSlug(value) {
    return String(value ?? "")
        .toLowerCase()
        .replace(/&/g, " en ")
        .replace(/['’]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

function ProductPage() {
    const { gender, category } = useParams();
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [errorMessage, setErrorMessage] = useState("");
    const [selectedProductId, setSelectedProductId] = useState(null);
    const [brands, setBrands] = useState([]);
    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);



    useEffect(() => {
        let ignore = false;

        async function loadProducts() {
            try {
                const data = await getProducts();

                if (!ignore) {
                    setProducts(data);
                }
            } catch {
                if (!ignore) {
                    setErrorMessage("De producten konden niet worden geladen.");
                }
            } finally {
                if (!ignore) {
                    setIsLoading(false);
                }
            }
        }

        loadProducts();

        return () => {
            ignore = true;
        };
    }, []);

    const categoryProducts = products.filter((product) => {
        const matchesGender = !gender || toSlug(product.gender) === gender;
        const matchesCategory =
            !category || toSlug(product.productCategory) === category;

        return matchesGender && matchesCategory;
    });

    const brandOptions = [
        ...new Set(categoryProducts.map(product => product.brand).filter(Boolean)),
    ];

    const colorOptions = [
        ...new Set(
            categoryProducts.map((product) => normalizeColor(product.color)).filter(Boolean)
        ),
    ];

    const sizeOptions = [
        ...new Set(
            categoryProducts.map((product) => String(product.size ?? "").trim()).filter(Boolean)
        ),
    ];

    const visibleProducts = categoryProducts.filter((product) => {
        const matchesBrand =
            brands.length === 0 || brands.includes(product.brand);

        const matchesColor =
            selectedColors.length === 0 ||
            selectedColors.includes(normalizeColor(product.color));

        const matchesSize =
            selectedSizes.length === 0 ||
            selectedSizes.includes(String(product.size ?? "").trim());

        return matchesBrand && matchesColor && matchesSize;
    });

    const selectedProduct = visibleProducts.find(
        (product) => product.id === selectedProductId
    );

    function handleSelectProduct(product) {
        setSelectedProductId(product.id);
    }

    function handleCloseProductDetails() {
        setSelectedProductId(null);
    }

    return (
        <div className="product-page">
            <ProductCategoryHeader gender={gender} category={category} />

            <div className="product-page-row">
                <ProductFilters
                    brandOptions={brandOptions}
                    selectedBrands={brands}
                    setSelectedBrands={setBrands}
                    colorOptions={colorOptions}
                    selectedColors={selectedColors}
                    setSelectedColors={setSelectedColors}
                    sizeOptions={sizeOptions}
                    selectedSizes={selectedSizes}
                    setSelectedSizes={setSelectedSizes}
                />

                <div className="product-page-column">


                    {isLoading && <p role="status">Producten worden geladen…</p>}
                    {errorMessage && <p role="alert">{errorMessage}</p>}

                    {!isLoading && !errorMessage && (
                        visibleProducts.length > 0 ? (
                            <div className={`product-card-content${selectedProduct ? " is-details-open" : ""}`}>
                                <div className="product-grid">
                                    {visibleProducts.map((product) => (
                                        <ProductCard
                                            key={product.id}
                                            product={product}
                                            onSelect={handleSelectProduct}
                                        />
                                    ))}
                                </div>

                                {selectedProduct && (
                                    <div className="product-details-panel">
                                        <ProductDetailsPanel
                                            key={selectedProduct.id}
                                            product={selectedProduct}
                                            onClose={handleCloseProductDetails}
                                        />
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p>Er zijn geen producten gevonden.</p>
                        )
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductPage;