let usuarios = [
  { id: 1, nombre: "brayan" },
  { id: 2, nombre: "Carlos" },
  { id: 3, nombre: "simon" }
];

let usuario = usuarios.find(final => final.id === 2)||{}

console.log(usuario);