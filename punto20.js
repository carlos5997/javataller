let productos = [
  { id: 1, nombre: "Queso", precio: 10000 },
  { id: 2, nombre: "Carne", precio: 13000 },
  { id: 3, nombre: "Huevos", precio: 19000 },
  { id: 4, nombre: "Panela", precio: 4000 },
  { id: 5, nombre: "Plátanos", precio: 3000 }
];

let carrito = [];

function agregarAlCarrito(id) {
  let p = productos.find(x => x.id === id);
  if (!p) return console.log("No existe.");
  if (carrito.some(x => x.id === id)) return console.log("Ya está en el carrito.");
  carrito.push(p);
  console.log("Agregado:", p.nombre);
}

function mostrarCarrito() {
  if (!carrito.length) return console.log("🛒 Carrito vacío.");
  let total = carrito.reduce((t, x) => t + x.precio, 0);
  carrito.forEach(x => console.log(`- ${x.nombre} ($${x.precio})`));
  console.log("💰 Total: $" + total);
}

// Ejemplo
agregarAlCarrito(1);
agregarAlCarrito(3);
agregarAlCarrito(1);
mostrarCarrito();