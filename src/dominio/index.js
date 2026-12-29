import { construirRedRutaPaisa } from "./redRutaPaisa.js";
import {
  imprimirArbol,
  contarNodos,
  contarHojas,
  altura,
} from "./recorridosArbol.js";

// mc-1.4-d1
const red = construirRedRutaPaisa();

console.log("=== Jerarquía Red Ruta Paisa ===");
imprimirArbol(red, 0);

console.log("\n=== Métricas del árbol ===");
console.log("Total de nodos:", contarNodos(red));
console.log("Total de hojas:", contarHojas(red));
console.log("Altura del árbol (en aristas):", altura(red));