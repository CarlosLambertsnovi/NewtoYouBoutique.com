import "./accountPersonalDetails.css";
import "../../../styles/forms.css";


import { useContext, useEffect, useState} from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../../../context/userContext.jsx";
import {
    getCustomerByUserId,
    updateCustomerById
} from "../../../connections/noviCustomers.js";



function AccountPersonalDetails() {

    const {
        register: registerPersonalDetails,
        handleSubmit: handleSubmitPersonalDetails,
        reset: resetPersonalDetails,
        formState: { errors: personalDetailsErrors },
    } = useForm();


    const {user,token} = useContext(UserContext);
    const[customer, setCustomer] = useState(null);



    useEffect(() => {
        async function fetchCustomer() {
            try {
                const customerData = await getCustomerByUserId(
                    user.id,
                    token
                );

                setCustomer(customerData);

                resetPersonalDetails(customerData);

            } catch (error) {
                console.error("Customer ophalen mislukt:", error);
            }
        }

        if (user?.id && token) {
            fetchCustomer();
        }

    }, [user?.id, token, resetPersonalDetails]);


    async function onSubmitCustomerPersonalDetails(data) {
        try {
            const updatedCustomer = await updateCustomerById(
                customer.id,
                data,
                token
            );

            console.log("Customer bijgewerkt:", updatedCustomer);

        } catch (error) {
            console.error("Customer bijwerken mislukt:", error);
        }
    }



    return (
        <>
            <p className="account-subtitle">
                PERSOONLIJKE GEGEVENS
            </p>

            <p className="account-description">
                BEHEER JE PROFIEL EN INLOGGEGEVENS
            </p>


            <div className="account-customer-section">

                <form
                    className="form"
                    onSubmit={handleSubmitPersonalDetails(onSubmitCustomerPersonalDetails)}
                >

                    <div className="form-row">

                        <div className="form-field">

                            <label className="form-label" htmlFor="contactFirstName">
                                Voornaam
                            </label>

                            <input
                                className="form-input"
                                id="contactFirstName"
                                type="text"
                                {...registerPersonalDetails("contactFirstName", {
                                    required: true
                                })}
                            />

                            {personalDetailsErrors.contactFirstName && (
                                <span className="form-error">
                                    Voornaam is verplicht
                                </span>
                            )}

                        </div>


                        <div className="form-field">

                            <label className="form-label" htmlFor="contactLastName">
                                Achternaam
                            </label>

                            <input
                                className="form-input"
                                id="contactLastName"
                                type="text"
                                {...registerPersonalDetails("contactLastName", {
                                    required: true
                                })}
                            />

                            {personalDetailsErrors.contactLastName && (
                                <span className="form-error">
                                    Achternaam is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <div className="form-row">

                        <div className="form-field">

                            <label className="form-label" htmlFor="contactEmail">
                                E-mailadres
                            </label>

                            <input
                                className="form-input"
                                id="contactEmail"
                                type="email"
                                {...registerPersonalDetails("contactEmail", {
                                    required: true
                                })}
                            />

                            {personalDetailsErrors.contactEmail && (
                                <span className="form-error">
                                    E-mailadres is verplicht
                                </span>
                            )}

                        </div>


                        <div className="form-field">

                            <label className="form-label" htmlFor="contactPhone">
                                Telefoonnummer
                            </label>

                            <input
                                className="form-input"
                                id="contactPhone"
                                type="tel"
                                {...registerPersonalDetails("contactPhone", {
                                    required: true
                                })}
                            />

                            {personalDetailsErrors.contactPhone && (
                                <span className="form-error">
                                    Telefoonnummer is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <div className="form-row">

                        <div className="form-field">

                            <label className="form-label" htmlFor="contactBirthdate">
                                Geboortedatum
                            </label>

                            <input
                                className="form-input"
                                id="contactBirthdate"
                                type="date"
                                {...registerPersonalDetails("contactBirthdate", {
                                    required: true
                                })}
                            />

                            {personalDetailsErrors.contactBirthdate && (
                                <span className="form-error">
                                    Geboortedatum is verplicht
                                </span>
                            )}

                        </div>


                        <div className="form-field">

                            <label className="form-label" htmlFor="preferredLanguage">
                                Voorkeurstaal
                            </label>

                            <select
                                className="form-select"
                                id="preferredLanguage"
                                {...registerPersonalDetails("preferredLanguage", {
                                    required: true
                                })}
                            >
                                <option value="">
                                    Selecteer een taal
                                </option>

                                <option value="nl">
                                    Nederlands
                                </option>

                                <option value="en">
                                    Engels
                                </option>
                            </select>

                            {personalDetailsErrors.preferredLanguage && (
                                <span className="form-error">
                                    Voorkeurstaal is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <button
                        className="form-button form-button--fit"
                        type="submit"
                    >
                        GEGEVENS OPSLAAN
                    </button>

                </form>

            </div>





        </>
    );
}

export default AccountPersonalDetails;