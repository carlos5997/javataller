let persona = {
nombre: "carlos",
edad: 27,
ciudad: "barranquilla"
};
let personaJSON = JSON.stringify(persona);
localStorage.setItem("persona", personaJSON);
let personaRecuperada = JSON.parse(localStorage.getItem("persona"));
console.log(personaRecuperada); 