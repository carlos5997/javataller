let productos = [
  { id: 1, nombre: "queso" },
  { id: 2, nombre: "carnes" },
  { id: 3, nombre: "huevos" },
  { id: 4, nombre: "panela" },
  { id: 5, nombre: "platanos" }
];

function getProducto(id) {
  return new Promise((POSITIVO, NEGATIVO) => {
    let productoencontrado = productos.find(p => p.id === id);

    if (productoencontrado) {
      POSITIVO(productoencontrado);
    } else {
      NEGATIVO(new Error("Producto no encontrado"));
    }
  });
}
async function buscarProducto(id) {
  try {
    let producto = await getProducto(id);
    console.log("Producto encontrado:", producto);
  } catch (error) {
    console.error("Error: producto no esta en la lista",);
  }
}


buscarProducto(2); 
buscarProducto(10); 