import React from 'react'
import { useContext } from 'react'
import { userContext } from '../App'
import { colorTheme } from '../App'
import { UserContext } from '../hooks/userContext'


function Algo() {

    const { user, setUser } = UserContext()

    return (
        <div className='algo'>
            <h1>{user}</h1>
        </div>
    )
}

export default Algo