import "./SiteHeader.css";
import logo from "../../assets/logo.png";
import { useState } from "react";
import {
    Menu,
    Search,
    UserRound,
    ShoppingBag
} from "lucide-react";

import NavigationMenu from "../NavigationMenu/NavigationMenu.jsx";


function SiteHeader() {
    const [navigationMenuOpen, setNavigationMenuOpen] = useState(false);

    function toggleNavigationMenu() {
        setNavigationMenuOpen((previousState) => !previousState);
    }

    return (
        <header className="site-header">

            <div className="site-header-row">
                <div className="site-header-left">
                    <button
                        type="button"
                        className="site-header-menu-button"
                        onClick={toggleNavigationMenu}
                        aria-label="Navigatiemenu openen"
                    >
                        <Menu />
                    </button>
                </div>

                <div className="brand-banner">
                    <h1>New To You Boutique</h1>
                    <img src={logo} alt="Logo" />
                </div>

                <div className="site-header-right">
                    <Search />
                    <UserRound />
                    <ShoppingBag />
                </div>
            </div>

            <div className="brand-slogan-banner">
                <h2> Tried once</h2>
                <span className="dot-purple"></span>
                <h2>Will be loved again forever</h2>
                <span className="dot-orange"></span>
            </div>

            {navigationMenuOpen && (
                <NavigationMenu
                    closeNavigationMenu={() => setNavigationMenuOpen(false)}
                />
            )}

<div className="usp-bar">
    <p>Exclusieve toegang</p>
    <p>Scherpe kortingen</p>
    <p>Slimmer verzonden</p>
</div>

        </header>
    )
}

export default SiteHeader