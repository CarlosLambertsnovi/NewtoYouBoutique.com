import "./AccountOrders.css"
import React from "react";

function AccountOrders(props) {
    return (
        <>
            <p className="account-subtitle">MIJN BESTELLINGEN</p>
            <p className="account-description">BEKIJK DE STATUS, DETAILS EN LEVERING VAN JE ITEMS</p>

            <div className="account-customer-orders-statistics-container">

                <div className="account-customer-orders-statistics">
                    <p className="account-customer-orders-statistics-description">ALLE</p>
                    <p className="account-customer-orders-statistics-count">03</p>

                </div>

                <div className="account-customer-orders-statistics-secondary">
                    <p className="account-customer-orders-statistics-description-secondary">ONDERWEG</p>
                    <p className="account-customer-orders-statistics-count-secondary">01</p>

                </div>

                <div className="account-customer-orders-statistics-third">
                    <p className="account-customer-orders-statistics-description-third">GELEVERD</p>
                    <p className="account-customer-orders-statistics-count-third">04</p>
                </div>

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


                <button className="button-order-view">BEKIJK BESTELLING  →</button>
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


                <button className="button-order-view">BEKIJK BESTELLING  →</button>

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


                <button className="button-order-view">BEKIJK BESTELLING  →</button>

            </div>

            </>
    )
}

export default AccountOrders;