import axios from "axios";

export async function getSubscriptions(token) {
    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptions",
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
            "Inschrijvingen ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function getSubscriptionById(subscriptionId, token) {
    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptions/${subscriptionId}`,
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
            "Inschrijving ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createSubscription(subscriptionData, token) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptions",
            subscriptionData,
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
            "Inschrijving aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function updateSubscriptionById(
    subscriptionId,
    subscriptionData,
    token
) {
    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptions/${subscriptionId}`,
            subscriptionData,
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
            "Inschrijving bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function deleteSubscriptionById(subscriptionId, token) {
    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptions/${subscriptionId}`,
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
            "Inschrijving verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}