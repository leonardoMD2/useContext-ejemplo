# Repositorio de ejemplo de Context API

### DAM - Clase 19/6

Este repositorio sirve como ejemplo de creación y consumo de contexto en React. Hay dos versiones: la primera podríamos llamarla "clásica" y la segunda extrae la complejidad del contexto a un hook personalizado.

---

## Prop Drilling

El contexto evita tener que pasar props manualmente a través de múltiples componentes intermedios. Cuando una información (funciones, valores, estados, etc.) debe atravesar varios componentes que realmente no la utilizan, estamos ante una situación conocida como **Prop Drilling**.

Podemos pensar el contexto como un envoltorio que rodea nuestra aplicación (o partes de ella) y facilita el acceso a información compartida desde distintos componentes que estén suscriptos al mismo.

![Prop Drilling](image.png)

En este ejemplo podemos ver cómo la información debe viajar desde `App` hasta `Algo`, atravesando el componente `Main`, que en realidad no utiliza esos datos.

---

## Versión clásica

Para crear un contexto necesitamos algunos pasos básicos.

### 1. Crear el contexto

```js
import { createContext } from "react"

export const ColorThemeContext = createContext()
```

La creación del contexto se realiza mediante la función `createContext`, importada desde React. Esto nos permite crear una variable que representará nuestro contexto. Es importante exportarla porque posteriormente necesitaremos utilizarla en otros archivos.

---

### 2. Crear el Provider

Una vez creado el contexto, necesitamos generar el componente que compartirá la información con el resto de la aplicación.

En este caso vamos a compartir un estado llamado `color` junto con su función actualizadora `setColor`.

```js
const [color, setColor] = useState("Claro")

return (
    <ColorThemeContext.Provider value={{ color, setColor }}>
        <Main />
    </ColorThemeContext.Provider>
)
```

La creación del Provider consta de los siguientes elementos:

* El nombre del contexto seguido de `.Provider`.
* La prop `value`, que contiene toda la información que queremos compartir.
* Los componentes que estarán dentro del Provider y podrán acceder al contexto.

**Importante:** el Provider debe envolver aquellas partes de la aplicación que necesiten acceder a la información compartida. Todo componente que quede fuera del Provider no podrá consumir el contexto.

Además, cada vez que cambia un valor dentro del contexto, todos los componentes que consumen ese contexto se vuelven a renderizar para reflejar los cambios.

---

### 3. Consumir el contexto

Una vez creado el contexto y su Provider, es necesario suscribirse al mismo para acceder a la información.

```js
import { useContext } from "react"
import { ColorThemeContext } from "../App"

function Algo() {

    const { color, setColor } = useContext(ColorThemeContext)

    return (
        <div className='algo'>
            <h1>{color}</h1>
        </div>
    )
}
```

En este componente accedemos a la información realizando los siguientes pasos:

A. Importar `useContext`, el hook de React utilizado para consumir contextos.

B. Importar el contexto que creamos anteriormente.

C. Utilizar `useContext()` para desestructurar los valores, funciones o estados que provea el contexto. En este caso, `color` y `setColor`.

A partir de este momento podemos utilizar la información directamente sin necesidad de pasar props por múltiples componentes intermedios.

![Consumo del contexto](image-1.png)

---

## Extra: Hook personalizado

Hay situaciones en las que el componente `App` (u otros componentes principales) comienza a acumular responsabilidades que no le corresponden directamente. Una forma de mantener el código más limpio es separar toda la lógica relacionada con el contexto en un hook personalizado.

El objetivo no es crear un contexto diferente, sino encapsular su lógica para que los componentes consumidores no necesiten conocer detalles de implementación.

---

### Archivo: `userContext.jsx`

Vamos a construir nuestro contexto paso a paso.

#### 1. Crear el contexto

```js
import { createContext, useContext, useState } from "react"

const UserContext = createContext()
```

Al igual que antes, comenzamos creando el contexto que contendrá la información compartida.

---

#### 2. Crear el Provider

Dentro del mismo archivo generamos un componente encargado de proveer la información.

Es importante:

* Utilizar un nombre descriptivo.
* Exportar el componente.
* Recibir la prop `children`, que representa cualquier componente React que quede envuelto por el Provider.

```js
export function UserContextProvider({ children }) {

    const [user, setUser] = useState("Invitado")

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}
```

En este caso compartimos el estado `user` y la función `setUser`.

El Provider envuelve a `children`, permitiendo que cualquier componente dentro de ese árbol tenga acceso al contexto.

---

#### 3. Crear un hook personalizado para consumir el contexto

Para simplificar aún más el consumo del contexto, podemos crear un hook personalizado.

```js
export function useUserContext() {
    return useContext(UserContext)
}
```

De esta manera centralizamos la lógica de acceso al contexto en un único lugar.

---

### Utilizar el Provider en la aplicación

Una vez creado el Provider, debemos envolver nuestra aplicación con él.

```jsx
import { UserContextProvider } from "./hooks/userContext"

function App() {
    return (
        <UserContextProvider>
            <Main />
        </UserContextProvider>
    )
}
```

A partir de este momento, todos los componentes que se encuentren dentro de `UserContextProvider` podrán acceder a la información compartida.

---

### Consumir el contexto mediante el hook personalizado

```js
import { useUserContext } from "../hooks/userContext"

function Algo() {

    const { user, setUser } = useUserContext()

    return (
        <div className='algo'>
            <h1>{user}</h1>
        </div>
    )
}
```

Como puede observarse, el consumo resulta más simple y legible que utilizar `useContext()` directamente en cada componente.

---

## Conclusión

El uso de Context API permite compartir información entre componentes sin necesidad de recurrir al Prop Drilling.

La implementación clásica utiliza directamente `useContext()` en cada componente consumidor, mientras que la versión con hook personalizado encapsula la lógica de acceso al contexto, mejorando la organización y mantenibilidad del código.

A medida que las aplicaciones crecen, separar el contexto en archivos específicos y consumirlo mediante hooks personalizados suele ser una práctica recomendada para mantener una estructura más limpia y escalable.
