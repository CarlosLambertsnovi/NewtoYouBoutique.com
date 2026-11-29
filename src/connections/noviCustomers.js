import axios from "axios";

export async function getCustomers(token){

    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/customers",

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
            "Gebruikers ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );
        throw error;
    }
}

export async function getCustomerByUserId(userId, token) {
    const customers = await getCustomers(token);

    const customer = customers.find(
        (customer) => Number(customer.userId) === userId
    );

    if (!customer) {
        throw new Error(`Geen customer gevonden voor userId ${userId}`);
    }

    return customer;
}

export async function getCustomerById(customerId, token) {

    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/customers/${customerId}`,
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
            "Klant ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createCustomer(customerData, token) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/customers",
            customerData,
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
            "Klantprofiel aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function updateCustomerById(customerId, customerData, token) {


    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/customers/${customerId}`,
            customerData,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        return result.data;
    } catch (error) {
        console.error(
            "Klant bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function deleteCustomerById(customerId, token) {

    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/customers/${customerId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    projectId: "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        return result.data;
    } catch (error) {
        console.error(
            "Klant verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function getCustomerByEmail(email, token) {
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedEmail) {
        throw new Error("Het ingelogde account heeft geen e-mailadres.");
    }

    const customers = await getCustomers(token);
    const matches = customers.filter(
        (customer) =>
            customer.contactEmail?.trim().toLowerCase() === normalizedEmail
    );

    if (matches.length === 0) {
        throw new Error(`Geen klantprofiel gevonden voor ${normalizedEmail}.`);
    }

    if (matches.length > 1) {
        console.table(
            matches.map((customer) => ({
                customerId: customer.id,
                userId: customer.userId,
                contactEmail: customer.contactEmail,
            }))
        );

        throw new Error(
            `${matches.length} klantprofielen gevonden voor ${normalizedEmail}.`
        );
    }

    return matches[0];}