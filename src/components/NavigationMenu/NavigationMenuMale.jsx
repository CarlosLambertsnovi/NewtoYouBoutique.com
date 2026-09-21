import "./NavigationMenuGender.css"

function NavigationMenuMale() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li>T-shirts</li>
                                <li>Overhemden</li>
                                <li>Broeken</li>
                            </ul>

                            <ul>
                                <li>Jeans</li>
                                <li>Truien & Vesten</li>
                                <li>Jassen</li>
                            </ul>

                            <ul>
                                <li>Blazers & Colberts</li>
                                <li>Hoodies & Sweaters</li>
                                <li>Polo’s</li>
                            </ul>

                            <ul>
                                <li>Sportkleding</li>
                                <li>Zwemkleding</li>
                                <li>Nachtmode</li>
                            </ul>
                        </div>
                    </section>

                    <div className="secondary-category-grid">
                        <section className="category-section">
                            <h3>Schoenen</h3>

                            <ul>
                                <li>Sneakers</li>
                                <li>Boots</li>
                                <li>Nette schoenen</li>
                                <li>Instappers</li>
                                <li>Sandalen</li>
                                <li>Sportschoenen</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li>Schoudertassen</li>
                                <li>Werktassen</li>
                                <li>Rugzakken</li>
                                <li>Reistassen</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li>Horloges</li>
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
                <img
                    className="category-image"
                    src="HIER_DE_URL_VAN_DE_HERENAFBEELDING"
                    alt="Model uit de herencollectie"
                />

                <div className="menu-editorial-panel-container">
                    <p className="editorial-eyebrow">Herfst 2026</p>

                    <h3 className="editorial-title">
                        Nieuw voor heren
                    </h3>

                    <p className="editorial-description">
                        BEKIJK DE SELECTIE VAN DEZE WEEK
                    </p>

                    <button
                        className="editorial-cta"
                        type="button"
                    >
                        SHOP DE HERENCOLLECTIE
                    </button>
                </div>
            </div>
        </>
    );
}

export default NavigationMenuMale;