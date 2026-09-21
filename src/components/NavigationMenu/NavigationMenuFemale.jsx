import "./NavigationMenuGender.css"



function NavigationMenuFemale() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li>Jurken</li>
                                <li>Shirts & Tops</li>
                                <li>Broeken</li>
                            </ul>

                            <ul>
                                <li>Jeans</li>
                                <li>Truien & Sweaters</li>
                                <li>Jassen</li>
                            </ul>

                            <ul>
                                <li>Blazers</li>
                                <li>Overhemden & Blouses</li>
                                <li>Rokken</li>
                            </ul>

                            <ul>
                                <li>Sportkleding</li>
                                <li>Badmode</li>
                                <li>Nachtmode</li>
                            </ul>
                        </div>
                    </section>

                    <div className="secondary-category-grid">
                        <section className="category-section">
                            <h3>Schoenen</h3>

                            <ul>
                                <li>Sneakers</li>
                                <li>Laarzen</li>
                                <li>Pumps</li>
                                <li>Sandalen</li>
                                <li>Instappers</li>
                                <li>Sportschoenen</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li>Handtassen</li>
                                <li>Schoudertassen</li>
                                <li>Shoppers</li>
                                <li>Rugzakken</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li>Sieraden</li>
                                <li>Riemen</li>
                                <li>Sjaals</li>
                                <li>Hoeden & Petten</li>
                                <li>Zonnebrillen</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>

            <div className="menu-editorial-panel">

                <img className="category-image" src="https://dailymodels.b-cdn.net/1663540328-71240987-f513-4465-bbdd-0d972512d04f/Algemeen/08842557-30fa-4f9a-8ff3-20b5a128de5d.jpeg" alt="Fashion model" />
                <div className="menu-editorial-panel-container">
                <p className="editorial-eyebrow">Herst 2026</p>
                <h3 className="editorial-title">Nieuw voor dames</h3>
                <p className="editorial-description">BEKIJK DE SELECTIE VAN DEZE WEEK </p>
                <button className="editorial-cta">SHOP DE DAMESCOLLECTIE</button>
            </div>

            </div>

        </>
    )
}
export default NavigationMenuFemale;