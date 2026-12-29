import { NodoArbol } from "../src/estructuras/NodoArbol.js";
import { ArbolBusqueda } from "../src/estructuras/ArbolBusqueda.js";
import { Grafo } from "../src/estructuras/Grafo.js";
import { GrafoDirigido } from "../src/estructuras/GrafoDirigido.js";
import { construirRedRutaPaisa } from "../src/dominio/redRutaPaisa.js";
import { contarNodos, contarHojas, altura } from "../src/dominio/recorridosArbol.js";
import { construirIndiceEstaciones } from "../src/dominio/indiceEstaciones.js";
import { construirGrafoRed } from "../src/dominio/red.js";
import {
  construirGrafoMantenimiento,
  DEPENDENCIAS_ORIGINALES,
  DEPENDENCIAS_CORREGIDAS,
} from "../src/dominio/mantenimiento.js";
import {
  validacionesDuplicadas,
  montoACorregir,
  VALIDACIONES_EJEMPLO,
} from "../src/retos/duplicados.js";
import { horaPico, POR_MINUTO, estacionesMasUsadas, generarValidaciones } from "../src/retos/demanda.js";

// mc-12.3-d3

const resultados = [];

function probar(nombre, condicion) {
  const ok = Boolean(condicion);
  resultados.push({ prueba: nombre, estado: ok ? "OK" : "FALLA" });
}

// 1. Árbol general
const redArbol = construirRedRutaPaisa();
probar("Árbol general: raíz y nodos > 20", redArbol.valor === "Red Ruta Paisa" && contarNodos(redArbol) >= 22);
probar("Árbol general: borde nodo suelto sin hijos", new NodoArbol("Solo").hijos.length === 0 && altura(new NodoArbol("Solo")) === 0 && contarHojas(new NodoArbol("Solo")) === 1);

// 2. ABB índice
const indice = construirIndiceEstaciones();
probar("ABB: buscar raíz (50) en 1 comparación", indice.buscar(50)?.comparaciones === 1);
probar("ABB: borde código inexistente (33) -> null", indice.buscar(33) === null);
probar("ABB: mínimo (10) y máximo (90)", indice.minimo()?.codigo === 10 && indice.maximo()?.codigo === 90);
probar("ABB: rango zona norte (10..30) incluye 10, 20, 25, 27, 29, 30", indice.rango(10, 30).length === 6);

// 3. Grafo no dirigido + DFS + BFS
const grafo = construirGrafoRed();
probar("Grafo: 20 estaciones y 21 conexiones", grafo.numeroVertices() === 20 && grafo.numeroAristas() === 21);
probar("Grafo: BFS Niquía -> San Javier (7 paradas)", grafo.rutaMasCorta(10, 59).paradas === 7);
probar("Grafo: borde origen === destino (0 paradas)", grafo.rutaMasCorta(50, 50).paradas === 0);
probar("Grafo: borde inalcanzable con Estadio (56) cerrado", grafo.rutaMasCorta(10, 59, new Set([56])).ruta === null);

// 4. Grafo dirigido y mantenimiento
const gOrig = construirGrafoMantenimiento(DEPENDENCIAS_ORIGINALES);
const gCorr = construirGrafoMantenimiento(DEPENDENCIAS_CORREGIDAS);
probar("Mantenimiento: detecta ciclo en plan original", gOrig.tieneCiclo() === true);
probar("Mantenimiento: plan corregido sin ciclo y orden válido", gCorr.tieneCiclo() === false && gCorr.ordenDeEjecucion()?.length === 6);
probar("GrafoDirigido: borde grafo vacío sin ciclos", new GrafoDirigido().tieneCiclo() === false);

// 5. Simulacros I y II
const dups = validacionesDuplicadas(VALIDACIONES_EJEMPLO);
probar("Simulacro I: 2 duplicados y monto $6.000", dups.length === 2 && montoACorregir(VALIDACIONES_EJEMPLO) === 6000);
probar("Simulacro I: borde arreglo vacío", validacionesDuplicadas([]).length === 0 && montoACorregir([]) === 0);

const pico = horaPico(POR_MINUTO, 5);
const top3 = estacionesMasUsadas(generarValidaciones(500), 3);
probar("Simulacro II: hora pico 6:14 con 1630", pico?.inicio === "6:14" && pico?.total === 1630);
probar("Simulacro II: top 3 estaciones", top3.length === 3);

// Edge case extra para Grafo
probar("Grafo: borde estación inexistente", grafo.rutaMasCorta(10, 999).estado === "estacion_inexistente");

console.table(resultados);
const todosOk = resultados.every((r) => r.estado === "OK");
if (!todosOk) {
  process.exitCode = 1;
}