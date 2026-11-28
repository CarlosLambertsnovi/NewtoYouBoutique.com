
import "./customerLoginPage.css";
import "../../styles/forms.css";

import { useContext, useState } from "react";
import { UserContext } from "../../context/userContext.jsx";
import { useNavigate } from "react-router-dom";
import { NoviAuthenticator } from "../../connections/noviAuthenticator.js";


function CustomerLoginPage() {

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

            if (!loginData.user.roles.includes("customer")) {
                setErrorMessage("Alleen klantaccounts kunnen hier inloggen.");
                return;
            }

            login(loginData);
            navigate("/home");

        } catch (error) {
            console.error("Inloggen mislukt:", error);

            setErrorMessage(
                "Inloggen mislukt. Controleer je e-mailadres en wachtwoord."
            );
        }
    }

    return (
        <div className="customer-login-page">

            <section className="customer-login-page-left">

                <p className="customer-login-label">
                    THE RETURN CLUB
                </p>

                <p className="customer-login-usp-story-title">
                    EERDER ERBIJ.<br />
                    SLIMMER GEKOCHT.<br />
                    DIRECT GELIEFD.
                </p>

                <p className="customer-login-usp-story-description">
                    Bekijk je inschrijvingen, ontvang als eerste een seintje en
                    <br /> bestel zodra jouw item beschikbaar komt.
                </p>

                <ul className="customer-login-usp">
                    <li>PERSOONLIJKE INSCHRIJVINGEN</li>
                    <li>BESTELLINGEN & RETOUREN</li>
                    <li>INZICHT IN JOUW BESPARING</li>
                </ul>

                <p className="customer-login-usp-story-slogan">
                    TRIED ONCE · WILL BE LOVED AGAIN FOREVER
                </p>

            </section>


            <section className="customer-login-page-right">

                <form className="form" onSubmit={handleSubmit}>

                    <p className="form-eyebrow">
                        MEMBER ACCESS
                    </p>

                    <p className="form-title">
                        WELKOM TERUG.
                    </p>

                    <p className="form-description">
                        Log in en ga direct verder met jouw clubaccount.
                    </p>

                    <div className="form-field">
                        <label className="form-label" htmlFor="email">
                            E-MAILADRES
                        </label>
                        <input
                            className="form-input"
                            type="email"
                            name="email"
                            id="email"
                            placeholder="newtoyouboutique@example.nl"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="password">
                            WACHTWOORD
                        </label>
                        <input
                            className="form-input"
                            type="password"
                            name="password"
                            id="password"
                            placeholder="••••••••••••"
                            required
                        />
                    </div>

                    <button className="form-button" type="submit">
                        INLOGGEN →
                    </button>

                    {errorMessage && (
                        <p role="alert">{errorMessage}</p>
                    )}

                    <div className="form-divider">
                        <hr className="form-divider-line" />
                        <p className="form-divider-text">OF</p>
                        <hr className="form-divider-line" />
                    </div>

                    <button
                        className="form-button form-button--secondary"
                        type="button"
                        onClick={() => navigate("/register")}
                    >
                        NIEUW ACCOUNT MAKEN →
                    </button>

                </form>

            </section>

        </div>
    );
}

export default CustomerLoginPage;
