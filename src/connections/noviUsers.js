import axios from "axios";

export async function getUsers(){
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQG5ld3RveW91Lm5sIiwicHJvamVjdElkIjoiNjVhMGRkMmQtYTU4NS00YTMyLTg1YjAtZWI4MGU2MWVkMjMxIiwidXNlcklkIjowLCJyb2xlIjoiYWRtaW4iLCJleHAiOjE3OTI0NDQ2MTEsImlzcyI6Ik5vdmlEeW5hbWljQXBpIiwiYXVkIjoiTm92aUZyb250ZW5kIn0.LY5bdJHLlYEUzTU4yqQMzXvZIwxVk2KwctYpRoYeXbg";
    try {
        const result = await axios.get(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/users",

            {headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    projectId: "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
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
    }
}

export async function getUserById(userId) {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImFkbWluQG5ld3RveW91Lm5sIiwicHJvamVjdElkIjoiNjVhMGRkMmQtYTU4NS00YTMyLTg1YjAtZWI4MGU2MWVkMjMxIiwidXNlcklkIjowLCJyb2xlIjoiYWRtaW4iLCJleHAiOjE3OTI0NDQ2MTEsImlzcyI6Ik5vdmlEeW5hbWljQXBpIiwiYXVkIjoiTm92aUZyb250ZW5kIn0.LY5bdJHLlYEUzTU4yqQMzXvZIwxVk2KwctYpRoYeXbg";

    try {
        const result = await axios.get(
            `https://novi-backend-api-wgsgz.ondigitalocean.app/api/users/${userId}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                },
                params: {
                    projectId: "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        console.log(result.data);
        return result.data;
    } catch (error) {
        console.error(
            "Gebruiker ophalen mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}

export async function createUser(userData) {
    try {
        const result = await axios.post(
            "https://novi-backend-api-wgsgz.ondigitalocean.app/api/users",
            userData,
            {
                headers: {
                    "novi-education-project-id":
                        "65a0dd2d-a585-4a32-85b0-eb80e61ed231"
                }
            }
        );

        return result.data;
    } catch (error) {
        console.error(
            "Gebruiker aanmaken mislukt:",
            error.response?.status,
            error.response?.data ?? error.message
        );

        throw error;
    }
}



