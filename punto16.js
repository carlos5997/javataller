let tareas = [];
function crear(titulo) {
  tareas.push({ id: Date.now(), titulo, estado: "pendiente" });
}

function leer() {
  console.log(tareas);
}

function actualizar(id, datos) {
  let t = tareas.find(x => x.id === id);
  if (t) Object.assign(t, datos);
}

function eliminar(id) {
  tareas = tareas.filter(x => x.id !== id);
}

crear("Estudiar JS");
crear("Hacer ejercicio");
leer();

actualizar(tareas[0].id, { estado: "completada" });
leer();

eliminar(tareas[1].id);
leer();