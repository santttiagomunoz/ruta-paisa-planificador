import { construirIndiceEstaciones } from "../indiceEstaciones.js";

// mc-4.3-d1

const indice = construirIndiceEstaciones();

const codigosConsulta = [50, 59, 10, 40, 33];
const busquedas = codigosConsulta.map((codigo) => {
  const res = indice.buscar(codigo);
  return {
    codigo,
    estacion: res ? res.estacion : null,
    comparaciones: res ? res.comparaciones : null,
  };
});

const listadoCompleto = [];
indice.inorden((nodo) =>
  listadoCompleto.push({ codigo: nodo.codigo, estacion: nodo.estacion })
);

console.log("=== Ruta Paisa v0.1 — Reporte del índice ===");
console.log("Mínimo:", indice.minimo());
console.log("Máximo:", indice.maximo());

console.log("\n--- Búsquedas por código ---");
console.table(busquedas);

console.log("--- Rango Zona Norte (10 a 30) ---");
console.table(indice.rango(10, 30));

console.log("--- Listado completo (inorden) ---");
console.table(listadoCompleto);