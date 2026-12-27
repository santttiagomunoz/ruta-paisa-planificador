import { ArbolBusqueda } from "./ArbolBusqueda.js";
import { construirIndiceEstaciones } from "./indiceEstaciones.js";

const original = construirIndiceEstaciones();

// mc-3.3-d1: Inorden -> listado ordenado de 10 a 90
const listadoInorden = [];
original.inorden((nodo) => listadoInorden.push({ codigo: nodo.codigo, estacion: nodo.estacion }));
const codigosInorden = listadoInorden.map((x) => x.codigo);

// mc-3.4-d1: Preorden -> exportar y reconstruir árbol idéntico en forma
const codigosPreorden = [];
const entradasPreorden = [];
original.preorden((nodo) => {
  codigosPreorden.push(nodo.codigo);
  entradasPreorden.push([nodo.codigo, nodo.estacion]);
});

const reconstruido = new ArbolBusqueda();
for (const [codigo, estacion] of entradasPreorden) {
  reconstruido.insertar(codigo, estacion);
}

function mismaForma(a, b) {
  if (a === null && b === null) return true;
  if (a === null || b === null) return false;
  if (a.codigo !== b.codigo) return false;
  return mismaForma(a.izquierdo, b.izquierdo) && mismaForma(a.derecho, b.derecho);
}

// mc-3.5-d1: Postorden -> contar nodos (hijos antes que padre)
const codigosPostorden = [];
let totalNodosPostorden = 0;
original.postorden((nodo) => {
  codigosPostorden.push(nodo.codigo);
  totalNodosPostorden++;
});

// mc-3.6-d1: Altura y hojas vs. mínimo teórico
const alturaReal = original.altura();
const hojasReales = original.contarHojas();
const alturaMinTeorica = Math.floor(Math.log2(totalNodosPostorden));

console.log("Inorden (10..90):", codigosInorden);
console.log("Preorden:", codigosPreorden);
console.log("Postorden:", codigosPostorden);
console.log("Misma forma tras reconstruir desde preorden:", mismaForma(original.raiz, reconstruido.raiz));
console.log("Total nodos (postorden):", totalNodosPostorden);
console.log("Hojas:", hojasReales);
console.log("Altura real:", alturaReal, "| Mínima teórica (log2):", alturaMinTeorica);