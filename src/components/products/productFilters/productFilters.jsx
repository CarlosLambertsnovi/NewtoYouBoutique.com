import "./productFilters.css";
import { useState } from "react";

function FilterGroup({ title, options, selected, onChange }) {
    const [isOpen, setIsOpen] = useState(false);

    function toggleOption(option) {
        onChange(previous =>
            previous.includes(option)
                ? previous.filter(value => value !== option)
                : [...previous, option]
        );
    }

    return (
        <div>
            <button
                type="button"
                className="product-filters-button"
                onClick={() => setIsOpen(previous => !previous)}
            >
                {title} {isOpen ? "−" : "+"}
            </button>

            {isOpen && (
                <ul className="product-filters-options">
                    {options.map(option => (
                        <li key={option}>
                            <label className="product-filters-option">
                                <input
                                    type="checkbox"
                                    checked={selected.includes(option)}
                                    onChange={() => toggleOption(option)}
                                />
                                {option}
                            </label>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

function ProductFilters({
                            brandOptions,
                            colorOptions,
                            sizeOptions,
                            selectedBrands,
                            selectedColors,
                            selectedSizes,
                            setSelectedBrands,
                            setSelectedColors,
                            setSelectedSizes,
                        }) {
    return (
        <div className="product-filters">
            <FilterGroup
                title="MERKEN"
                options={brandOptions}
                selected={selectedBrands}
                onChange={setSelectedBrands}
            />

            <FilterGroup
                title="KLEUREN"
                options={colorOptions}
                selected={selectedColors}
                onChange={setSelectedColors}
            />

            <FilterGroup
                title="MATEN"
                options={sizeOptions}
                selected={selectedSizes}
                onChange={setSelectedSizes}
            />
        </div>
    );
}

export default ProductFilters;