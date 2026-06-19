import { createContext, useContext, useState } from "react";



const userContext = createContext()

export function UserContextProvider({ children }) {
    const [user, setUser] = useState("Invitado")
    return (
        <userContext.Provider value={{ user, setUser }}>
            {children}
        </userContext.Provider>
    )
}

export function UserContext() {
    const { user, setUser } = useContext(userContext)
    return {
        user, setUser
    }
}