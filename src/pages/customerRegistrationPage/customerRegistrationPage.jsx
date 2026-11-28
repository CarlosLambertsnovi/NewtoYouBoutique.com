
import "./customerRegistrationPage.css";
import "../../styles/forms.css";

import { NoviAuthenticator } from "../../connections/noviAuthenticator.js";
import { createUser } from "../../connections/noviUsers.js";
import { createCustomer } from "../../connections/noviCustomers.js";

import { useState } from "react";
import { useNavigate } from "react-router-dom";


function CustomerRegistrationPage() {

    const [errorMessage, setErrorMessage] = useState("");
    const [succesMessage, setSuccesMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const navigate = useNavigate();


    async function handleSubmit(event) {
        event.preventDefault();

        if (isSubmitting) return;

        const formData = new FormData(event.currentTarget);

        const email = formData.get("email").trim();
        const password = formData.get("password");

        setErrorMessage("");
        setSuccesMessage("");
        setIsSubmitting(true);

        let accountCreated = false;

        try {
            const createdUser = await createUser({
                email,
                password,
                roles: ["customer"]
            });

            accountCreated = true;

            if (createdUser?.id == null) {
                throw new Error("Gebruikers-ID ontbreekt in de response.");
            }

            const loginData = await NoviAuthenticator(email, password);

            const newsletter = formData.get("newsletter") === "on";

            const createdCustomer = await createCustomer(
                {
                    userId: String(createdUser.id),
                    contactFirstName: formData.get("firstName").trim(),
                    contactLastName: formData.get("lastName").trim(),
                    contactEmail: email,
                    contactBirthdate: formData.get("birthday"),
                    preferredLanguage: "nl",
                    emailEarlyAccessAlerts: newsletter,
                    emailPersonalSelections: false,
                    emailClubJournal: false,
                    createdAt: new Date().toISOString()
                },
                loginData.token
            );

            console.log("Aangemaakt klantprofiel:", createdCustomer);

            setSuccesMessage(
                "Je account en klantprofiel zijn aangemaakt. Je kunt nu inloggen."
            );

        } catch (error) {
            console.error("Registratie mislukt:", error);

            setErrorMessage(
                accountCreated
                    ? "Je account is aangemaakt, maar je klantprofiel is niet voltooid. Maak niet opnieuw een account aan."
                    : "Account aanmaken mislukt. Probeer het opnieuw."
            );

        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <div className="customer-registration-page">

            <section className="customer-registration-page-left">

                <p className="customer-registration-label">
                    WORD LID VAN DE CLUB
                </p>

                <p className="customer-registration-usp-story-title">
                    EERDER ERBIJ.<br />
                    SLIMMER GEKOCHT.<br />
                    DIRECT GELIEFD.
                </p>

                <p className="customer-registration-usp-story-description">
                    Schrijf je in voor verwachte retouren, ontvang 24 uur eerder toegang
                    <br /> en houd je persoonlijke besparing bij.
                </p>

                <ul className="customer-registration-usp">
                    <li>GRATIS LIDMAATSCHAP</li>
                    <li>GEEN ABONNEMENTSKOSTEN</li>
                    <li>ALLEEN UPDATES DIE JIJ KIEST</li>
                </ul>

                <p className="customer-registration-usp-story-slogan">
                    TRIED ONCE · WILL BE LOVED AGAIN FOREVER
                </p>

            </section>


            <section className="customer-registration-page-right">

                <form className="form" onSubmit={handleSubmit}>

                    <p className="form-eyebrow">
                        MEMBER ACCESS
                    </p>

                    <p className="form-title">
                        WORD LID.
                    </p>

                    <p className="form-description">
                        Maak één account en blijf vooraan bij nieuwe retourdrops.
                    </p>

                    <div className="form-row">

                        <div className="form-field">
                            <label className="form-label" htmlFor="firstName">
                                VOORNAAM
                            </label>
                            <input
                                className="form-input"
                                type="text"
                                name="firstName"
                                id="firstName"
                                placeholder="Voornaam"
                                required
                            />
                        </div>

                        <div className="form-field">
                            <label className="form-label" htmlFor="lastName">
                                ACHTERNAAM
                            </label>
                            <input
                                className="form-input"
                                type="text"
                                name="lastName"
                                id="lastName"
                                placeholder="Achternaam"
                                required
                            />
                        </div>

                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="registrationEmail">
                            E-MAILADRES
                        </label>
                        <input
                            className="form-input"
                            type="email"
                            name="email"
                            id="registrationEmail"
                            placeholder="newtoyouboutique@example.nl"
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="registrationPassword">
                            WACHTWOORD
                        </label>
                        <input
                            className="form-input"
                            type="password"
                            name="password"
                            id="registrationPassword"
                            placeholder="Minimaal 8 tekens"
                            minLength={8}
                            required
                        />
                    </div>

                    <div className="form-field">
                        <label className="form-label" htmlFor="birthday">
                            GEBOORTEDATUM
                        </label>
                        <input
                            className="form-input"
                            type="date"
                            name="birthday"
                            id="birthday"
                            required
                        />
                    </div>

                    <div className="form-checkbox-field">
                        <input
                            className="form-checkbox"
                            type="checkbox"
                            name="acceptTerms"
                            id="acceptTerms"
                            required
                        />
                        <label className="form-label" htmlFor="acceptTerms">
                            Ik ga akkoord met de voorwaarden en het privacybeleid.
                        </label>
                    </div>

                    <div className="form-checkbox-field">
                        <input
                            className="form-checkbox"
                            type="checkbox"
                            name="newsletter"
                            id="newsletter"
                        />
                        <label className="form-label" htmlFor="newsletter">
                            Ja, houd mij op de hoogte van nieuwe retourdrops.
                        </label>
                    </div>

                    <button
                        className="form-button"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "BEZIG..." : "ACCOUNT AANMAKEN →"}
                    </button>

                    {errorMessage && (
                        <p role="alert">{errorMessage}</p>
                    )}

                    {succesMessage && (
                        <p role="status">{succesMessage}</p>
                    )}

                    <div className="form-divider">
                        <hr className="form-divider-line" />
                        <p className="form-divider-text">OF</p>
                        <hr className="form-divider-line" />
                    </div>

                    <button
                        className="form-button form-button--secondary"
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        IK HEB AL EEN ACCOUNT →
                    </button>

                </form>

            </section>

        </div>
    );
}

export default CustomerRegistrationPage;
