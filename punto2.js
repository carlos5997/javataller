function NombreUsuario(usuario) {
  return `El usuario ${usuario.nombre} tiene el rol de ${usuario.rol}.`;
}
let usuariofinal = { nombre: "Ana", rol: "administrador" };
console.log(NombreUsuario(usuariofinal));
