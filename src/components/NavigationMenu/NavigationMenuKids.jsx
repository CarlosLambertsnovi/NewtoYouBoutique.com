import "./NavigationMenuGender.css"

function NavigationMenuKids() {
    return (
        <>
            <div className="category-tree">
                <div className="navigation-menu-categories">
                    <section className="category-section clothing-section">
                        <h3>Kleding</h3>

                        <div className="clothing-grid">
                            <ul>
                                <li>T-shirts & Tops</li>
                                <li>Jurken</li>
                                <li>Broeken</li>
                            </ul>

                            <ul>
                                <li>Jeans</li>
                                <li>Truien & Vesten</li>
                                <li>Jassen</li>
                            </ul>

                            <ul>
                                <li>Hoodies & Sweaters</li>
                                <li>Overhemden & Blouses</li>
                                <li>Rokken</li>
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
                                <li>Laarzen</li>
                                <li>Instappers</li>
                                <li>Sandalen</li>
                                <li>Sportschoenen</li>
                                <li>Babyschoenen</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Tassen</h3>

                            <ul>
                                <li>Rugzakken</li>
                                <li>Schooltassen</li>
                                <li>Schoudertassen</li>
                                <li>Sporttassen</li>
                            </ul>
                        </section>

                        <section className="category-section">
                            <h3>Accessoires</h3>

                            <ul>
                                <li>Mutsen & Petten</li>
                                <li>Sjaals</li>
                                <li>Riemen</li>
                                <li>Handschoenen</li>
                                <li>Zonnebrillen</li>
                            </ul>
                        </section>
                    </div>
                </div>
            </div>

            <div className="menu-editorial-panel">
                <img
                    className="category-image"
                    src="HIER_DE_URL_VAN_DE_KIDSAFBEELDING"
                    alt="Model uit de kidscollectie"
                />

                <div className="menu-editorial-panel-container">
                    <p className="editorial-eyebrow">Herfst 2026</p>

                    <h3 className="editorial-title">
                        Nieuw voor kids
                    </h3>

                    <p className="editorial-description">
                        BEKIJK DE SELECTIE VAN DEZE WEEK
                    </p>

                    <button
                        className="editorial-cta"
                        type="button"
                    >
                        SHOP DE KIDSCOLLECTIE
                    </button>
                </div>
            </div>
        </>
    );
}

export default NavigationMenuKids;