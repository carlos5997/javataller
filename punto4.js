const curso = {
  titulo: "JavaScript",
  duracion: 40,
  temas: ["Funciones", "Objetos", "Asincronía"]
};
const { titulo, duracion, temas} = curso;
const {temas : [tema1,tema2,tema3] } = curso;
console.log(` el curso  de ${titulo}, tiene una duracion de  ${duracion}, minutos y el primer tema son las ${tema1}`);