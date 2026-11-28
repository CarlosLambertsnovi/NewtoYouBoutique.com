import axios from "axios";

export async function getSubscriptionItems(token) {
    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptionItems",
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
            "Inschrijfitems ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function getSubscriptionItemById(subscriptionItemId, token) {
    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptionItems/${subscriptionItemId}`,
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
            "Inschrijfitem ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createSubscriptionItem(subscriptionItemData, token) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptionItems",
            subscriptionItemData,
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
            "Inschrijfitem aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function updateSubscriptionItemById(
    subscriptionItemId,
    subscriptionItemData,
    token
) {
    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptionItems/${subscriptionItemId}`,
            subscriptionItemData,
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
            "Inschrijfitem bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function deleteSubscriptionItemById(subscriptionItemId, token) {
    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/subscriptionItems/${subscriptionItemId}`,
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
            "Inschrijfitem verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}