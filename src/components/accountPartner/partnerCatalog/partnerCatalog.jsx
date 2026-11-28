
import "./partnerCatalog.css";

function PartnerCatalog() {
    return (
        <>
            <div className="partner-catalog-header">
                <div className="partner-catalog-header-column">
                    <p className="partner-catalog-title">
                        ASSORTIMENT
                    </p>
                    <p className="account-description">
                        BEHEER PRODUCTEN, VOORRAAD EN BESCHIKBAARHEID
                    </p>
                </div>

                <button
                    className="partner-catalog-import-button"
                    type="button"
                >
                    PRODUCTEN IMPORTEREN →
                </button>
            </div>

            <div className="partner-catalog-container">



                <div className="partner-catalog-statistics">

                    <div className="partner-catalog-statistic-card">
                        <p className="partner-catalog-statistic-value">286</p>
                        <p className="partner-catalog-statistic-label">
                            ACTIEVE PRODUCTEN
                        </p>
                    </div>

                    <div className="partner-catalog-statistic-card">
                        <p className="partner-catalog-statistic-value">19</p>
                        <p className="partner-catalog-statistic-label">
                            LAGE VOORRAAD
                        </p>
                    </div>

                    <div className="partner-catalog-statistic-card partner-catalog-statistic-return">
                        <p className="partner-catalog-statistic-value">42</p>
                        <p className="partner-catalog-statistic-label">
                            VERWACHT RETOUR
                        </p>
                    </div>

                    <div className="partner-catalog-statistic-card">
                        <p className="partner-catalog-statistic-value">7</p>
                        <p className="partner-catalog-statistic-label">
                            CONCEPTEN
                        </p>
                    </div>

                </div>



                <div className="partner-catalog-filters">

                    <div className="partner-catalog-filter-field">
                        <label htmlFor="catalog-search">ZOEKEN</label>
                        <input
                            id="catalog-search"
                            type="text"
                            placeholder="SKU, MERK OF TITEL"
                        />
                    </div>

                    <div className="partner-catalog-filter-field">
                        <label htmlFor="catalog-category">
                            CATEGORIE
                        </label>
                        <select id="catalog-category" defaultValue="all">
                            <option value="all">ALLE CATEGORIEËN</option>
                            <option value="hoodies">HOODIES</option>
                            <option value="blouses">BLOUSES</option>
                            <option value="polo">POLO'S</option>
                            <option value="dresses">JURKEN</option>
                            <option value="shirts">T-SHIRTS</option>
                            <option value="jeans">JEANS</option>
                            <option value="shoes">SCHOENEN</option>
                            <option value="tops">TOPS</option>
                        </select>
                    </div>

                    <div className="partner-catalog-filter-field">
                        <label htmlFor="catalog-stock">
                            VOORRAAD
                        </label>
                        <select id="catalog-stock" defaultValue="all">
                            <option value="all">ALLE STATUSSEN</option>
                            <option value="available">OP VOORRAAD</option>
                            <option value="low">LAGE VOORRAAD</option>
                            <option value="out">UITVERKOCHT</option>
                        </select>
                    </div>

                    <button
                        className="partner-catalog-new-product-button"
                        type="button"
                    >
                        NIEUW PRODUCT +
                    </button>

                </div>



                <div className="partner-catalog-overview">

                    <div className="partner-catalog-overview-header">
                        <p className="partner-catalog-overview-title">
                            286 PRODUCTEN
                        </p>

                        <select
                            className="partner-catalog-bulk-actions"
                            defaultValue=""
                            aria-label="Bulkacties"
                        >
                            <option value="" disabled>
                                BULKACTIES
                            </option>
                            <option value="activate">ACTIVEREN</option>
                            <option value="deactivate">DEACTIVEREN</option>
                            <option value="delete">VERWIJDEREN</option>
                        </select>
                    </div>

                    <div className="partner-catalog-table-wrapper">

                        <table className="partner-catalog-table">

                            <thead>
                            <tr>
                                <th>UNIQUE ID</th>
                                <th>VARIANT</th>
                                <th>CATEGORIE</th>
                                <th>MERK</th>
                                <th>TITEL</th>
                                <th>QTY</th>
                                <th>ORIGINEEL</th>
                                <th>VERKOOP</th>
                                <th>BESCHIKBAAR TOT</th>
                                <th></th>
                            </tr>
                            </thead>

                            <tbody>
                            <tr>
                                <td>NTY-2048</td>
                                <td>BLK-M</td>
                                <td>HOODIES</td>
                                <td>ARMEDANGELS</td>
                                <td>MAALIDA COMFORT HOODIE</td>
                                <td>4</td>
                                <td>€ 119,90</td>
                                <td>€ 71,95</td>
                                <td>04 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2047</td>
                                <td>CRM-S</td>
                                <td>BLOUSES</td>
                                <td>SELECTED</td>
                                <td>SLFEMMA OVERSIZED BLOUSE</td>
                                <td>2</td>
                                <td>€ 89,99</td>
                                <td>€ 53,95</td>
                                <td>02 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2046</td>
                                <td>NVY-L</td>
                                <td>POLO'S</td>
                                <td>LACOSTE</td>
                                <td>CLASSIC FIT POLO</td>
                                <td>1</td>
                                <td>€ 110,00</td>
                                <td>€ 66,00</td>
                                <td>30 SEP 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2045</td>
                                <td>GRN-38</td>
                                <td>JURKEN</td>
                                <td>HOSS CPH</td>
                                <td>ALMA MIDI DRESS</td>
                                <td>6</td>
                                <td>€ 129,00</td>
                                <td>€ 77,40</td>
                                <td>08 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2044</td>
                                <td>WHT-M</td>
                                <td>T-SHIRTS</td>
                                <td>COS</td>
                                <td>CLEAN CUT T-SHIRT</td>
                                <td>12</td>
                                <td>€ 45,00</td>
                                <td>€ 27,00</td>
                                <td>12 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2043</td>
                                <td>BLU-32</td>
                                <td>JEANS</td>
                                <td>NUDIE JEANS</td>
                                <td>LEAN DEAN DENIM</td>
                                <td>3</td>
                                <td>€ 139,00</td>
                                <td>€ 83,40</td>
                                <td>05 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2042</td>
                                <td>BLK-40</td>
                                <td>SCHOENEN</td>
                                <td>VEJA</td>
                                <td>CAMPO LEATHER</td>
                                <td className="partner-catalog-stock-empty">0</td>
                                <td>€ 150,00</td>
                                <td>€ 90,00</td>
                                <td>—</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>

                            <tr>
                                <td>NTY-2041</td>
                                <td>RED-XS</td>
                                <td>TOPS</td>
                                <td>GANNI</td>
                                <td>RIB JERSEY TOP</td>
                                <td>5</td>
                                <td>€ 95,00</td>
                                <td>€ 57,00</td>
                                <td>01 OKT 2026</td>
                                <td><button className="partner-catalog-details-button" type="button">DETAILS</button></td>
                            </tr>
                            </tbody>

                        </table>
                    </div>



                    <div className="partner-catalog-pagination">
                        <button type="button">← VORIGE</button>
                        <button type="button">1</button>
                        <button type="button">2</button>
                        <button type="button">3</button>
                        <span>...</span>
                        <button type="button">36</button>
                        <button type="button">VOLGENDE →</button>
                    </div>

                </div>

            </div>
        </>
    );
}

export default PartnerCatalog;
