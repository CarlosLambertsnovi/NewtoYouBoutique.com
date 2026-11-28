import "./partnerIntegrations.css";
import woocommerceLogo from "../../../assets/woocommerceLogo.svg";
import shopifyLogo from "../../../assets/shopifyLogo.svg";
import csvLogo from "../../../assets/csvLogo.svg";

function PartnerIntegrations() {

    return (
        <>


            <p className="account-description">
                KOPPEL JE WEBSHOP EN AUTOMATISEER PRODUCTEN EN BESTELLINGEN
            </p>

            <div className="integration-hero">
                <p className="integration-hero-eyebrow">ACTIEVE KOPPELING</p>

                <div className="integration-hero-row">

                    <div className="integration-hero-column">
                        <p className="integration-hero-integration">WOOCOMMERCE</p>
                        <p className="integration-hero-sidenote">newtoyou-demo.nl</p>
                    </div>

                    <div className="integration-hero-column">
                         <button className="integration-hero-button">NU SYNCHRONISEREN  ↻</button>
                         <p className="integration-hero-sidenote">KOPPELING BEHEREN  →</p>
                    </div>



                </div>

                <div className="integration-hero-status-row">
                    <p className="integration-hero-status">verbonden</p>
                    <p className="integration-hero-status-details">LAATSTE SYNC  ·  VANDAAG 18:42  ·  286 PRODUCTEN  ·  124 BESTELLINGEN</p>
                </div>

            </div>

            <div className="integration-container">
                <div className="integration-card">
                    <img
                        className="integration-logo"
                        src={woocommerceLogo}
                        alt="WooCommerce-logo"
                    />

                    <p className="integration-title">WOOCOMMERCE</p>
                    <p className="integration-description">
                        PRODUCTEN + BESTELLINGEN
                    </p>
                    <button className="integration-status"
                    >ACTIEF</button>
                </div>

                <div className="integration-card">
                    <img
                        className="integration-logo"
                        src={shopifyLogo}
                        alt="WooCommerce-logo"
                    />

                    <p className="integration-title">SHOPIFY</p>
                    <p className="integration-description">
                        BINNENKORT BESCHIKBAAR
                    </p>
                    <p className="integration-status">BINNENKORT</p>
                </div>

                <div className="integration-card">
                    <img
                        className="integration-logo"
                        src={csvLogo}
                        alt="WooCommerce-logo"
                    />

                    <p className="integration-title">CSV IMPORT</p>
                    <p className="integration-description">
                        HANDMATIG PRODUCTEN IMPORTEREN
                    </p>
                    <p className="integration-status">BINNENKORT</p>
                </div>

            </div>



            <div className="integration-instruction-container mt-40">
                <p className="integration-instruction-title">ZO WERKT EEN KOPPELING</p>

                <div className="integration-instruction-row">

                    <div className="integration-instruction-card">
                    <p className="integration-instruction-step">01</p>
                    <p className="integration-instruction-card-title">KIES INTEGRATIE</p>
                    <p className="integration-instruction-description">Selecteer het platform van jouw webshop.</p>
                    </div>

                    <div className="integration-instruction-card">
                        <p className="integration-instruction-step">02</p>
                        <p className="integration-instruction-card-title">MAAK VERBINDING</p>
                        <p className="integration-instruction-description">Voer de winkel-URL en API-sleutels in.</p>
                    </div>

                    <div className="integration-instruction-card">
                        <p className="integration-instruction-step">03</p>
                        <p className="integration-instruction-card-title">KOPPEL VELDEN</p>
                        <p className="integration-instruction-description">Bepaal welke velden met elkaar synchroniseren.</p>
                    </div>

                    <div className="integration-instruction-card">
                        <p className="integration-instruction-step">04</p>
                        <p className="integration-instruction-card-title">START IMPORT</p>
                        <p className="integration-instruction-description">Controleer de data en activeer de koppeling.</p>
                    </div>



                </div>

                <p className="integration-instruction-description">API-SLEUTELS WORDEN VERSLEUTELD OPGESLAGEN  ·  JE KUNT EEN KOPPELING ALTIJD INTREKKEN</p>


            </div>
        </>
    )
}
export default PartnerIntegrations;