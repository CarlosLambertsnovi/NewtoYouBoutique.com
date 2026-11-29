import axios from "axios";

export async function getProducts(token){

    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/products",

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
            "producten ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );
        throw error;
    }
}

export async function createProducts(productData, token){

    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/products",
            productData,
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
            "producten aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );
        throw error;
    }
}

