import "./NavigationMenu.css";
import NavigationMenuFemale from "./NavigationMenuFemale.jsx";
import NavigationMenuMale from "./NavigationMenuMale.jsx";
import NavigationMenuKids from "./NavigationMenuKids.jsx";
import { useState } from "react";
import { X } from "lucide-react";

function NavigationMenu() {
    const [selectedMenu, setSelectedMenu] = useState("dames");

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
                        <button onClick={() => setSelectedMenu("dames")}>
                            Dames
                        </button>

                        <button onClick={() => setSelectedMenu("heren")}>
                            Heren
                        </button>

                        <button onClick={() => setSelectedMenu("kids")}>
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

                <div className="navigation-menu-content">
                    {renderNavigationMenu()}
                </div>

            </div>

        </div>
    );
}

export default NavigationMenu;