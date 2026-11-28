import "./accountAddresses.css";
import "../../../styles/forms.css";


import { useContext, useEffect, useState} from "react";
import { useForm } from "react-hook-form";
import { UserContext } from "../../../context/userContext.jsx";

import { getCustomerByUserId } from "../../../connections/noviCustomers.js";

import {
    createAddresses,
    getAddressesByCustomerId, updateAddresses
} from "../../../connections/noviAddresses.js";

import AddressPopup from "./addressPopup/addressPopup.jsx";


function AccountAddresses() {

    const {
        register:registerShippingDetails,
        handleSubmit: handleSubmitShippingDetails,
        reset: resetShippingDetails,
        formState: { errors:shippingDetailsErrors },
    } = useForm();


    const {
        register:registerBillingDetails,
        handleSubmit: handleSubmitBillingDetails,
        reset: resetBillingDetails,
        formState: { errors:billingDetailsErrors },
    } = useForm();

    const {user,token} = useContext(UserContext);

    const [customer, setCustomer] = useState(null);
    const [addresses, setAddresses] = useState([]);

    const [isAddressPopupOpen, setIsAddressPopupOpen] = useState(false);
    const [selectedAdressType, setSelectedAdressType] = useState("shipping");

    useEffect(() => {

        async function fetchAddresses() {
            try {
                const customerData = await getCustomerByUserId(user.id, token);

                setCustomer(customerData);

                const addressesData = await getAddressesByCustomerId(
                    customerData.id,
                    token
                );

                setAddresses(addressesData);

                const shippingAddress = addressesData.find(
                    (address) =>
                        address.addressType === "shipping" &&
                        address.isDefault === true
                );

                const billingAddress = addressesData.find(
                    (address) =>
                        address.addressType === "billing" &&
                        address.isDefault === true
                );

                if (shippingAddress) {
                    resetShippingDetails(shippingAddress);
                }

                if (billingAddress) {
                    resetBillingDetails(billingAddress);
                }

            } catch (error) {
                console.error("Adressen ophalen mislukt:", error);
            }
        }

        if (user?.id != null && token) {
            fetchAddresses();
        }

    }, [
        user?.id,
        token,
        resetShippingDetails,
        resetBillingDetails
    ]);


    async function onSubmitShippingDetails(data) {
        if (!customer) return;

        const addressData = {
            ...data,
            customerId: String(customer.id),
            addressType: "shipping",
            addressLabel: "Thuis",
            isDefault: false,
            createdAt: new Date().toISOString()
        };

        try {
            await createAddresses(token, addressData);

            const updatedAddresses = await getAddressesByCustomerId(
                customer.id,
                token
            );

            setAddresses(updatedAddresses);

            console.log("Nieuw bezorgadres toegevoegd");

        } catch (error) {
            console.error("Bezorgadres toevoegen mislukt:", error);
        }
    }

    async function onSubmitBillingDetails(data) {
        if (!customer) return;

        const existingAddress = addresses.find(
            (address) =>
                address.addressType === "billing" &&
                address.isDefault === true
        );

        const addressData = {
            ...data,
            customerId: String(customer.id),
            addressType: "billing",
            addressLabel: "Factuuradres",
            isDefault: true,
            createdAt: existingAddress?.createdAt ?? new Date().toISOString()
        };

        try {
            if (existingAddress) {
                await updateAddresses(
                    existingAddress.id,
                    token,
                    addressData
                );
            } else {
                await createAddresses(token, addressData);
            }

            const updatedAddresses = await getAddressesByCustomerId(
                customer.id,
                token
            );

            setAddresses(updatedAddresses);

            console.log("Factuuradres opgeslagen");

        } catch (error) {
            console.error("Factuuradres opslaan mislukt:", error);
        }
    }


    const defaultShippingAddress = addresses.find(
        (address) =>
            address.addressType === "shipping" &&
            address.isDefault === true
    );

    const defaultBillingAddress = addresses.find(
        (address) =>
            address.addressType === "billing" &&
            address.isDefault === true
    );


    function openAddressPopup(addressType) {
        setSelectedAdressType(addressType);setIsAddressPopupOpen(true);
    }

    function closeAddressPopup() {
        setIsAddressPopupOpen(false);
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
                            {defaultShippingAddress?.firstName} {defaultShippingAddress?.lastName}
                        </p>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-street">
                                {defaultShippingAddress?.street}
                            </p>

                            <p className="account-customer-address-house-number">
                                {defaultShippingAddress?.houseNumber}
                            </p>
                        </div>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-postal-code">
                                {defaultShippingAddress?.postalCode}
                            </p>

                            <p className="account-customer-address-city">
                                {defaultShippingAddress?.city}
                            </p>
                        </div>

                        <p className="account-customer-address-country">
                            {defaultShippingAddress?.country}
                        </p>

                        <button
                            type="button"
                            className="account-customer-shipping-address-button"
                            onClick={() => openAddressPopup("shipping")}
                        >
                            ALLE BEZORGADRESSEN BEKIJKEN →
                        </button>
                    </div>


                    <div className="account-customer-address">

                        <span className="account-customer-address-subtitle">
                            FACTUURADRES
                        </span>

                        <p className="account-customer-address-name">
                            {defaultBillingAddress?.firstName} {defaultBillingAddress?.lastName}
                        </p>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-street">
                                {defaultBillingAddress?.street}
                            </p>

                            <p className="account-customer-address-house-number">
                                {defaultBillingAddress?.houseNumber}
                            </p>
                        </div>

                        <div className="account-customer-address-row">
                            <p className="account-customer-address-postal-code">
                                {defaultBillingAddress?.postalCode}
                            </p>

                            <p className="account-customer-address-city">
                                {defaultBillingAddress?.city}
                            </p>
                        </div>

                        <p className="account-customer-address-country">
                            {defaultBillingAddress?.country}
                        </p>

                        <button
                            type="button"
                            className="account-customer-billing-address-button"
                            onClick={() => openAddressPopup("billing")}
                        >
                            ALLE FACTUURADRESSEN BEKIJKEN →
                        </button>

                    </div>

                </div>

            </div>


            <div className="account-customer-section">

                <div className="account-customer-form-container">


                    <form
                        className="form"
                        onSubmit={handleSubmitShippingDetails(onSubmitShippingDetails,)}
                    >

                        <p className="form-title form-title--small">
                            Bezorggegevens
                        </p>


                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryFirstName">
                                    Voornaam
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryFirstName"
                                    type="text"
                                    {...registerShippingDetails("firstName", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.firstName && (
                                    <span className="form-error">
                                        Voornaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryLastName">
                                    Achternaam
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryLastName"
                                    type="text"
                                    {...registerShippingDetails("lastName", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.LastName && (
                                    <span className="form-error">
                                        Achternaam is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryStreetName">
                                    Straatnaam
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryStreetName"
                                    type="text"
                                    {...registerShippingDetails("street", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.StreetName && (
                                    <span className="form-error">
                                        Straatnaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryHouseNumber">
                                    Huisnummer
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryHouseNumber"
                                    type="text"
                                    {...registerShippingDetails("houseNumber", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.HouseNumber && (
                                    <span className="form-error">
                                        Huisnummer is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryHouseNumberAddition">
                                    Toevoeging
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryHouseNumberAddition"
                                    type="text"
                                    {...registerShippingDetails("houseNumberAddition")}

                                />

                            </div>

                        </div>




                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryPostalCode">
                                    Postcode
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryPostalCode"
                                    type="text"
                                    {...registerShippingDetails("postalCode", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.PostalCode && (
                                    <span className="form-error">
                                        Postcode is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="deliveryCity">
                                    Plaats
                                </label>

                                <input
                                    className="form-input"
                                    id="deliveryCity"
                                    type="text"
                                    {...registerShippingDetails("city", {
                                        required: true
                                    })}
                                />

                                {shippingDetailsErrors.City && (
                                    <span className="form-error">
                                        Plaats is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="form-field">

                            <label className="form-label" htmlFor="deliveryCountry">
                                Land
                            </label>

                            <input
                                className="form-input"
                                id="deliveryCountry"
                                type="text"
                                {...registerShippingDetails("country", {
                                    required: true
                                })}
                            />

                            {shippingDetailsErrors.Country && (
                                <span className="form-error">
                                    Land is verplicht
                                </span>
                            )}

                        </div>


                        <button
                            className="form-button form-button--fit"
                            type="submit"
                        >
                            BEZORGADRES OPSLAAN
                        </button>

                    </form>




                    <form
                        className="form"
                        onSubmit={handleSubmitBillingDetails(onSubmitBillingDetails)}
                    >

                        <p className="form-title form-title--small">
                            Factuurgegevens
                        </p>




                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceFirstName">
                                    Voornaam
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceFirstName"
                                    type="text"
                                    {...registerBillingDetails("firstName", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.FirstName && (
                                    <span className="form-error">
                                        Voornaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceLastName">
                                    Achternaam
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceLastName"
                                    type="text"
                                    {...registerBillingDetails("lastName", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.LastName && (
                                    <span className="form-error">
                                        Achternaam is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceStreetName">
                                    Straatnaam
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceStreetName"
                                    type="text"
                                    {...registerBillingDetails("street", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.StreetName && (
                                    <span className="form-error">
                                        Straatnaam is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceHouseNumber">
                                    Huisnummer
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceHouseNumber"
                                    type="text"
                                    {...registerBillingDetails("houseNumber", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.HouseNumber && (
                                    <span className="form-error">
                                        Huisnummer is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceHouseNumberAddition">
                                    Toevoeging
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceHouseNumberAddition"
                                    type="text"
                                    {...registerBillingDetails("houseNumberAddition")}
                                />

                            </div>

                        </div>




                        <div className="form-row">

                            <div className="form-field">

                                <label className="form-label" htmlFor="invoicePostalCode">
                                    Postcode
                                </label>

                                <input
                                    className="form-input"
                                    id="invoicePostalCode"
                                    type="text"
                                    {...registerBillingDetails("postalCode", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.PostalCode && (
                                    <span className="form-error">
                                        Postcode is verplicht
                                    </span>
                                )}

                            </div>


                            <div className="form-field">

                                <label className="form-label" htmlFor="invoiceCity">
                                    Plaats
                                </label>

                                <input
                                    className="form-input"
                                    id="invoiceCity"
                                    type="text"
                                    {...registerBillingDetails("city", {
                                        required: true
                                    })}
                                />

                                {billingDetailsErrors.City && (
                                    <span className="form-error">
                                        Plaats is verplicht
                                    </span>
                                )}

                            </div>

                        </div>




                        <div className="form-field">

                            <label className="form-label" htmlFor="invoiceCountry">
                                Land
                            </label>

                            <input
                                className="form-input"
                                id="invoiceCountry"
                                type="text"
                                {...registerBillingDetails("country", {
                                    required: true
                                })}
                            />

                            {billingDetailsErrors.Country && (
                                <span className="form-error">
                                    Land is verplicht
                                </span>
                            )}

                        </div>


                        <button
                            className="form-button form-button--fit"
                            type="submit"
                        >
                            FACTUURADRES OPSLAAN
                        </button>

                    </form>

                </div>

            </div>


            {isAddressPopupOpen && (
                <AddressPopup
                    addresses={addresses}
                    addressType={selectedAdressType}
                    onClose={closeAddressPopup}
                />
            )}

        </>
    );
}

export default AccountAddresses;