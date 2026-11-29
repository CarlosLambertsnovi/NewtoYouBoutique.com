import "./homePage.css"
import { Link } from "react-router-dom";
import HomePageHeroVideo from "../../assets/HomePageHeroVideo.mp4";



function HomePage() {
    return (
        <section className="home-page">

            <div className="home-page-hero">
                <div className="home-page-hero-left">

                    <p className="home-page-hero-eyebrow">THE RETURN CLUB </p>
                    <p className="hero-title">FASHION DIE SLIMMER BEWEEGT.</p>
                    <p className="hero-introduction">Waarom wachten tot een item opnieuw in het magazijn ligt?<br />
                        Schrijf je eerder in, ontvang het rechtstreeks en profiteer<br />
                        van een scherpere prijs met minder onnodige kilometers.</p>
                    <div className="home-page-hero-button-container">

                        <button className="home-page-hero-button-left">BEKIJK DE NIEUWE DROP  →</button>
                        <button className="home-page-hero-button-right">HOE HET WERKT</button>
                    </div>

                    <p className="membership-note">ALLEEN VOOR LEDEN  ·  GRATIS INSCHRIJVEN</p>
                </div>
                <div className="home-page-hero-right">
                    <video
                        src={HomePageHeroVideo}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                </div>
            </div>

                <div className="club-process-section">
                    <p className="club-process-eyebrow">HET CONCEPT</p>
                    <p className="club-process-title">ZO WERKT DE CLUB</p>
                    <p className="club-process-subtitle">VAN VERWACHT RETOUR NAAR RECHTSTREEKS VOOR JOU.</p>

                    <div className="club-process-steps">
                        <div className="club-process-step">
                            <p className="club-process-step-number">01</p>
                            <p className="club-process-step-title">SCHRIJF JE IN</p>
                            <p className="club-process-step-description">Kies een item dat naar verwachting retour komt en reserveer jouw positie.</p>
                        </div>

                        <div className="club-process-step">
                            <p className="club-process-step-number">02</p>
                            <p className="club-process-step-title">WIJ SEINEN JE IN</p>
                            <p className="club-process-step-description">Zodra het item vrijkomt, krijg jij als een van de eersten toegang.</p>
                        </div>

                        <div className="club-process-step">
                            <p className="club-process-step-number">03</p>
                            <p className="club-process-step-title">DIRECT NAAR JOU</p>
                            <p className="club-process-step-description">Het item gaat rechtstreeks door. Minder omwegen, een scherpere prijs.</p>
                        </div>

                    </div>

                    <div className="membership-conversion-panel">
                        <p className="membership-index">04 </p>
                        <div className="membership-conversion-headline-container">
                        <p className="membership-headline">DIT IS GEEN GEWONE WEBSHOP.<br />
                            DIT IS JOUW CLUB.</p>
                        <p className="membership-description">Eerder toegang tot bijzondere fashion. Scherpere prijzen door<br />
                            een slimmere route. En een community die liever vooruitkijkt<br />
                            dan kleding onnodig heen en weer stuurt.</p>
                        </div>

                        <div className="membership-conversion-usp-container">

                            <ul className="membership-usp">
                                <li><span className="membership-usp-square"></span>24 UUR EERDER TOEGANG</li>
                                <li><span className="membership-usp-square"></span>GEEN ABONNEMENTSKOSTEN</li>
                                <li><span className="membership-usp-square"></span>PERSOONLIJKE INSCHRIJVINGEN</li>
                                <li><span className="membership-usp-square"></span>INZICHT IN JOUW BESPARING</li>
                            </ul>
                            <Link className="button-member" to="/register">
                                WORD GRATIS LID VAN DE CLUB →
                            </Link>
                            <p>BINNEN ÉÉN MINUUT AANGEMELD</p>
                        </div>


                    </div>
                </div>


        </section>
    );
}

export default HomePage;