import axios from "axios"

//metodo para iniciar sesion y que devuelve un token
export const login = async (username, password) => {
    // consumiendo el endpoint de login (DummyJSON)
    const response = await axios.post("https://dummyjson.com/auth/login", {
        //capturamos los datos que necesitamos para el login
        username,
        password
    })

    // Guardamos el token del usuario en una sesion
    sessionStorage.setItem("accessTokenWDFRT", response.data.accessToken)

    return response.data
}


// metodo para obtener el usuario autenticado
export const getProfileUser = async () => {
    const token = sessionStorage.getItem("accessTokenWDFRT")

    // consumiendo el endpoint de login (DummyJSON)
    const response = await axios.get("https://dummyjson.com/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })

    return response.data
}