import "./navigationMenuGender.css";
import { Link } from "react-router-dom";
import menuKids from "../../assets/menukids.jpg";
import menuHeren from "../../assets/menuheren.jpg";

function NavigationMenuKids() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li><Link to="/products/kids/kleding/t-shirts-en-tops">T-shirts &amp; Tops</Link></li>
                                <li><Link to="/products/kids/kleding/jurken">Jurken</Link></li>
                                <li><Link to="/products/kids/kleding/broeken">Broeken</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/kids/kleding/jeans">Jeans</Link></li>
                                <li><Link to="/products/kids/kleding/truien-en-vesten">Truien &amp; Vesten</Link></li>
                                <li><Link to="/products/kids/kleding/jassen">Jassen</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/kids/kleding/hoodies-en-sweaters">Hoodies &amp; Sweaters</Link></li>
                                <li><Link to="/products/kids/kleding/overhemden-en-blouses">Overhemden &amp; Blouses</Link></li>
                                <li><Link to="/products/kids/kleding/rokken">Rokken</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/kids/kleding/sportkleding">Sportkleding</Link></li>
                                <li><Link to="/products/kids/kleding/zwemkleding">Zwemkleding</Link></li>
                                <li><Link to="/products/kids/kleding/nachtmode">Nachtmode</Link></li>
                            </ul>
                        </div>
                    </section>

                    <div className="secondary-category-grid">
                        <section className="category-section">
                            <h3>Schoenen</h3>

                            <ul>
                                <li><Link to="/products/kids/schoenen/sneakers">Sneakers</Link></li>
                                <li><Link to="/products/kids/schoenen/laarzen">Laarzen</Link></li>
                                <li><Link to="/products/kids/schoenen/instappers">Instappers</Link></li>
                                <li><Link to="/products/kids/schoenen/sandalen">Sandalen</Link></li>
                                <li><Link to="/products/kids/schoenen/sportschoenen">Sportschoenen</Link></li>
                                <li><Link to="/products/kids/schoenen/babyschoenen">Babyschoenen</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li><Link to="/products/kids/tassen/rugzakken">Rugzakken</Link></li>
                                <li><Link to="/products/kids/tassen/schooltassen">Schooltassen</Link></li>
                                <li><Link to="/products/kids/tassen/schoudertassen">Schoudertassen</Link></li>
                                <li><Link to="/products/kids/tassen/sporttassen">Sporttassen</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li><Link to="/products/kids/accessoires/mutsen-en-petten">Mutsen &amp; Petten</Link></li>
                                <li><Link to="/products/kids/accessoires/sjaals">Sjaals</Link></li>
                                <li><Link to="/products/kids/accessoires/riemen">Riemen</Link></li>
                                <li><Link to="/products/kids/accessoires/handschoenen">Handschoenen</Link></li>
                                <li><Link to="/products/kids/accessoires/zonnebrillen">Zonnebrillen</Link></li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>

            <div className="menu-editorial-panel">
                <img
                    className="category-image"
                    src={menuKids}
                    alt="Herenmode"
                />

                <div className="menu-editorial-panel-container">
                    <p className="editorial-eyebrow">Herfst 2026</p>

                    <h3 className="editorial-title">Nieuw voor kids</h3>

                    <p className="editorial-description">
                        BEKIJK DE SELECTIE VAN DEZE WEEK
                    </p>


                </div>
            </div>
        </>
    );
}

export default NavigationMenuKids;