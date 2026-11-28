import "./siteHeader.css";
import logo from "../../assets/logo.png";
import { useState } from "react";
import {
    Menu,
    Search,
    UserRound,
    ShoppingBag
} from "lucide-react";

import { useContext } from "react";
import { UserContext } from "../../context/userContext.jsx";
import { useCart } from "../../context/cartContext.jsx";
import { Link } from "react-router-dom";

import NavigationMenu from "../navigationMenu/navigationMenu.jsx";

function SiteHeader() {
    const [navigationMenuOpen, setNavigationMenuOpen] = useState(false);
    const { cart } = useCart();
    const { user, token } = useContext(UserContext);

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

                    <Link to={user && token ? "/account" : "/login"}>
                        <UserRound />
                    </Link>

                    <Link
                        to="/winkelwagen"
                        className="shopping-bag-count"
                    >
                        <ShoppingBag />

                        {cart.length > 0 && (
                            <span className="shopping-bag-badge">
                                {cart.length}
                            </span>
                        )}
                    </Link>
                </div>
            </div>

            <div className="brand-slogan-banner">
                <h2>Tried once</h2>
                <span className="dot-purple"></span>
                <h2>Will be loved again forever</h2>
                <span className="dot-orange"></span>
            </div>

            {navigationMenuOpen && (
                <NavigationMenu
                    onClose={() => setNavigationMenuOpen(false)}
                />
            )}

            <div className="usp-bar">
                <p>Exclusieve toegang</p>
                <p>Scherpe kortingen</p>
                <p>Slimmer verzonden</p>
            </div>

        </header>
    );
}

export default SiteHeader;