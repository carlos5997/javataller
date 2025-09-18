class Tarea {
  constructor(titulo) {
    this.titulo = titulo;
    this.estado = "pendiente"; 
  }
  toggleEstado() {
    this.estado = this.estado === "pendiente" ? "completada" : "pendiente";
  }
  mostrarInfo() {
    console.log(`${this.titulo} → Estado: ${this.estado}`);
  }
}

let tarea1 = new Tarea("Estudiar JavaScript");
tarea1.mostrarInfo(); 

tarea1.toggleEstado(); 
tarea1.mostrarInfo(); 