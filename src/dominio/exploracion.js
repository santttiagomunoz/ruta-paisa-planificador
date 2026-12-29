import { construirGrafoRed } from "./red.js";
import { construirIndiceEstaciones } from "../indiceEstaciones.js";

const grafo = construirGrafoRed();
const indice = construirIndiceEstaciones();

function nombreEstacion(codigo) {
  const res = indice.buscar(codigo);
  return res ? `${res.estacion} (${codigo})` : `Código ${codigo}`;
}

// mc-6.1, 6.6-d2: Red completa y equivalencia DFS recursivo vs iterativo
const todasEstaciones = [...grafo.adyacencia.keys()];
const dfsRecCompleta = grafo.dfs(29); // Santo Domingo
const dfsIterCompleta = grafo.dfsIterativo(29);
const mismaEquivalencia =
  dfsRecCompleta.size === dfsIterCompleta.size &&
  [...dfsRecCompleta].every((c) => dfsIterCompleta.has(c));

console.log("=== Red completa desde Santo Domingo (29) ===");
console.log("Alcanzables DFS recursivo:", dfsRecCompleta.size);
console.log("Alcanzables DFS iterativo:", dfsIterCompleta.size);
console.log("¿Equivalentes?:", mismaEquivalencia);

// mc-6.4-d2: Cierre de Estadio (56)
const cerradasEstadio = new Set([56]);
const componentesSinEstadio = grafo.componentes(cerradasEstadio);
const componentePrincipal = componentesSinEstadio.reduce((mayor, actual) =>
  actual.length > mayor.length ? actual : mayor,
  []
);
const estacionesAisladas = componentesSinEstadio
  .flat()
  .filter((codigo) => !componentePrincipal.includes(codigo));

console.log("\n=== Cierre de Estadio (56) ===");
console.log("Componentes resultantes:", componentesSinEstadio.length);
console.log(
  "Estaciones aisladas:",
  estacionesAisladas.map(nombreEstacion)
);

// mc-6.5-d2: Estaciones críticas (cierre individual genera >= 2 componentes)
const estacionesCriticas = [];

for (const codigo of todasEstaciones) {
  const cerradas = new Set([codigo]);
  const comps = grafo.componentes(cerradas);
  if (comps.length >= 2) {
    estacionesCriticas.push({
      codigo,
      estacion: nombreEstacion(codigo),
      componentes: comps.length,
      tamanosComponentes: comps.map((c) => c.length),
    });
  }
}

console.log("\n=== Estaciones críticas (parten la red en >= 2 componentes) ===");
console.table(estacionesCriticas);