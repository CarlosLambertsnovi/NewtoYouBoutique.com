import "./AccountPersonalDetails.css";
import { useForm } from "react-hook-form";

function AccountPersonalDetails() {

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm();

    function onSubmit(data) {
        console.log(data);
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
                    className="account-customer-form"
                    onSubmit={handleSubmit(onSubmit)}
                >

                    <div className="account-customer-form-row">

                        <div className="account-customer-form-field">

                            <label htmlFor="firstName">
                                Voornaam
                            </label>

                            <input
                                id="firstName"
                                type="text"
                                {...register("firstName", {
                                    required: true
                                })}
                            />

                            {errors.firstName && (
                                <span className="account-customer-form-error">
                                    Voornaam is verplicht
                                </span>
                            )}

                        </div>


                        <div className="account-customer-form-field">

                            <label htmlFor="lastName">
                                Achternaam
                            </label>

                            <input
                                id="lastName"
                                type="text"
                                {...register("lastName", {
                                    required: true
                                })}
                            />

                            {errors.lastName && (
                                <span className="account-customer-form-error">
                                    Achternaam is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <div className="account-customer-form-row">

                        <div className="account-customer-form-field">

                            <label htmlFor="email">
                                E-mailadres
                            </label>

                            <input
                                id="email"
                                type="email"
                                {...register("email", {
                                    required: true
                                })}
                            />

                            {errors.email && (
                                <span className="account-customer-form-error">
                                    E-mailadres is verplicht
                                </span>
                            )}

                        </div>


                        <div className="account-customer-form-field">

                            <label htmlFor="phoneNumber">
                                Telefoonnummer
                            </label>

                            <input
                                id="phoneNumber"
                                type="tel"
                                {...register("phoneNumber", {
                                    required: true
                                })}
                            />

                            {errors.phoneNumber && (
                                <span className="account-customer-form-error">
                                    Telefoonnummer is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <div className="account-customer-form-row">

                        <div className="account-customer-form-field">

                            <label htmlFor="birthday">
                                Geboortedatum
                            </label>

                            <input
                                id="birthday"
                                type="date"
                                {...register("birthday", {
                                    required: true
                                })}
                            />

                            {errors.birthday && (
                                <span className="account-customer-form-error">
                                    Geboortedatum is verplicht
                                </span>
                            )}

                        </div>


                        <div className="account-customer-form-field">

                            <label htmlFor="language">
                                Voorkeurstaal
                            </label>

                            <select
                                id="language"
                                {...register("language", {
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

                            {errors.language && (
                                <span className="account-customer-form-error">
                                    Voorkeurstaal is verplicht
                                </span>
                            )}

                        </div>

                    </div>


                    <button
                        className="account-customer-form-button"
                        type="submit"
                    >
                        GEGEVENS OPSLAAN
                    </button>

                </form>

            </div>



            <p className="account-subtitle">
                WACHTWOORD WIJZIGEN
            </p>

            <p className="account-description">
                PAS JE HUIDIGE WACHTWOORD AAN
            </p>


            <div className="account-customer-section">

                <form
                    className="account-customer-form"
                    onSubmit={handleSubmit(onSubmit)}
                >

                    <div className="account-customer-form-field">

                        <label htmlFor="currentPassword">
                            Huidig wachtwoord
                        </label>

                        <input
                            id="currentPassword"
                            type="password"
                            {...register("currentPassword", {
                                required: "Huidig wachtwoord is verplicht"
                            })}
                        />

                        {errors.currentPassword && (
                            <span className="account-customer-form-error">
                                {errors.currentPassword.message}
                            </span>
                        )}

                    </div>


                    <div className="account-customer-form-row">

                        <div className="account-customer-form-field">

                            <label htmlFor="newPassword">
                                Nieuw wachtwoord
                            </label>

                            <input
                                id="newPassword"
                                type="password"
                                {...register("newPassword", {
                                    required: "Nieuw wachtwoord is verplicht",

                                    minLength: {
                                        value: 8,
                                        message: "Wachtwoord moet minimaal 8 tekens bevatten"
                                    }
                                })}
                            />

                            {errors.newPassword && (
                                <span className="account-customer-form-error">
                                    {errors.newPassword.message}
                                </span>
                            )}

                        </div>


                        <div className="account-customer-form-field">

                            <label htmlFor="confirmPassword">
                                Herhaal nieuw wachtwoord
                            </label>

                            <input
                                id="confirmPassword"
                                type="password"
                                {...register("confirmPassword", {
                                    required: "Herhaal je nieuwe wachtwoord",

                                    validate: (value) =>
                                        value === watch("newPassword") ||
                                        "Wachtwoorden komen niet overeen"
                                })}
                            />

                            {errors.confirmPassword && (
                                <span className="account-customer-form-error">
                                    {errors.confirmPassword.message}
                                </span>
                            )}

                        </div>

                    </div>


                    <button
                        className="account-customer-form-button"
                        type="submit"
                    >
                        WACHTWOORD OPSLAAN
                    </button>

                </form>

            </div>
        </>
    );
}

export default AccountPersonalDetails;