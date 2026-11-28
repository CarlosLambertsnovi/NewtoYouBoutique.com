import axios from "axios";

export async function NoviAuthenticator(email, password) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/login",
            {
                email: email,
                password: password
            },
            {
                params: {
                    projectId: "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        return result.data;

    } catch (error) {
        console.error("NoviAuthenticator Error:", error.message);

        throw error;


    }
}


