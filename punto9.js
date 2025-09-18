function sumar(a, b) {
return a + b;
}

function restar(a, b) {
return a - b;
}

function multiplicar(a, b) {
return a * b;
}

function operar(a, b, callback) {
return callback(a, b);
}

// Ejemplos de uso
console.log(operar(5, 4, sumar)); 
console.log(operar(10, 5, restar)); 
console.log(operar(7, 7, multiplicar)); 