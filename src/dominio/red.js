import { Grafo } from "../estructuras/Grafo.js";
import { construirIndiceEstaciones } from "./indiceEstaciones.js";

// mc-5.3, 5.4-d2

export const LINEAS_RED = {
  A: [10, 20, 30, 35, 40, 45, 50, 60, 65, 70, 80, 90],
  B: [50, 52, 54, 56, 58, 59],
  K: [30, 25, 27, 29],
  T: [40, 56, 65],
};

export function construirGrafoRed(lineas = LINEAS_RED) {
  const grafo = new Grafo();

  for (const [nombreLinea, estaciones] of Object.entries(lineas)) {
    for (const codigo of estaciones) {
      grafo.agregarEstacion(codigo);
    }
    for (let i = 0; i < estaciones.length - 1; i++) {
      grafo.conectar(estaciones[i], estaciones[i + 1], nombreLinea);
    }
  }

  return grafo;
}

const indice = construirIndiceEstaciones();
const grafo = construirGrafoRed();

const transbordos = [];
for (const codigo of grafo.adyacencia.keys()) {
  const gradoEstacion = grafo.grado(codigo);
  if (gradoEstacion > 2) {
    const info = indice.buscar(codigo);
    transbordos.push({
      codigo,
      nombre: info ? info.estacion : `Código ${codigo}`,
      grado: gradoEstacion,
      vecinos: grafo.vecinos(codigo),
    });
  }
}

console.log("=== Red Ruta Paisa como Grafo ===");
console.log("Número de estaciones (V):", grafo.numeroVertices());
console.log("Número de conexiones (E):", grafo.numeroAristas());
console.log("\n--- Estaciones de transbordo (grado > 2) ---");
console.table(transbordos);