import "./accountNewsletters.css";
import React, { useState } from "react";
import { useOutletContext } from "react-router-dom";

function AccountNewsletters() {
    const { customer } = useOutletContext();
    const [earlyAccess, setEarlyAccess] = useState(null);
    const [personalSelections, setPersonalSelections] = useState(null);
    const [clubJournal, setClubJournal] = useState(null);
    const [orderUpdates, setOrderUpdates] = useState(null);

    return (
        <>
            <p className="account-subtitle">
                NIEUWSBRIEVEN
            </p>

            <p className="account-description">
                BEPAAL WELKE UPDATES JE VAN DE CLUB ONTVANGT
            </p>

            <div className="newsletter-hero mb-40">

                <p className="newsletter-hero-title">
                    BLIJF VOORAAN.
                </p>

                <div className="newsletter-hero-row">

                    <p className="newsletter-hero-description">
                        NIEUWE RETOURDROPS, CLUB-UPDATES EN SELECTIES DIE BIJ JOU PASSEN.
                    </p>

                    <p className="newsletter-hero-e-mail">
                        {customer?.contactEmail}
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
                                className={`button-switch ${earlyAccess === "ja" ? "selected" : ""}`}
                                onClick={() => setEarlyAccess("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${earlyAccess === "nee" ? "selected" : ""}`}
                                onClick={() => setEarlyAccess("nee")}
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
                                className={`button-switch ${personalSelections === "ja" ? "selected" : ""}`}
                                onClick={() => setPersonalSelections("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${personalSelections === "nee" ? "selected" : ""}`}
                                onClick={() => setPersonalSelections("nee")}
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
                                className={`button-switch ${clubJournal === "ja" ? "selected" : ""}`}
                                onClick={() => setClubJournal("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${clubJournal === "nee" ? "selected" : ""}`}
                                onClick={() => setClubJournal("nee")}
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
                                className={`button-switch ${orderUpdates === "ja" ? "selected" : ""}`}
                                onClick={() => setOrderUpdates("ja")}
                            >
                                Ja
                            </button>

                            <button
                                className={`button-switch ${orderUpdates === "nee" ? "selected" : ""}`}
                                onClick={() => setOrderUpdates("nee")}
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