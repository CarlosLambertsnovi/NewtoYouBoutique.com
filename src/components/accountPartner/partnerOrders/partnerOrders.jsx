
import "./partnerOrders.css";

function PartnerOrders() {
    return (
        <>
            <p className="account-description">
                BEKIJK, FILTER EN VERWERK ALLE BESTELLINGEN
            </p>

            <div className="partner-orders-container">



                <div className="partner-orders-statistics">

                    <div className="partner-orders-statistic-new">
                        <p className="partner-orders-statistic-value">124</p>
                        <p className="partner-orders-statistic-label">NIEUWE ORDERS</p>
                    </div>

                    <div className="partner-orders-statistic-processing">
                        <p className="partner-orders-statistic-value">38</p>
                        <p className="partner-orders-statistic-label">IN BEHANDELING</p>
                    </div>

                    <div className="partner-orders-statistic-revenue">
                        <p className="partner-orders-statistic-value">€ 18.420</p>
                        <p className="partner-orders-statistic-label">OMZET DEZE MAAND</p>
                    </div>

                    <div className="partner-orders-statistic-delivery">
                        <p className="partner-orders-statistic-value">2,4 DAGEN</p>
                        <p className="partner-orders-statistic-label">GEM. DOORLOOPTIJD</p>
                    </div>

                </div>



                <div className="partner-orders-filters">

                    <div className="partner-orders-filter-field">
                        <label htmlFor="orders-search">ZOEKEN</label>
                        <input
                            id="orders-search"
                            type="text"
                            placeholder="ORDER, KLANT OF E-MAIL"
                        />
                    </div>

                    <div className="partner-orders-filter-field">
                        <label htmlFor="orders-status">STATUS</label>
                        <select id="orders-status" defaultValue="all">
                            <option value="all">ALLE STATUSSEN</option>
                            <option value="new">NIEUW</option>
                            <option value="processing">IN BEHANDELING</option>
                            <option value="shipped">VERZONDEN</option>
                            <option value="action">ACTIE NODIG</option>
                            <option value="completed">AFGEROND</option>
                            <option value="cancelled">GEANNULEERD</option>
                        </select>
                    </div>

                    <div className="partner-orders-filter-field">
                        <label htmlFor="orders-period">PERIODE</label>
                        <select id="orders-period" defaultValue="30">
                            <option value="7">AFGELOPEN 7 DAGEN</option>
                            <option value="30">AFGELOPEN 30 DAGEN</option>
                            <option value="90">AFGELOPEN 90 DAGEN</option>
                            <option value="365">AFGELOPEN JAAR</option>
                        </select>
                    </div>

                    <button
                        className="partner-orders-filter-button"
                        type="button"
                    >
                        FILTER TOEPASSEN
                    </button>

                </div>



                <div className="partner-orders-overview">

                    <div className="partner-orders-overview-header">
                        <p className="partner-orders-overview-title">
                            124 BESTELLINGEN
                        </p>

                        <select
                            className="partner-orders-sort"
                            defaultValue="newest"
                            aria-label="Sorteer bestellingen"
                        >
                            <option value="newest">SORTEER: NIEUWSTE EERST</option>
                            <option value="oldest">SORTEER: OUDSTE EERST</option>
                        </select>
                    </div>

                    <div className="partner-orders-table-wrapper">

                        <table className="partner-orders-table">

                            <thead>
                            <tr>
                                <th>ORDER</th>
                                <th>KLANT</th>
                                <th>DATUM</th>
                                <th>ITEMS</th>
                                <th>BEDRAG</th>
                                <th>STATUS</th>
                                <th>VERZENDING</th>
                                <th>ACTIE</th>
                            </tr>
                            </thead>

                            <tbody>

                            <tr>
                                <td>#1052</td>
                                <td>LISA VAN DIJK</td>
                                <td>23 SEP 2026</td>
                                <td>3</td>
                                <td>€ 129,95</td>
                                <td>NIEUW</td>
                                <td>NOG NIET</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1051</td>
                                <td>MATS JANSEN</td>
                                <td>23 SEP 2026</td>
                                <td>1</td>
                                <td>€ 49,95</td>
                                <td>IN BEHANDELING</td>
                                <td>LABEL AANGEMAAKT</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1050</td>
                                <td>SOFIE DE WIT</td>
                                <td>22 SEP 2026</td>
                                <td>2</td>
                                <td>€ 84,50</td>
                                <td>VERZONDEN</td>
                                <td>POSTNL 3SNTY...</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1049</td>
                                <td>NOAH SMIT</td>
                                <td>22 SEP 2026</td>
                                <td>1</td>
                                <td>€ 39,95</td>
                                <td>ACTIE NODIG</td>
                                <td>ADRES CONTROLEREN</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1048</td>
                                <td>CLARA LEMMENS</td>
                                <td>21 SEP 2026</td>
                                <td>2</td>
                                <td>€ 89,95</td>
                                <td>IN BEHANDELING</td>
                                <td>NOG NIET</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1047</td>
                                <td>EMMA DE BOER</td>
                                <td>21 SEP 2026</td>
                                <td>4</td>
                                <td>€ 174,00</td>
                                <td>AFGEROND</td>
                                <td>BEZORGD</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1046</td>
                                <td>THOMAS MEIJER</td>
                                <td>20 SEP 2026</td>
                                <td>1</td>
                                <td>€ 59,95</td>
                                <td>AFGEROND</td>
                                <td>BEZORGD</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            <tr>
                                <td>#1045</td>
                                <td>JULIA NASSAU</td>
                                <td>20 SEP 2026</td>
                                <td>2</td>
                                <td>€ 99,00</td>
                                <td>GEANNULEERD</td>
                                <td>—</td>
                                <td><button className="partner-orders-view-button">BEKIJK →</button></td>
                            </tr>

                            </tbody>

                        </table>

                    </div>




                    <div className="partner-orders-pagination">
                        <button type="button">← VORIGE</button>
                        <button type="button">1</button>
                        <button type="button">2</button>
                        <button type="button">3</button>
                        <span>...</span>
                        <button type="button">13</button>
                        <button type="button">VOLGENDE →</button>
                    </div>

                </div>

            </div>
        </>
    );
}

export default PartnerOrders;
