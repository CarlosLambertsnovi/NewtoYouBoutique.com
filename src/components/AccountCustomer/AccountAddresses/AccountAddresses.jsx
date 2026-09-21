import "./AccountAddresses.css";
import { useForm } from "react-hook-form";

function AccountAddresses() {

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    function onSubmit(data) {
        console.log(data);
    }

    return (
        <>
            <p className="account-subtitle">
                MIJN ADRESSEN
            </p>

            <p className="account-description">
                BEHEER JE BEZORG- EN FACTUURADRESSEN
            </p>


            <div className="account-customer-section">

                <div className="account-customer-address-container">



                    <div className="account-customer-address">

                        <span className="account-customer-address-subtitle">
                            STANDAARD BEZORGADRES
                        </span>

                        <p className="account-customer-address-name">
                            Carlos Lamberts
                        </p>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-street">
                                Keizersgracht
                            </p>

                            <p className="account-customer-address-house-number">
                                184
                            </p>
                        </div>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-postal-code">
                                1016DW
                            </p>

                            <p className="account-customer-address-city">
                                Amsterdam
                            </p>
                        </div>

                        <p className="account-customer-address-country">
                            Netherlands
                        </p>

                    </div>


                    <div className="account-customer-address">

                        <span className="account-customer-address-subtitle">
                            FACTUURADRES
                        </span>

                        <p className="account-customer-address-name">
                            Carlos Lamberts
                        </p>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-street">
                                Keizersgracht
                            </p>

                            <p className="account-customer-address-house-number">
                                184
                            </p>
                        </div>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-postal-code">
                                1016DW
                            </p>

                            <p className="account-customer-address-city">
                                Amsterdam
                            </p>
                        </div>

                        <p className="account-customer-address-country">
                            Netherlands
                        </p>

                    </div>

                </div>

            </div>




            <div className="account-customer-section">

                <div className="account-customer-form-container">




                    <form
                        className="account-customer-form"
                        onSubmit={handleSubmit(onSubmit)}
                    >

                        <p className="account-customer-form-title">
                            Bezorggegevens
                        </p>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryFirstName">
                                    Voornaam
                                </label>

                                <input
                                    id="deliveryFirstName"
                                    type="text"
                                    {...register("deliveryFirstName", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryFirstName && (
                                    <span className="account-customer-form-error">
                                        Voornaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryLastName">
                                    Achternaam
                                </label>

                                <input
                                    id="deliveryLastName"
                                    type="text"
                                    {...register("deliveryLastName", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryLastName && (
                                    <span className="account-customer-form-error">
                                        Achternaam is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryStreetName">
                                    Straatnaam
                                </label>

                                <input
                                    id="deliveryStreetName"
                                    type="text"
                                    {...register("deliveryStreetName", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryStreetName && (
                                    <span className="account-customer-form-error">
                                        Straatnaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryHouseNumber">
                                    Huisnummer
                                </label>

                                <input
                                    id="deliveryHouseNumber"
                                    type="text"
                                    {...register("deliveryHouseNumber", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryHouseNumber && (
                                    <span className="account-customer-form-error">
                                        Huisnummer is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryHouseNumberAddition">
                                    Toevoeging
                                </label>

                                <input
                                    id="deliveryHouseNumberAddition"
                                    type="text"
                                    {...register("deliveryHouseNumberAddition")}
                                />

                            </div>

                        </div>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryPostalCode">
                                    Postcode
                                </label>

                                <input
                                    id="deliveryPostalCode"
                                    type="text"
                                    {...register("deliveryPostalCode", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryPostalCode && (
                                    <span className="account-customer-form-error">
                                        Postcode is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="deliveryCity">
                                    Plaats
                                </label>

                                <input
                                    id="deliveryCity"
                                    type="text"
                                    {...register("deliveryCity", {
                                        required: true
                                    })}
                                />

                                {errors.deliveryCity && (
                                    <span className="account-customer-form-error">
                                        Plaats is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="account-customer-form-field">

                            <label htmlFor="deliveryCountry">
                                Land
                            </label>

                            <input
                                id="deliveryCountry"
                                type="text"
                                {...register("deliveryCountry", {
                                    required: true
                                })}
                            />

                            {errors.deliveryCountry && (
                                <span className="account-customer-form-error">
                                    Land is verplicht
                                </span>
                            )}

                        </div>


                        <button
                            className="account-customer-form-button"
                            type="submit"
                        >
                            BEZORGADRES OPSLAAN
                        </button>

                    </form>




                    <form
                        className="account-customer-form"
                        onSubmit={handleSubmit(onSubmit)}
                    >

                        <p className="account-customer-form-title">
                            Factuurgegevens
                        </p>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceFirstName">
                                    Voornaam
                                </label>

                                <input
                                    id="invoiceFirstName"
                                    type="text"
                                    {...register("invoiceFirstName", {
                                        required: true
                                    })}
                                />

                                {errors.invoiceFirstName && (
                                    <span className="account-customer-form-error">
                                        Voornaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceLastName">
                                    Achternaam
                                </label>

                                <input
                                    id="invoiceLastName"
                                    type="text"
                                    {...register("invoiceLastName", {
                                        required: true
                                    })}
                                />

                                {errors.invoiceLastName && (
                                    <span className="account-customer-form-error">
                                        Achternaam is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceStreetName">
                                    Straatnaam
                                </label>

                                <input
                                    id="invoiceStreetName"
                                    type="text"
                                    {...register("invoiceStreetName", {
                                        required: true
                                    })}
                                />

                                {errors.invoiceStreetName && (
                                    <span className="account-customer-form-error">
                                        Straatnaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceHouseNumber">
                                    Huisnummer
                                </label>

                                <input
                                    id="invoiceHouseNumber"
                                    type="text"
                                    {...register("invoiceHouseNumber", {
                                        required: true
                                    })}
                                />

                                {errors.invoiceHouseNumber && (
                                    <span className="account-customer-form-error">
                                        Huisnummer is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceHouseNumberAddition">
                                    Toevoeging
                                </label>

                                <input
                                    id="invoiceHouseNumberAddition"
                                    type="text"
                                    {...register("invoiceHouseNumberAddition")}
                                />

                            </div>

                        </div>




                        <div className="account-customer-form-row">

                            <div className="account-customer-form-field">

                                <label htmlFor="invoicePostalCode">
                                    Postcode
                                </label>

                                <input
                                    id="invoicePostalCode"
                                    type="text"
                                    {...register("invoicePostalCode", {
                                        required: true
                                    })}
                                />

                                {errors.invoicePostalCode && (
                                    <span className="account-customer-form-error">
                                        Postcode is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="account-customer-form-field">

                                <label htmlFor="invoiceCity">
                                    Plaats
                                </label>

                                <input
                                    id="invoiceCity"
                                    type="text"
                                    {...register("invoiceCity", {
                                        required: true
                                    })}
                                />

                                {errors.invoiceCity && (
                                    <span className="account-customer-form-error">
                                        Plaats is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="account-customer-form-field">

                            <label htmlFor="invoiceCountry">
                                Land
                            </label>

                            <input
                                id="invoiceCountry"
                                type="text"
                                {...register("invoiceCountry", {
                                    required: true
                                })}
                            />

                            {errors.invoiceCountry && (
                                <span className="account-customer-form-error">
                                    Land is verplicht
                                </span>
                            )}

                        </div>


                        <button
                            className="account-customer-form-button"
                            type="submit"
                        >
                            FACTUURADRES OPSLAAN
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default AccountAddresses;