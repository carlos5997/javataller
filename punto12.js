const axios = require("axios");
let url = ("https://jsonplaceholder.typicode.com/todos");

let data = {
    nombre:"CARLOS",
    nombre2: "MARIO",
    edad: 27
}

let config ={
    Headers:{
        Authorization:"hola medallo"
    }
}

axios.post(url, data,config).then(Response => {
    let persona = Response.data
    console.log("mi nombre es",persona.nombre,"mi segundo nombre es", persona.nombre2, "y tengo", persona.edad, "edad")
})