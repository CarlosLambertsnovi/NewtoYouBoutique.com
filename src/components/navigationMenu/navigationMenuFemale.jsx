import "./navigationMenuGender.css";
import { Link } from "react-router-dom";
import menuDames from "../../assets/menudames.jpg";

function NavigationMenuFemale() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li><Link to="/products/dames/kleding/jurken">Jurken</Link></li>
                                <li><Link to="/products/dames/kleding/shirts-en-tops">Shirts &amp; Tops</Link></li>
                                <li><Link to="/products/dames/kleding/broeken">Broeken</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/dames/kleding/jeans">Jeans</Link></li>
                                <li><Link to="/products/dames/kleding/truien-en-sweaters">Truien &amp; Sweaters</Link></li>
                                <li><Link to="/products/dames/kleding/jassen">Jassen</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/dames/kleding/blazers">Blazers</Link></li>
                                <li><Link to="/products/dames/kleding/overhemden-en-blouses">Overhemden &amp; Blouses</Link></li>
                                <li><Link to="/products/dames/kleding/rokken">Rokken</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/dames/kleding/sportkleding">Sportkleding</Link></li>
                                <li><Link to="/products/dames/kleding/badmode">Badmode</Link></li>
                                <li><Link to="/products/dames/kleding/nachtmode">Nachtmode</Link></li>
                            </ul>
                        </div>
                    </section>

                    <div className="secondary-category-grid">
                        <section className="category-section">
                            <h3>Schoenen</h3>

                            <ul>
                                <li><Link to="/products/dames/schoenen/sneakers">Sneakers</Link></li>
                                <li><Link to="/products/dames/schoenen/laarzen">Laarzen</Link></li>
                                <li><Link to="/products/dames/schoenen/pumps">Pumps</Link></li>
                                <li><Link to="/products/dames/schoenen/sandalen">Sandalen</Link></li>
                                <li><Link to="/products/dames/schoenen/instappers">Instappers</Link></li>
                                <li><Link to="/products/dames/schoenen/sportschoenen">Sportschoenen</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li><Link to="/products/dames/tassen/handtassen">Handtassen</Link></li>
                                <li><Link to="/products/dames/tassen/schoudertassen">Schoudertassen</Link></li>
                                <li><Link to="/products/dames/tassen/shoppers">Shoppers</Link></li>
                                <li><Link to="/products/dames/tassen/rugzakken">Rugzakken</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li><Link to="/products/dames/accessoires/sieraden">Sieraden</Link></li>
                                <li><Link to="/products/dames/accessoires/riemen">Riemen</Link></li>
                                <li><Link to="/products/dames/accessoires/sjaals">Sjaals</Link></li>
                                <li><Link to="/products/dames/accessoires/hoeden-en-petten">Hoeden &amp; Petten</Link></li>
                                <li><Link to="/products/dames/accessoires/zonnebrillen">Zonnebrillen</Link></li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>

            <div className="menu-editorial-panel">
                <img
                    className="category-image"
                    src={menuDames}
                    alt="Damesmode"
                />


                <div className="menu-editorial-panel-container">
                    <p className="editorial-eyebrow">Herfst 2026</p>
                    <h3 className="editorial-title">Nieuw voor dames</h3>
                    <p className="editorial-description">
                        BEKIJK DE SELECTIE VAN DEZE WEEK
                    </p>

                </div>
            </div>
        </>
    );
}

export default NavigationMenuFemale;