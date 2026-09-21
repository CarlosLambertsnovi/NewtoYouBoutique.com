import "./AccountRegistrations.css"
import React from "react";

function AccountRegistrations(props) {
    return (
        <>
        <p className="account-subtitle">Mijn inschrijvingen.</p>
    <p className="account-description">VOLG JE POSITIE EN BEHEER JE VERWACHTE RETOUREN</p>

            <div className="account-customer-registrations-statistics-container">

                <div className="account-customer-registrations-statistics">
                    <p className="account-customer-registrations-statistics-count">03</p>
                    <p className="account-customer-registrations-statistics-description">ACTIEVE INSCHRIJVINGEN</p>
                </div>

                <div className="account-customer-registrations-statistics-secondary">
                    <p className="account-customer-registrations-statistics-count-secondary">01</p>
                    <p className="account-customer-registrations-statistics-description-secondary">BIJNA VAN JOU</p>
                </div>

                <div className="account-customer-registrations-statistics-third">
                    <p className="account-customer-registrations-statistics-count-third">04</p>
                    <p className="account-customer-registrations-statistics-description-third">VERLOPEN INSCHRIJVINGEN</p>
                </div>

            </div>

            <div className="account-registrations">

                <div className="account-section-header">
                    <p className="account-section-title">
                        ACTIEVE INSCHRIJVINGEN
                    </p>
                </div>


                <div className="registration-row">

                    <div className="registration-thumbnail">
                        <p>NTY<br/> / 01</p>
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
                        <p className="registration-expiration-variable">Verloopt over</p>
                        <p className="registration-expiration-value">12 dagen</p>
                    </div>

                </div>

            </div>
        </>
    )
}

export default AccountRegistrations;