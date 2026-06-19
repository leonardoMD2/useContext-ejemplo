import Main from "./components/Main"
import "./App.css"
import { useState } from "react"
import { createContext } from "react"
import { UserContextProvider } from "./hooks/userContext"

export const colorTheme = createContext("")

function App() {

  const [user, setUser] = useState("Leo")
  const [color, setColor] = useState("Claro")

  return (
    <UserContextProvider>
      <div className="app">
        <h1>Context API</h1>
        <colorTheme.Provider value={{ color, setColor }}>
          <Main />
        </colorTheme.Provider>
      </div>
    </UserContextProvider>
  )
}

export default App
