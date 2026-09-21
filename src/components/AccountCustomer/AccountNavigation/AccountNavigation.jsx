import "./AccountNavigation.css"
import AccountAddresses from "../AccountAddresses/AccountAddresses.jsx";
import AccountGiftCards from "../AccountGiftCards/AccountGiftCards.jsx";
import AccountNewsletters from "../AccountNewsletters/AccountNewsletters.jsx";
import AccountOrders from "../AccountOrders/AccountOrders.jsx";
import AccountOverview from "../AccountOverview/AccountOverview.jsx";
import AccountPersonalDetails from "../AccountPersonalDetails/AccountPersonalDetails.jsx";
import AccountRegistrations from "../AccountRegistrations/AccountRegistrations.jsx";
import AccountReturns from "../AccountReturns/AccountReturns.jsx";
import React, {useEffect, useState} from "react";

function AccountNavigation (){
    const [selectedMenu, setSelectedMenu] = useState("AccountOverview");


    function renderAccountNavigationMenu() {
        switch (selectedMenu) {
            case "AccountOverview":
                return <AccountOverview />;

            case "AccountRegistrations":
                return <AccountRegistrations />;

            case "AccountOrders":
                return <AccountOrders />;

            case "AccountReturns":
                return <AccountReturns />;

            case "AccountPersonalDetails":
                return <AccountPersonalDetails />;

            case "AccountAddresses":
                return <AccountAddresses />;

            case "AccountGiftCards":
                return <AccountGiftCards />;

            case "AccountNewsletters":
                return <AccountNewsletters />;

            default:
                return null;
        }
    }


    return (

        <div className="account-container">
        <nav className="account-navigation">
            <p className="account-club-mark">NTY / CLUB</p>
            <p className="account-user-name">CARLOS LAMBERTS</p>

                <button onClick={() => setSelectedMenu("AccountOverview")}>
                    Overzicht
                </button>

                <button onClick={() => setSelectedMenu("AccountRegistrations")}>
                    Inschrijvingen
               </button>

                <button onClick={() => setSelectedMenu("AccountOrders")}>
                Bestellingen
                </button>

                <button onClick={() => setSelectedMenu("AccountReturns")}>
                    Retouren
                 </button>

                 <button onClick={() => setSelectedMenu("AccountPersonalDetails")}>
                     Persoonlijke gegevens
                 </button>

                 <button onClick={() => setSelectedMenu("AccountAddresses")}>
                     Adressen
                 </button>

                  <button onClick={() => setSelectedMenu("AccountGiftCards")}>
                      Cadeaubonnen
                 </button>

                   <button onClick={() => setSelectedMenu("AccountNewsletters")}>
                       Nieuwsbrieven
                  </button>




            <button className="button-log-out">Uitloggen  →</button>

        </nav>
            <div className="account-content">

                {renderAccountNavigationMenu()}
            </div>




        </div>

    )
}

export default AccountNavigation;