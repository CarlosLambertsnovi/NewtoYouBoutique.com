
import "./partnerRegistrationPage.css";
import "../../styles/forms.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { NoviAuthenticator } from "../../connections/noviAuthenticator.js";
import { createUser } from "../../connections/noviUsers.js";
import { createPartner } from "../../connections/noviPartners.js";


function PartnerRegistrationPage() {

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

            // Stap 1: gebruikersaccount aanmaken
            const createdUser = await createUser({
                email,
                password,
                roles: ["partner"]
            });

            accountCreated = true;

            if (createdUser?.id == null) {
                throw new Error(
                    "Gebruikers-ID ontbreekt in de response."
                );
            }


            // Stap 2: inloggen om een token te ontvangen
            const loginData = await NoviAuthenticator(
                email,
                password
            );

            if (!loginData?.token) {
                throw new Error(
                    "Geen token ontvangen na registratie."
                );
            }


            // Stap 3: partnerprofiel aanmaken
            const partnerData = {

                userId: String(createdUser.id),

                partnerCompanyName: formData.get("companyName").trim(),
                partnerKvkNumber: formData.get("kvkNumber").trim(),
                partnerVatNumber: formData.get("vatNumber").trim(),
                partnerWebsiteUrl: formData.get("websiteUrl").trim(),

                partnerContactFirstName: formData.get("firstName").trim(),
                partnerContactLastName: formData.get("lastName").trim(),
                partnerEmail: email,
                partnerPhone: formData.get("phone").trim(),

                partnerStreetName: formData.get("streetName").trim(),
                partnerHouseNumber: formData.get("houseNumber").trim(),
                partnerHouseNumberAddition:
                    formData.get("houseNumberAddition").trim(),
                partnerPostalCode: formData.get("postalCode").trim(),
                partnerCity: formData.get("city").trim(),
                partnerCountry: "Nederland",

                partnerStatus: "pending",

                integrationPlatform: "",
                integrationStoreName: "",
                integrationStoreUrl: "",
                integrationConnectionStatus: "disconnected",
                integrationSynchronizationEnabled: false,
                integrationLastSynchronizationAt: "",
                integrationLastSynchronizationStatus: "",
                integrationTotalProducts: 0,
                integrationTotalOrders: 0,

                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };


            const createdPartner = await createPartner(
                partnerData,
                loginData.token
            );

            console.log(
                "Aangemaakt partnerprofiel:",
                createdPartner
            );

            setSuccesMessage(
                "Je partneraccount is succesvol aangemaakt. Je kunt nu inloggen."
            );

        } catch (error) {

            console.error(
                "Partnerregistratie mislukt:",
                error.response?.status,
                error.response?.data ?? error.message
            );

            setErrorMessage(
                accountCreated
                    ? "Je gebruikersaccount is aangemaakt, maar het partnerprofiel kon niet worden voltooid. Maak niet opnieuw een account aan."
                    : "Partneraccount aanmaken mislukt. Probeer het opnieuw."
            );

        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <div className="partner-registration-page">

            <section className="partner-registration-page-left">

                <p className="partner-registration-label">
                    WORD PARTNER VAN NEWTOYOU
                </p>

                <p className="partner-registration-usp-story-title">
                    MINDER RETOUREN.<br />
                    SLIMMERE LOGISTIEK.<br />
                    MEER IMPACT.
                </p>

                <p className="partner-registration-usp-story-description">
                    Koppel jouw webshop aan NewToYou en geef
                    verwachte retouren direct een tweede kans.
                </p>

                <ul className="partner-registration-usp">
                    <li>DIRECTE RETOURVERZENDING</li>
                    <li>MINDER LOGISTIEKE KOSTEN</li>
                    <li>SLIMME WEBSHOPINTEGRATIE</li>
                </ul>

                <p className="partner-registration-usp-story-slogan">
                    TRIED ONCE · WILL BE LOVED AGAIN FOREVER
                </p>

            </section>


            <section className="partner-registration-page-right">

                <form
                    className="form"
                    onSubmit={handleSubmit}
                >

                    <p className="form-eyebrow">
                        PARTNER ACCESS
                    </p>

                    <p className="form-title">
                        WORD PARTNER.
                    </p>

                    <p className="form-description">
                        Registreer jouw bedrijf en maak een
                        partneraccount aan bij NewToYou.
                    </p>


                    <p className="form-eyebrow">
                        BEDRIJFSGEGEVENS
                    </p>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="companyName"
                        >
                            BEDRIJFSNAAM *
                        </label>

                        <input
                            className="form-input"
                            type="text"
                            name="companyName"
                            id="companyName"
                            placeholder="Bedrijfsnaam"
                            required
                        />

                    </div>


                    <div className="form-row">

                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="kvkNumber"
                            >
                                KVK-NUMMER *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="kvkNumber"
                                id="kvkNumber"
                                placeholder="12345678"
                                required
                            />

                        </div>


                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="vatNumber"
                            >
                                BTW-NUMMER *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="vatNumber"
                                id="vatNumber"
                                placeholder="NL123456789B01"
                                required
                            />

                        </div>

                    </div>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="websiteUrl"
                        >
                            WEBSHOP-URL *
                        </label>

                        <input
                            className="form-input"
                            type="url"
                            name="websiteUrl"
                            id="websiteUrl"
                            placeholder="https://www.jouwwebshop.nl"
                            required
                        />

                    </div>


                    <p className="form-eyebrow">
                        CONTACTPERSOON
                    </p>


                    <div className="form-row">

                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="firstName"
                            >
                                VOORNAAM *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="firstName"
                                id="firstName"
                                required
                            />

                        </div>


                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="lastName"
                            >
                                ACHTERNAAM *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="lastName"
                                id="lastName"
                                required
                            />

                        </div>

                    </div>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="phone"
                        >
                            TELEFOONNUMMER *
                        </label>

                        <input
                            className="form-input"
                            type="tel"
                            name="phone"
                            id="phone"
                            required
                        />

                    </div>


                    <p className="form-eyebrow">
                        BEDRIJFSADRES
                    </p>


                    <div className="form-row">

                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="streetName"
                            >
                                STRAATNAAM *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="streetName"
                                id="streetName"
                                required
                            />

                        </div>


                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="houseNumber"
                            >
                                HUISNUMMER *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="houseNumber"
                                id="houseNumber"
                                required
                            />

                        </div>

                    </div>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="houseNumberAddition"
                        >
                            TOEVOEGING
                        </label>

                        <input
                            className="form-input"
                            type="text"
                            name="houseNumberAddition"
                            id="houseNumberAddition"
                        />

                    </div>


                    <div className="form-row">

                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="postalCode"
                            >
                                POSTCODE *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="postalCode"
                                id="postalCode"
                                required
                            />

                        </div>


                        <div className="form-field">

                            <label
                                className="form-label"
                                htmlFor="city"
                            >
                                PLAATS *
                            </label>

                            <input
                                className="form-input"
                                type="text"
                                name="city"
                                id="city"
                                required
                            />

                        </div>

                    </div>


                    <p className="form-eyebrow">
                        INLOGGEGEVENS
                    </p>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="registrationEmail"
                        >
                            ZAKELIJK E-MAILADRES *
                        </label>

                        <input
                            className="form-input"
                            type="email"
                            name="email"
                            id="registrationEmail"
                            required
                        />

                    </div>


                    <div className="form-field">

                        <label
                            className="form-label"
                            htmlFor="registrationPassword"
                        >
                            WACHTWOORD *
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


                    <div className="form-checkbox-field">

                        <input
                            className="form-checkbox"
                            type="checkbox"
                            name="acceptTerms"
                            id="acceptTerms"
                            required
                        />

                        <label
                            className="form-label"
                            htmlFor="acceptTerms"
                        >
                            Ik ga akkoord met de voorwaarden
                            en het privacybeleid.
                        </label>

                    </div>


                    <button
                        className="form-button"
                        type="submit"
                        disabled={isSubmitting}
                    >
                        {isSubmitting
                            ? "BEZIG..."
                            : "PARTNERACCOUNT AANMAKEN →"}
                    </button>


                    {errorMessage && (
                        <p role="alert">
                            {errorMessage}
                        </p>
                    )}


                    {succesMessage && (
                        <p role="status">
                            {succesMessage}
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
                        onClick={() => navigate("/partner/login")}
                    >
                        IK HEB AL EEN PARTNERACCOUNT →
                    </button>

                </form>

            </section>

        </div>
    );
}

export default PartnerRegistrationPage;
