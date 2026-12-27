import { construirGrafoRed } from "./red.js";
import { construirIndiceEstaciones } from "./indiceEstaciones.js";

// mc-7.4, 7.5, 7.6-d2

const grafo = construirGrafoRed();
const indice = construirIndiceEstaciones();

function formatearRuta(resultado) {
  if (!resultado.ruta) {
    return `${resultado.estado} (ruta: null)`;
  }
  return resultado.ruta
    .map((codigo) => {
      const info = indice.buscar(codigo);
      return info ? `${info.estacion} (${codigo})` : `${codigo}`;
    })
    .join(" -> ");
}

function caminoDfs(inicio, destino, cerradas = new Set()) {
  const visitados = new Set();
  const camino = [];

  function explorar(actual) {
    if (cerradas.has(actual) || visitados.has(actual)) return false;
    visitados.add(actual);
    camino.push(actual);

    if (actual === destino) return true;

    for (const vecino of grafo.vecinos(actual)) {
      if (explorar(vecino)) return true;
    }

    camino.pop();
    return false;
  }

  return explorar(inicio) ? camino : null;
}

// Punto 4: Rutas en red completa
const r1 = grafo.rutaMasCorta(10, 59); // Niquía -> San Javier
const r2 = grafo.rutaMasCorta(29, 70); // Santo Domingo -> Poblado
const r3 = grafo.rutaMasCorta(90, 58); // La Estrella -> Floresta
const dfsNiquiaSanJavier = caminoDfs(10, 59);

console.log("=== Rutas más cortas (BFS - red completa) ===");
console.log("Niquía -> San Javier:", r1.paradas, "paradas |", formatearRuta(r1));
console.log("DFS Niquía -> San Javier:", dfsNiquiaSanJavier ? dfsNiquiaSanJavier.length - 1 : null, "paradas |", dfsNiquiaSanJavier?.join(" -> "));
console.log("Santo Domingo -> Poblado:", r2.paradas, "paradas |", formatearRuta(r2));
console.log("La Estrella -> Floresta:", r3.paradas, "paradas |", formatearRuta(r3));

// Punto 5: Cierre de Estadio (56)
const cerradasEstadio = new Set([56]);
const r2Cerrado = grafo.rutaMasCorta(29, 70, cerradasEstadio);
const r1Cerrado = grafo.rutaMasCorta(10, 59, cerradasEstadio);

console.log("\n=== Con Estadio (56) cerrada ===");
console.log("Santo Domingo -> Poblado:", r2Cerrado.paradas, "paradas |", formatearRuta(r2Cerrado));
console.log("Niquía -> San Javier:", formatearRuta(r1Cerrado));

// Punto 6: Casos borde
console.log("\n=== Casos borde ===");
console.log("Origen === destino (50 -> 50):", grafo.rutaMasCorta(50, 50));
console.log("Estación inexistente (10 -> 999):", grafo.rutaMasCorta(10, 999));
console.log("Destino inalcanzable (10 -> 59 con 56 cerrado):", grafo.rutaMasCorta(10, 59, cerradasEstadio));