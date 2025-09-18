//var: Declaración antigua, tiene alcance de función.
//En este ejemplo, el mensaje es el mismo, así lo declares distinto porque en JS "VAR" VALE LO MISMO
//
var SALUDOS ="HOLA GENTE DE MEDELLÍN";
var pasa = true;
  if(pasa){
    var SALUDOS = ("HOLA GENTE DE BOGOTÁ");
    console.log(SALUDOS);
  }
  console.log(SALUDOS);

  //let: Declaración moderna, tiene alcance de bloque.
  //Aquí sí muestran los mensajes distintos porque LET tiene un ámbito privado y diferencia la declaración de afuera y la de adentro. Trabaja por bloques
  //
  let SALUDOS ="HOLA GENTE DE MEDELLÍN";
let pasa = true;
  if(pasa){
    let SALUDOS = ("HOLA GENTE DE BOGOTÁ");
    console.log(SALUDOS);
  }
  console.log(SALUDOS);

  //const: Igual que let, pero su valor no puede cambiar.
  //Aquí en este ejemplo, cuando intentas correr, el código te lanza un error porque la variable const no deja cambiar su valor ya declarado
  //
  const FechaNacimiento = "27/10/1997";
  FechaNacimiento = "esto es el cambio de la fecha";
  console.log(FechaNacimiento);
