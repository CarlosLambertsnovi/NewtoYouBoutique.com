import "./accountNavigation.css";
import { NavLink} from "react-router-dom";

function AccountNavigation({ customer }) {
    return (
        <div className="account-customer-container">

            <nav className="account-customer-navigation">
                <p className="account-customer-club-mark">NTY / CLUB</p>
                <p className="account-customer-user-name">
                    {customer?.contactFirstName} {customer?.contactLastName}
                </p>

                <NavLink to="/account" end>
                    Overzicht
                </NavLink>

                <NavLink to="/account/registrations">
                    Inschrijvingen
                </NavLink>

                <NavLink to="/account/orders">
                    Bestellingen
                </NavLink>

                <NavLink to="/account/messages">
                    Berichten
                </NavLink>

                <NavLink to="/account/returns">
                    Retouren
                </NavLink>

                <NavLink to="/account/personal-details">
                    Persoonlijke gegevens
                </NavLink>

                <NavLink to="/account/addresses">
                    Adressen
                </NavLink>

                <NavLink to="/account/gift-cards">
                    Cadeaubonnen
                </NavLink>

                <NavLink to="/account/newsletters">
                    Nieuwsbrieven
                </NavLink>

                <button className="account-customer-log-out">
                    Uitloggen →
                </button>
            </nav>



        </div>
    );
}

export default AccountNavigation;