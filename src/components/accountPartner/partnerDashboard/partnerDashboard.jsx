
import "./partnerDashboard.css";

import getGreeting from "../../../untils/getGreeting.js";
import { useNavigate } from "react-router-dom";

function PartnerDashboard() {
    const greeting = getGreeting();
    const navigate = useNavigate();

    return (
        <div className="partner-dashboard">



            <div className="partner-dashboard-header">

                <div className="partner-dashboard-header-column">
                    <p className="account-subtitle">
                        {greeting}, MAISON NOIR.
                    </p>

                    <p className="account-description">
                        DIT IS WAT ER VANDAAG IN JOUW STORE GEBEURT.
                    </p>
                </div>

                <button
                    className="partner-dashboard-sync-button"
                    type="button"
                >
                    NU SYNCHRONISEREN
                </button>

            </div>



            <div className="partner-dashboard-statistics">

                <div className="partner-dashboard-statistics-card-kpi-1">
                    <p className="partner-dashboard-statistics-card-count">
                        24
                    </p>

                    <p className="partner-dashboard-statistics-card-description">
                        BESTELLINGEN VANDAAG
                    </p>

                    <p className="partner-dashboard-statistics-card-percentage-change">
                        +18%
                    </p>
                </div>

                <div className="partner-dashboard-statistics-card-kpi-2">
                    <p className="partner-dashboard-statistics-card-count">
                        € 4.820
                    </p>

                    <p className="partner-dashboard-statistics-card-description">
                        OMZET VANDAAG
                    </p>

                    <p className="partner-dashboard-statistics-card-percentage-change">
                        +12,4%
                    </p>
                </div>

                <div className="partner-dashboard-statistics-card-kpi-3">
                    <p className="partner-dashboard-statistics-card-count">
                        1.248
                    </p>

                    <p className="partner-dashboard-statistics-card-description">
                        ACTIEVE PRODUCTEN
                    </p>

                    <p className="partner-dashboard-statistics-card-percentage-change">
                        32 LAGE VOORRAAD
                    </p>
                </div>

                <div className="partner-dashboard-statistics-card-kpi-4">
                    <p className="partner-dashboard-statistics-card-count-kpi-4">
                        86
                    </p>

                    <p className="partner-dashboard-statistics-card-description-kpi-4">
                        VERWACHTE RETOUREN
                    </p>

                    <p className="partner-dashboard-statistics-card-priority">
                        19 PRIORITEIT
                    </p>
                </div>

            </div>




            <div className="partner-dashboard-revenue-actions-container">

                {/* OMZETGRAFIEK */}

                <div className="partner-dashboard-revenue">

                    <div className="partner-dashboard-revenue-header">
                        <p className="partner-dashboard-revenue-title">
                            OMZET / LAATSTE 7 DAGEN
                        </p>

                        <p className="partner-dashboard-revenue-total">
                            € 18.640 TOTAAL
                        </p>
                    </div>

                    <div className="partner-dashboard-revenue-chart">

                        <div className="partner-dashboard-revenue-chart-grid">
                            <div className="partner-dashboard-revenue-chart-line"></div>
                            <div className="partner-dashboard-revenue-chart-line"></div>
                            <div className="partner-dashboard-revenue-chart-line"></div>
                            <div className="partner-dashboard-revenue-chart-line"></div>
                        </div>

                        <div className="partner-dashboard-revenue-chart-days">
                            <span>MA</span>
                            <span>DI</span>
                            <span>WO</span>
                            <span>DO</span>
                            <span>VR</span>
                            <span>ZA</span>
                            <span>ZO</span>
                        </div>

                    </div>

                </div>




                <div className="partner-dashboard-actions">

                    <p className="partner-dashboard-actions-title">
                        SNELLE ACTIES
                    </p>

                    <div className="partner-dashboard-actions-container">

                        <button
                            className="partner-dashboard-actions-row"
                            type="button"
                            onClick={() => navigate("/partner/catalog")}
                        >
                            PRODUCTEN IMPORTEREN
                        </button>

                        <button
                            className="partner-dashboard-actions-row"
                            type="button"
                            onClick={() => navigate("/partner/orders")}
                        >
                            BESTELLINGEN BEKIJKEN
                        </button>

                        <button
                            className="partner-dashboard-actions-row"
                            type="button"
                            onClick={() => navigate("/partner/messages")}
                        >
                            NIEUW BERICHT
                        </button>

                    </div>



                    <div className="partner-dashboard-integration">

                        <p className="partner-dashboard-integration-status">
                            ● WOOCOMMERCE VERBONDEN
                        </p>

                        <p className="partner-dashboard-integration-sync">
                            LAATSTE SYNC · VANDAAG 10:42
                        </p>

                    </div>

                    <div className="partner-dashboard-actions-alert">
                        3 PRODUCTEN VERLOPEN BINNEN 24 UUR
                    </div>

                </div>

            </div>




            <div className="partner-dashboard-orders">

                <div className="partner-dashboard-orders-header">

                    <p className="partner-dashboard-orders-title">
                        RECENTE BESTELLINGEN
                    </p>

                    <button
                        className="partner-dashboard-orders-view-all"
                        type="button"
                        onClick={() => navigate("/partner/orders")}
                    >
                        BEKIJK ALLES →
                    </button>

                </div>




                <div className="partner-dashboard-orders-table-wrapper">

                    <table className="partner-dashboard-orders-table">

                        <thead>
                        <tr>
                            <th>ORDER</th>
                            <th>KLANT</th>
                            <th>ITEMS</th>
                            <th>BEDRAG</th>
                            <th>STATUS</th>
                            <th>TIJD</th>
                        </tr>
                        </thead>

                        <tbody>

                        <tr>
                            <td>#1842</td>
                            <td>S. DE VRIES</td>
                            <td>2 ITEMS</td>
                            <td>€ 285,90</td>
                            <td className="partner-dashboard-order-paid">
                                BETAALD
                            </td>
                            <td>18:42</td>
                        </tr>

                        <tr>
                            <td>#1841</td>
                            <td>M. JANSEN</td>
                            <td>1 ITEM</td>
                            <td>€ 129,95</td>
                            <td>VERZONDEN</td>
                            <td>17:56</td>
                        </tr>

                        <tr>
                            <td>#1840</td>
                            <td>L. BAKKER</td>
                            <td>3 ITEMS</td>
                            <td>€ 418,85</td>
                            <td className="partner-dashboard-order-paid">
                                BETAALD
                            </td>
                            <td>16:31</td>
                        </tr>

                        <tr>
                            <td>#1839</td>
                            <td>A. SMIT</td>
                            <td>1 ITEM</td>
                            <td>€ 179,95</td>
                            <td className="partner-dashboard-order-return">
                                WACHT OP RETOUR
                            </td>
                            <td>15:08</td>
                        </tr>

                        <tr>
                            <td>#1838</td>
                            <td>J. VISSER</td>
                            <td>2 ITEMS</td>
                            <td>€ 239,90</td>
                            <td>VERZONDEN</td>
                            <td>13:47</td>
                        </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default PartnerDashboard;
