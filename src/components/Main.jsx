import Algo from './Algo'

import { useContext } from 'react'
import React from 'react'
import { colorTheme, userContext } from '../App'

function Main() {

    const { color, setColor } = useContext(colorTheme)

    const handleTheme = () => {

        setColor(prevState => {
            if (prevState === "claro") {
                return "oscuro"
            } else {
                return "claro"
            }
        })
        console.log(`Cambiando tema a: ${color === "claro" ? "oscuro" : "claro"}`)
    }

    return (
        <div className='main'>
            Main
            <button onClick={() => handleTheme()}>Cambiar tema</button>
            <Algo />
        </div>
    )
}

export default Main