import "./AccountNewsletters.css";
import React, { useState } from "react";

function AccountNewsletters() {
    const [selectedOption, setSelectedOption] = useState(null);

    return (
        <>
            <p className="account-subtitle">
                NIEUWSBRIEVEN
            </p>

            <p className="account-description">
                BEPAAL WELKE UPDATES JE VAN DE CLUB ONTVANGT
            </p>


            {/* NEWSLETTER HERO */}

            <div className="newsletter-hero mb-40">

                <p className="newsletter-hero-title">
                    BLIJF VOORAAN.
                </p>

                <div className="newsletter-hero-row">

                    <p className="newsletter-hero-description">
                        NIEUWE RETOURDROPS, CLUB-UPDATES EN SELECTIES DIE BIJ JOU PASSEN.
                    </p>

                    <p className="newsletter-hero-e-mail">
                        CARLOS@EXAMPLE.NL
                    </p>

                </div>

            </div>




            <div className="account-section">

                <div className="account-section-header">

                    <p className="account-section-title">
                        NIEUWSBRIEFVOORKEUREN
                    </p>

                </div>


                <div className="newsletter-preferences-container">



                    <div className="newsletter-preferences-row">

                        <div className="newsletter-preferences-column">

                            <p className="newsletter-preferences-row-title">
                                EARLY ACCESS ALERTS
                            </p>

                            <p className="newsletter-preferences-row-description">
                                24 UUR EERDER TOEGANG TOT NIEUWE RETOURDROPS.
                            </p>

                        </div>


                        <div className="button-switch-container">

                            <button
                                className={`button-switch ${selectedOption === "ja" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${selectedOption === "nee" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("nee")}
                            >
                                Nee
                            </button>

                        </div>

                    </div>




                    <div className="newsletter-preferences-row">

                        <div className="newsletter-preferences-column">

                            <p className="newsletter-preferences-row-title">
                                PERSOONLIJKE SELECTIES
                            </p>

                            <p className="newsletter-preferences-row-description">
                                ITEMS OP BASIS VAN JOUW INSCHRIJVINGEN EN MERKEN.
                            </p>

                        </div>


                        <div className="button-switch-container">

                            <button
                                className={`button-switch ${selectedOption === "ja" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${selectedOption === "nee" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("nee")}
                            >
                                Nee
                            </button>

                        </div>

                    </div>




                    <div className="newsletter-preferences-row">

                        <div className="newsletter-preferences-column">

                            <p className="newsletter-preferences-row-title">
                                CLUB JOURNAL
                            </p>

                            <p className="newsletter-preferences-row-description">
                                VERHALEN OVER SLIMMERE FASHION EN NIEUWE PARTNERS.
                            </p>

                        </div>


                        <div className="button-switch-container">

                            <button
                                className={`button-switch ${selectedOption === "ja" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${selectedOption === "nee" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("nee")}
                            >
                                Nee
                            </button>

                        </div>

                    </div>




                    <div className="newsletter-preferences-row">

                        <div className="newsletter-preferences-column">

                            <p className="newsletter-preferences-row-title">
                                BESTELLING-UPDATES
                            </p>

                            <p className="newsletter-preferences-row-description">
                                STATUSBERICHTEN OVER JE BESTELLINGEN EN RETOUREN.
                            </p>

                        </div>


                        <div className="button-switch-container">

                            <button
                                className={`button-switch ${selectedOption === "ja" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${selectedOption === "nee" ? "selected" : ""}`}
                                onClick={() => setSelectedOption("nee")}
                            >
                                Nee
                            </button>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default AccountNewsletters;