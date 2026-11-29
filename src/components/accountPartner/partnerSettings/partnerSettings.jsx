
import "./partnerSettings.css";

function PartnerSettings() {
    return (
        <div className="partner-settings">



            <div className="partner-settings-header">

                <div className="partner-settings-header-column">
                    <p className="account-subtitle">
                        INSTELLINGEN
                    </p>

                    <p className="account-description">
                        BEHEER BEDRIJFSGEGEVENS, CONTACTPERSONEN EN VOORKEUREN
                    </p>
                </div>

                <button
                    className="partner-settings-save-button"
                    type="button"
                >
                    WIJZIGINGEN OPSLAAN
                </button>

            </div>



            <div className="partner-settings-navigation">

                <button
                    className="partner-settings-navigation-button partner-settings-navigation-active"
                    type="button"
                >
                    BEDRIJF
                </button>

                <button
                    className="partner-settings-navigation-button"
                    type="button"
                >
                    CONTACT
                </button>

                <button
                    className="partner-settings-navigation-button"
                    type="button"
                >
                    ADRES
                </button>

                <button
                    className="partner-settings-navigation-button"
                    type="button"
                >
                    MELDINGEN
                </button>

                <button
                    className="partner-settings-navigation-button"
                    type="button"
                >
                    BEVEILIGING
                </button>

            </div>




            <div className="partner-settings-details-container">



                <div className="partner-settings-company">

                    <div className="partner-settings-section-header">
                        <p className="partner-settings-section-title">
                            BEDRIJFSGEGEVENS
                        </p>

                        <p className="partner-settings-section-description">
                            DEZE GEGEVENS WORDEN GEBRUIKT OP FACTUREN EN PARTNERDOCUMENTEN.
                        </p>
                    </div>

                    <div className="partner-settings-company-fields">

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-name">
                                BEDRIJFSNAAM
                            </label>
                            <input
                                id="company-name"
                                name="companyName"
                                type="text"
                                defaultValue="NEW TO YOU PARTNER B.V."
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-kvk">
                                KVK-NUMMER
                            </label>
                            <input
                                id="company-kvk"
                                name="kvkNumber"
                                type="text"
                                defaultValue="12345678"
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-website">
                                WEBSITE
                            </label>
                            <input
                                id="company-website"
                                name="website"
                                type="url"
                                defaultValue="https://www.example-shop.nl"
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-vat">
                                BTW-NUMMER
                            </label>
                            <input
                                id="company-vat"
                                name="vatNumber"
                                type="text"
                                defaultValue="NL001234567B01"
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-partner-id">
                                PARTNER-ID
                            </label>
                            <input
                                id="company-partner-id"
                                name="partnerId"
                                type="text"
                                defaultValue="NTY-PARTNER-0042"
                                readOnly
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="company-status">
                                ACCOUNTSTATUS
                            </label>
                            <input
                                id="company-status"
                                name="accountStatus"
                                type="text"
                                defaultValue="ACTIEF · GEVERIFIEERD"
                                readOnly
                            />
                        </div>

                    </div>

                    <p className="partner-settings-company-verified">
                        ✓ BEDRIJFSGEGEVENS GEVERIFIEERD OP 14 AUG 2026
                    </p>

                </div>



                <div className="partner-settings-contact">

                    <p className="partner-settings-section-title">
                        PRIMAIR CONTACT
                    </p>

                    <div className="partner-settings-contact-fields">

                        <div className="partner-settings-form-field">
                            <label htmlFor="contact-firstname">
                                VOORNAAM
                            </label>
                            <input
                                id="contact-firstname"
                                name="firstName"
                                type="text"
                                defaultValue="CARLOS"
                            />
                        </div>

                        <div className="partner-settings-form-field">
                            <label htmlFor="contact-lastname">
                                ACHTERNAAM
                            </label>
                            <input
                                id="contact-lastname"
                                name="lastName"
                                type="text"
                                defaultValue="LAMBERTS"
                            />
                        </div>

                        <div className="partner-settings-form-field partner-settings-contact-full-width">
                            <label htmlFor="contact-email">
                                E-MAIL
                            </label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                defaultValue="carlos@example.nl"
                            />
                        </div>

                        <div className="partner-settings-form-field partner-settings-contact-full-width">
                            <label htmlFor="contact-phone">
                                TELEFOON
                            </label>
                            <input
                                id="contact-phone"
                                name="phone"
                                type="tel"
                                defaultValue="+31 6 12 34 56 78"
                            />
                        </div>

                    </div>

                    <p className="partner-settings-contact-description">
                        DIT CONTACT ONTVANGT BELANGRIJKE MELDINGEN
                        OVER BESTELLINGEN EN DE INTEGRATIE.
                    </p>

                </div>

            </div>




            <div className="partner-settings-preferences">

                <p className="partner-settings-section-title">
                    PARTNERVOORKEUREN
                </p>

                <div className="partner-settings-preferences-list">

                    <div className="partner-settings-preference-row">

                        <p className="partner-settings-preference-name">
                            NIEUWE BESTELLINGEN
                        </p>

                        <p className="partner-settings-preference-description">
                            Ontvang direct een melding bij iedere nieuwe bestelling.
                        </p>

                        <label className="partner-settings-preference-switch">
                            <input
                                type="checkbox"
                                defaultChecked
                                aria-label="Meldingen voor nieuwe bestellingen"
                            />
                            <span className="partner-settings-preference-slider"></span>
                        </label>

                    </div>

                    <div className="partner-settings-preference-row">

                        <p className="partner-settings-preference-name">
                            KLANTBERICHTEN
                        </p>

                        <p className="partner-settings-preference-description">
                            Ontvang een melding wanneer een klant een bericht stuurt.
                        </p>

                        <label className="partner-settings-preference-switch">
                            <input
                                type="checkbox"
                                defaultChecked
                                aria-label="Meldingen voor klantberichten"
                            />
                            <span className="partner-settings-preference-slider"></span>
                        </label>

                    </div>

                    <div className="partner-settings-preference-row">

                        <p className="partner-settings-preference-name">
                            VOORRAADWAARSCHUWINGEN
                        </p>

                        <p className="partner-settings-preference-description">
                            Sein mij in wanneer de voorraad onder de ingestelde grens komt.
                        </p>

                        <label className="partner-settings-preference-switch">
                            <input
                                type="checkbox"
                                defaultChecked
                                aria-label="Voorraadwaarschuwingen"
                            />
                            <span className="partner-settings-preference-slider"></span>
                        </label>

                    </div>

                    <div className="partner-settings-preference-row">

                        <p className="partner-settings-preference-name">
                            WEKELIJKSE RAPPORTAGE
                        </p>

                        <p className="partner-settings-preference-description">
                            Ontvang iedere maandag een overzicht van omzet en prestaties.
                        </p>

                        <label className="partner-settings-preference-switch">
                            <input
                                type="checkbox"
                                aria-label="Wekelijkse rapportage"
                            />
                            <span className="partner-settings-preference-slider"></span>
                        </label>

                    </div>

                </div>

                <p className="partner-settings-preferences-note">
                    WIJZIGINGEN WORDEN PAS ACTIEF NADAT JE ZE HEBT OPGESLAGEN.
                </p>

            </div>

        </div>
    );
}

export default PartnerSettings;
