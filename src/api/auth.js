import axios from "axios"

//metodo para iniciar sesion y que devuelve un token
export const login = async (username, password) => {
    // consumiendo el endpoint de login (DummyJSON)
    const response = await axios.post("https://dummyjson.com/auth/login", {
        //capturamos los datos que necesitamos para el login
        username,
        password
    })

    console.log(response)
}