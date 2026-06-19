# Repositorio de ejemplo de ContextAPI 
### DAM - Clase 19/6

Este repositorio sirve como ejemplo de creación y consumo de contexto en React. Hay dos versiones, la primera podríamos decirle "clásica" y la segunda extrayendo la complejidad del contexto a un Hook personalizado.

---

## Prop Drilling
El contexto evita el pasaje de valores entre distintos actores en la aplicación. Cuando la información (funciones, valores, etc.) tienen que viajar a través de componentes que realmente no la utilizan, es necesario implementar un contexto.
Podemos pensar el contexto como un envoltorio que rodea nuestra app (o partes de la misma) y el cual facilita el acceso a la información desde distintas partes del proyecto que estén suscriptas al mismo.

![alt text](image.png)

En este ejemplo podemos ver como la información debe viajar desde App hasta Algo atravesando el componente Main que no la utiliza.

---

### Versión clásica
Para crear un contexto necesitamos algunos pasos básicos.
1. En primer lugar, crear el contexto.

```js
    import { createContext } from "react"

    export const colorTheme = createContext()
```
La creación del contexto se da a través del import `createContext` que importamos desde React. Esto nos permite crear una variable que será nuestro contexto. Es importante darle `export` porque luego la necesitaremos en otros archivos.

2. En segundo lugar, tenemos que crear el envoltorio a nuestra aplicación.
En este segundo paso, para tener coherencia, es necesario que creemos las funciones/valores/etc. que querramos compartir a través de la app. En este caso el estado getter y setter del color del sistema

```js
  const [color, setColor] = useState("Claro")
    
return (
    <colorTheme.Provider value={{ color, setColor }}>
          <Main />
    </colorTheme.Provider>
)
```
La creación del componente Provider consta de lo siguiente. Su primera parte es el nombre del contexto que generamos en el punto 1 seguido de `Provider`. Luego, la prop value que va a llevar la información a quienes se suscriban.
_Acuerdense que el provider debe envolver aquellas partes de la app que necesito que reciban la información. Lo que queda por fuera **NO** recibe la data_

3. Por último, una vez creado el contexto con su provider es necesario **suscribirse** al mismo.

```js
import { useContext } from 'react'
import { colorTheme } from '../App'


function Algo() {

    const { color, setColor } = useContext(colorTheme)

    return (
        <div className='algo'>
            <h1>{color}</h1>
        </div>
    )
}
```
En este componente accedemos a la información suscribiendonos de la siguiente forma. 
A_ Importando useContext (hook de react para el consumo del contexto)
B_ Importando el contexto que creamos 
C_ Usando el hook hacemos destructuring sobre los valores/funciones/etc. que provea el contexto, en este caso `color y setColor`

Luego podemos utilizar la información evitando el Prop Drilling

![alt text](image-1.png)

---

## Extra: Hook personalizado
Hay situaciones que se pueden simplificar cuando nuestro componente App (u otro) empieza a cargarse de información que no es estrictamente responsabilidad del mismo, en este caso, el contexto como muchas otras cuestiones se puede separar en un hook personalizado.

Para crear el contexto "personalizado" podemos aplicar la misma lógica que para cualquier otro hook. Revisar la lógica que se implementa y separarla en otro archivo.

_archivo: userContext.jsx_

Vamos a ir por partes. En primer lugar hacemos los imports y creamos el contexto con el nombre que vamos a utilizar.

```js
import { createContext, useContext, useState } from "react";

const userContext = createContext()

```
En segundo lugar, dentro del mismo archivo, procedemos a crear el provider. Es necesario establecer la mayúscula y un nombre descriptivo con el funcionamiento. Esta función es necesario exportarla y recibir `children` como prop. Este children nos permite envolver cualquier componente React.
Además generamos las funciones capaces de modificar el contexto, en este caso `user y setUser`

En el retorno de la función creamos el `Provider` y el value con sus respectivas funciones. Este provider envuelve a `children` que recordemos sería cualquier componente de React en este caso.

```js
export function UserContextProvider({ children }) {
    const [user, setUser] = useState("Invitado")
    return (
        <userContext.Provider value={{ user, setUser }}>
            {children}
        </userContext.Provider>
    )
}
```

Por último, necesitamos generar el consumo del contexto de forma más amena. Para ello, generamos otra función dentro del mismo archivo que sea `UserContext` en la cual hacemos uso del contexto y desestructuramos los valores del mismo para luego retornarlos. Esto simplifica el consumo del contexto

```js
export function UserContext() {
    const { user, setUser } = useContext(userContext)
    return {
        user, setUser
    }
}
```

**Consumo del contexto personalizado** 
```js
import { UserContext } from '../hooks/userContext'

function Algo() {

    const { user, setUser } = UserContext()

    return (
        <div className='algo'>
            <h1>{user}</h1>
        </div>
    )
}
```