import  {createContext, useState} from 'react';
import { jwtDecode } from "jwt-decode";


export const UserContext = createContext(null);

function UserProvider ({ children }) {
    const [token, setToken] = useState(
        ()=>localStorage.getItem("token")
    );

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user"))?? null;

        } catch {
            return null;
        }

    });

    function login (loginData){
        const decodedToken = jwtDecode(loginData.token);
        const userData = {
            ...loginData.user,
            id: decodedToken.userId
        };

        console.log("Gebruikers-ID:", userData.id);

        setToken(loginData.token);
        setUser(userData);

        localStorage.setItem("token", loginData.token);
        localStorage.setItem("user", JSON.stringify(userData));

    }

    function logout() {
        setToken(null);
        setUser(null);

        localStorage.removeItem("token");
        localStorage.removeItem("user");
    }





    return(
        <UserContext.Provider value={{ user, token, login, logout }}>
            {children}
        </UserContext.Provider>
    )
}

export default UserProvider;