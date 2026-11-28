import "./navigationMenu.css";
import { useState } from "react";

import NavigationMenuFemale from "./navigationMenuFemale.jsx";
import NavigationMenuMale from "./navigationMenuMale.jsx";
import NavigationMenuKids from "./navigationMenuKids.jsx";

function NavigationMenu({ onClose }) {
    const [selectedMenu, setSelectedMenu] = useState("dames");

    function handleCategoryClick(event) {
        const categoryLink = event.target.closest('a[href^="/products/"]');

        if (categoryLink) {
            onClose();
        }
    }

    function renderNavigationMenu() {
        switch (selectedMenu) {
            case "dames":
                return <NavigationMenuFemale />;
            case "heren":
                return <NavigationMenuMale />;
            case "kids":
                return <NavigationMenuKids />;
            default:
                return null;
        }
    }

    return (
        <div className="navigation-menu">
            <div className="navigation-menu-row">
                <div className="navigation-menu_gender">
                    <nav>
                        <button type="button" onClick={() => setSelectedMenu("dames")}>
                            Dames
                        </button>

                        <button type="button" onClick={() => setSelectedMenu("heren")}>
                            Heren
                        </button>

                        <button type="button" onClick={() => setSelectedMenu("kids")}>
                            Kids
                        </button>
                    </nav>

                    <hr className="navigation-menu-gender-divider" />

                    <div className="navigation-menu_gender-other">
                        <ul>
                            <li>Laatste kans</li>
                            <li>Merken</li>
                            <li>Ons concept</li>
                            <li>FAQ</li>
                        </ul>
                    </div>
                </div>

                <div className="navigation-menu-content" onClick={handleCategoryClick}>
                    {renderNavigationMenu()}
                </div>
            </div>
        </div>
    );
}

export default NavigationMenu;