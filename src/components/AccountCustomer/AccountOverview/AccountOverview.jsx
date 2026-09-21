import "./AccountOverview.css";
import dummyPic from "../../../assets/dummypic.jpg";
import React, { useEffect, useState } from "react";

function AccountOverview() {
    const [greeting, setGreeting] = useState("Goedemorgen");

    useEffect(() => {
        const fetchGreeting = () => {
            const currentHour = new Date().getHours();

            if (currentHour >= 17) {
                setGreeting("Goedenavond");
            } else if (currentHour >= 12) {
                setGreeting("Goedemiddag");
            } else {
                setGreeting("Goedemorgen");
            }
        };

        fetchGreeting();
    }, []);

    return (
        <>
            <p className="account-subtitle">
                {greeting}, Carlos.
            </p>

            <p className="account-description">
                JOUW PERSOONLIJKE NEW TO YOU OVERZICHT
            </p>



            <div className="account-section">

                <div className="membership-card">
                    <p className="membership-title">Club status</p>

                    <div className="membership-card-container">
                        <p className="type-member">Gold</p>

                        <p className="member-benefit">
                            JE KRIJGT 24 UUR EERDER TOEGANG TOT NIEUWE RETOURDROPS.
                        </p>

                        <p className="member-number-badge">
                            # 0184
                        </p>
                    </div>

                    <p className="member-since">
                        SINDS 2026
                    </p>
                </div>

            </div>



            <div className="account-section">

                <div className="account-customer-statistics-container">

                    <div className="account-customer-statistics">
                        <p className="account-customer-statistics-count">03</p>
                        <p className="account-customer-statistics-description">
                            ACTIEVE<br />
                            INSCHRIJVINGEN
                        </p>
                    </div>

                    <div className="account-customer-statistics">
                        <p className="account-customer-statistics-count">02</p>
                        <p className="account-customer-statistics-description">
                            AANTAL<br />
                            BESTELLINGEN
                        </p>
                    </div>

                    <div className="account-customer-statistics">
                        <p className="account-customer-statistics-count">€ 214</p>
                        <p className="account-customer-statistics-description">
                            TOTAAL<br />
                            BESPAARD
                        </p>
                    </div>

                    <div className="account-customer-statistics">
                        <p className="account-customer-statistics-count">8.4 KG</p>
                        <p className="account-customer-statistics-description">
                            GESCHATTE CO₂<br />
                            BESPAARD
                        </p>
                    </div>

                </div>

            </div>



            <div className="account-section">

                <div className="account-section-header">

                    <p className="account-section-title">
                        ACTIEVE INSCHRIJVINGEN
                    </p>

                    <button className="account-section-view-all">
                        BEKIJK ALLES →
                    </button>

                </div>

                <div className="registration-row">

                    <div className="registration-thumbnail">
                        <img
                            className="registration-img"
                            src={dummyPic}
                            alt="Product"
                        />
                    </div>

                    <div className="registration-product-info">

                        <p className="registration-product-name">
                            BOSS CONTRAST DETAIL SHIRT
                        </p>

                        <div className="registration-product-details">
                            <p>Maat M</p>
                            <p>Zwart</p>
                        </div>

                        <span className="registration-position">
                            POSITIE 02 IN DE RIJ
                        </span>

                    </div>

                    <div className="registration-priority">
                        <p>slider</p>
                    </div>

                    <div className="registration-expiration">
                        <p className="registration-expiration-variable">
                            Verloopt over
                        </p>

                        <p className="registration-expiration-value">
                            12 dagen
                        </p>
                    </div>

                </div>

            </div>


            <div className="account-section">

                <div className="account-section-header">

                    <p className="account-section-title">
                        LAATSTE BESTELLING
                    </p>

                    <button className="account-section-view-all">
                        BEKIJK ALLES →
                    </button>

                </div>

                <div className="order-row">

                    <div className="order-information">

                        <p className="order-reference">
                            NTY–260805–0184
                        </p>

                        <div className="order-details">
                            <p>02 ITEMS</p>
                            <p>€ 285,90</p>
                        </div>

                    </div>

                    <span className="order-state">
                        ONDERWEG NAAR JOU
                    </span>

                    <button className="button-order-view">
                        BEKIJK BESTELLING →
                    </button>

                </div>

            </div>
        </>
    );
}

export default AccountOverview;