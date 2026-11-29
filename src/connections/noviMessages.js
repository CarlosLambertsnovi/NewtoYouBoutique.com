import axios from "axios";

export async function getMessages(token) {
    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/messages",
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
            "Berichten ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function getMessageById(messageId, token) {
    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/messages/${messageId}`,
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
            "Bericht ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createMessage(messageData, token) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/messages",
            messageData,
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
            "Bericht aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function updateMessageById(
    messageId,
    messageData,
    token
) {
    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/messages/${messageId}`,
            messageData,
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
            "Bericht bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function deleteMessageById(messageId, token) {
    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/messages/${messageId}`,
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
            "Bericht verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}