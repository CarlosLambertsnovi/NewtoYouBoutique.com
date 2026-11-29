
import axios from "axios";

export async function getPartners(token) {

    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/partners",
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
            "Partners ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}


export async function getPartnerByUserId(userId, token) {

    const partners = await getPartners(token);

    const partner = partners.find(
        (partner) => Number(partner.userId) === Number(userId)
    );

    if (!partner) {
        throw new Error(
            `Geen partner gevonden voor userId ${userId}`
        );
    }

    return partner;
}


export async function getPartnerById(partnerId, token) {

    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/partners/${partnerId}`,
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
            "Partner ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}


export async function createPartner(partnerData, token) {

    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/partners",
            partnerData,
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
            "Partnerprofiel aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}


export async function updatePartnerById(partnerId, partnerData, token) {

    try {
        const result = await axios.put(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/partners/${partnerId}`,
            partnerData,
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
            "Partner bijwerken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}


export async function deletePartnerById(partnerId, token) {

    try {
        const result = await axios.delete(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/partners/${partnerId}`,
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
            "Partner verwijderen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}
