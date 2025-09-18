

const usuario ={
     nombre: "CARLOS",
     CEDULA: "101725376"
 }
 let copiausuario = {...usuario}
copiausuario.web = "CARLOS.COM"
 console.log(usuario)
 console.log(copiausuario)
// //
//rest 
function promediofinal(...numerosinfinitos) {
  if (numerosinfinitos.length === 0) {
  }
  let suma = numerosinfinitos.reduce((acumulador, valor) => acumulador + valor,);
  let promedio = suma / numerosinfinitos.length;
  return promedio;
}
console.log(promediofinal(20, 100, 60));     
           
