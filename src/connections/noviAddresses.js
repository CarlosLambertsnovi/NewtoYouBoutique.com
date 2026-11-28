import axios from "axios";

export async function getAddresses(token){

    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/addresses",

            {  headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Adressen ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );
        throw error;
    }
}



export async function getAddressesById(addressId, token) {

    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/addresses/${addressId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Adressen ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createAddresses(token, AddressesData) {

    try {
        const result = await axios.post(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/addresses`,
            AddressesData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Adressen ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function updateAddresses(addressId, token, AddressesData) {

    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/addresses/${addressId}`,
            AddressesData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Adres bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function deleteAddresses(addressId, token) {

    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/addresses/${addressId}`,

            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Adres verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function getAddressesByCustomerId(customerId, token) {

    const addresses = await getAddresses(token);

    const customerAddresses = addresses.filter(
        (address) => Number(address.customerId) === Number(customerId)
    );

    return customerAddresses;
}