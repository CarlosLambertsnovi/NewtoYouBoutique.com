import "./partnerNavigation.css";
import { NavLink } from "react-router-dom";

function PartnerNavigation() {
    return (
        <nav className="partner-navigation">

            <p className="partner-navigation-mark">
                NTY / PARTNER
            </p>

            <p className="partner-navigation-name">
                PARTNER PORTAL
            </p>

            <NavLink to="/partner/dashboard">
                Dashboard
            </NavLink>

            <NavLink to="/partner/messages">
                Berichten
            </NavLink>

            <NavLink to="/partner/orders">
                Bestellingen
            </NavLink>

            <NavLink to="/partner/catalog">
                Catalogus
            </NavLink>

            <NavLink to="/partner/integrations">
                Integraties
            </NavLink>

            <NavLink to="/partner/settings">
                Instellingen
            </NavLink>

            <button className="partner-navigation-logout">
                Uitloggen →
            </button>

        </nav>
    );
}

export default PartnerNavigation;