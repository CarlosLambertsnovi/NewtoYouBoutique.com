import "./navigationMenuGender.css";
import { Link } from "react-router-dom";
import menuHeren from "../../assets/menuheren.jpg";

function NavigationMenuMale() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li><Link to="/products/heren/kleding/t-shirts">T-shirts</Link></li>
                                <li><Link to="/products/heren/kleding/overhemden">Overhemden</Link></li>
                                <li><Link to="/products/heren/kleding/broeken">Broeken</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/heren/kleding/jeans">Jeans</Link></li>
                                <li><Link to="/products/heren/kleding/truien-en-vesten">Truien & Vesten</Link></li>
                                <li><Link to="/products/heren/kleding/jassen">Jassen</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/heren/kleding/blazers-en-colberts">Blazers & Colberts</Link></li>
                                <li><Link to="/products/heren/kleding/hoodies-en-sweaters">Hoodies & Sweaters</Link></li>
                                <li><Link to="/products/heren/kleding/polos">Polo’s</Link></li>
                            </ul>

                            <ul>
                                <li><Link to="/products/heren/kleding/sportkleding">Sportkleding</Link></li>
                                <li><Link to="/products/heren/kleding/zwemkleding">Zwemkleding</Link></li>
                                <li><Link to="/products/heren/kleding/nachtmode">Nachtmode</Link></li>
                            </ul>
                        </div>
                    </section>

                    <div className="secondary-category-grid">
                        <section className="category-section">
                            <h3>Schoenen</h3>

                            <ul>
                                <li><Link to="/products/heren/schoenen/sneakers">Sneakers</Link></li>
                                <li><Link to="/products/heren/schoenen/boots">Boots</Link></li>
                                <li><Link to="/products/heren/schoenen/nette-schoenen">Nette schoenen</Link></li>
                                <li><Link to="/products/heren/schoenen/instappers">Instappers</Link></li>
                                <li><Link to="/products/heren/schoenen/sandalen">Sandalen</Link></li>
                                <li><Link to="/products/heren/schoenen/sportschoenen">Sportschoenen</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li><Link to="/products/heren/tassen/schoudertassen">Schoudertassen</Link></li>
                                <li><Link to="/products/heren/tassen/werktassen">Werktassen</Link></li>
                                <li><Link to="/products/heren/tassen/rugzakken">Rugzakken</Link></li>
                                <li><Link to="/products/heren/tassen/reistassen">Reistassen</Link></li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li><Link to="/products/heren/accessoires/horloges">Horloges</Link></li>
                                <li><Link to="/products/heren/accessoires/riemen">Riemen</Link></li>
                                <li><Link to="/products/heren/accessoires/sjaals">Sjaals</Link></li>
                                <li><Link to="/products/heren/accessoires/hoeden-en-petten">Hoeden & Petten</Link></li>
                                <li><Link to="/products/heren/accessoires/zonnebrillen">Zonnebrillen</Link></li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>

            <div className="menu-editorial-panel">
                <img
                    className="category-image"
                    src={menuHeren}
                    alt="Herenmode"
                />

                <div className="menu-editorial-panel-container">
                    <p className="editorial-eyebrow">Herfst 2026</p>

                    <h3 className="editorial-title">Nieuw voor heren</h3>

                    <p className="editorial-description">
                        BEKIJK DE SELECTIE VAN DEZE WEEK
                    </p>


                </div>
            </div>
        </>
    );
}

export default NavigationMenuMale;