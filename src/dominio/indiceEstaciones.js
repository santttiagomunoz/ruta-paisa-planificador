import { ArbolBusqueda } from "../estructuras/ArbolBusqueda.js";

export const ESTACIONES_ORDEN = [
  [50, "San Antonio"],
  [30, "Caribe"],
  [70, "Poblado"],
  [20, "Bello"],
  [40, "Hospital"],
  [60, "Exposiciones"],
  [80, "Itagüí"],
  [10, "Niquía"],
  [25, "Acevedo"],
  [35, "Universidad"],
  [45, "Parque Berrío"],
  [52, "Cisneros"],
  [56, "Estadio"],
  [65, "Industriales"],
  [90, "La Estrella"],
  [27, "Andalucía"],
  [29, "Santo Domingo"],
  [54, "Suramericana"],
  [58, "Floresta"],
  [59, "San Javier"],
];

export function construirIndiceEstaciones() {
  const indice = new ArbolBusqueda();
  for (const [codigo, estacion] of ESTACIONES_ORDEN) {
    indice.insertar(codigo, estacion);
  }
  return indice;
}

const indice = construirIndiceEstaciones();

const consultas = [50, 59, 10, 40, 33];
const resultados = consultas.map((codigo) => {
  const res = indice.buscar(codigo);
  return {
    codigo,
    estacion: res ? res.estacion : null,
    comparaciones: res ? res.comparaciones : 4,
  };
});

console.log("=== Búsquedas en ABB de estaciones ===");
console.table(resultados);

// Verificación explícita de duplicado (política documentada)
const duplicado = indice.insertar(50, "San Antonio (actualizado)");
console.log("Prueba código repetido (50):", duplicado, indice.buscar(50));