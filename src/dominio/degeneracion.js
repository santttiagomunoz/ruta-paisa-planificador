import { ArbolBusqueda } from "./ArbolBusqueda.js";
import { ESTACIONES_ORDEN } from "../indiceEstaciones.js";

// mc-4.4-d1

const estacionesAscendentes = [...ESTACIONES_ORDEN].sort((a, b) => a[0] - b[0]);

const arbolDegenerado = new ArbolBusqueda();
for (const [codigo, estacion] of estacionesAscendentes) {
  arbolDegenerado.insertar(codigo, estacion);
}

const alturaDegenerada = arbolDegenerado.altura();
const nivelesDegenerados = alturaDegenerada + 1; // 20 niveles (0..19)
const consultaSanJavier = arbolDegenerado.buscar(59);
const consultaLaEstrella = arbolDegenerado.buscar(90);

console.log("=== Árbol degenerado (inserción ascendente) ===");
console.log({
  totalNodos: estacionesAscendentes.length,
  alturaEnAristas: alturaDegenerada,
  niveles: nivelesDegenerados,
  buscarSanJavier_59: consultaSanJavier,
  buscarLaEstrella_90: consultaLaEstrella,
});