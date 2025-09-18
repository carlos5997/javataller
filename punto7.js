let productos = [
  { producto1: "Mouse", varlor: 70000 },
  { producto2: "Teclado", varlor: 40000 },
  { producto3: "Monitor", varlor: 15000 }
];

productos.sort((a, b) => a.varlor - b.varlor);

console.log(productos);