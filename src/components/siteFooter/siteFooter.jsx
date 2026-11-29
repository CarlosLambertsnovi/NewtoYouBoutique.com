import "./siteFooter.css";

function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="footer-content">

                <div className="footer-content-left">
                    <h3>Ons concept</h3>
                    <p>
                        Eén keer gepast, rechtstreeks doorgegeven. Zo beweegt fashion slimmer:
                        minder omwegen, aantrekkelijkere prijzen en meer waarde voor ieder item.
                    </p>
                </div>

                <div className="footer-content-right">
                    <div className="footer-column">
                        <h3>Shop</h3>
                        <ul>
                            <li>Dames</li>
                            <li>Heren</li>
                            <li>Kids</li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Ontdek</h3>
                        <ul>
                            <li>Ons concept</li>
                            <li>Zo werkt het</li>
                            <li>Duurzaamheid</li>
                            <li>Veelgestelde vragen</li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h3>Service</h3>
                        <ul>
                            <li>Contact</li>
                            <li>Verzenden & retour</li>
                            <li>Privacy</li>
                        </ul>
                    </div>
                </div>

            </div>
        </footer>
    );
}

export default SiteFooter;