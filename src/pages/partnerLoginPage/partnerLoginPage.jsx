
import "./partnerLoginPage.css";
import "../../styles/forms.css";

import { NoviAuthenticator } from "../../connections/noviAuthenticator.js";
import { useNavigate } from "react-router-dom";
import { useState, useContext } from "react";
import { UserContext } from "../../context/userContext.jsx";


function PartnerLoginPage() {

    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();
    const { login } = useContext(UserContext);


    async function handleSubmit(event) {
        event.preventDefault();
        setErrorMessage("");

        const formData = new FormData(event.currentTarget);

        const email = formData.get("email");
        const password = formData.get("password");

        try {
            const loginData = await NoviAuthenticator(email, password);

            if (!loginData.user.roles.includes("partner")) {
                setErrorMessage("Alleen partners kunnen hier inloggen.");
                return;
            }

            login(loginData);
            navigate("/partner/dashboard");

        } catch (error) {
            console.error("Partner inloggen mislukt:", error);

            setErrorMessage(
                "Inloggen mislukt. Controleer je e-mailadres en wachtwoord."
            );
        }
    }


    return (
        <div className="partner-login-page">

            <section className="partner-login-page-left">

                <p className="partner-login-label">
                    NEWTOYOU PARTNER PORTAL
                </p>

                <p className="partner-login-usp-story-title">
                    MINDER RETOUREN.<br />
                    SLIMMERE LOGISTIEK.<br />
                    MEER IMPACT.
                </p>

                <p className="partner-login-usp-story-description">
                    Beheer jouw webshopkoppeling, bekijk bestellingen
                    <br /> en geef retouren direct een tweede kans.
                </p>

                <ul className="partner-login-usp">
                    <li>WEBSHOPINTEGRATIES BEHEREN</li>
                    <li>PRODUCTEN & BESTELLINGEN</li>
                    <li>INZICHT IN JOUW BESPARING</li>
                </ul>

                <p className="partner-login-usp-story-slogan">
                    TRIED ONCE · WILL BE LOVED AGAIN FOREVER
                </p>

            </section>


            <section className="partner-login-page-right">

                <form
                    className="form"
                    onSubmit={handleSubmit}
                >

                    <p className="form-eyebrow">
                        PARTNER ACCESS
                    </p>

                    <p className="form-title">
                        WELKOM TERUG.
                    </p>

                    <p className="form-description">
                        Log in en ga direct verder naar jouw partnerportaal.
                    </p>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="email"
                        >
                            E-MAILADRES
                        </label>

                        <input
                            className="form-input"
                            type="email"
                            name="email"
                            id="email"
                            placeholder="zakelijk@example.nl"
                            autoComplete="email"
                            required
                        />

                    </div>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="password"
                        >
                            WACHTWOORD
                        </label>

                        <input
                            className="form-input"
                            type="password"
                            name="password"
                            id="password"
                            placeholder="••••••••••••"
                            autoComplete="current-password"
                            required
                        />

                    </div>


                    <button
                        className="form-button"
                        type="submit"
                    >
                        INLOGGEN →
                    </button>

                    {errorMessage && (
                        <p role="alert">
                            {errorMessage}
                        </p>
                    )}


                    <div className="form-divider">

                        <hr className="form-divider-line" />

                        <p className="form-divider-text">
                            OF
                        </p>

                        <hr className="form-divider-line" />

                    </div>


                    <button
                        className="form-button form-button--secondary"
                        type="button"
                        onClick={() => navigate("/partner/register")}
                    >
                        NIEUW PARTNERACCOUNT MAKEN →
                    </button>

                </form>

            </section>

        </div>
    );
}

export default PartnerLoginPage;
