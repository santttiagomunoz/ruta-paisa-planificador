import { GrafoDirigido } from "../estructuras/GrafoDirigido.js";

// mc-11.4, 11.5, 11.6-d3

export const TAREAS_MANTENIMIENTO = {
  T1: "Cerrar el tramo Caribe–Universidad",
  T2: "Cambiar rieles del tramo",
  T3: "Actualizar el software de señalización",
  T4: "Probar la señalización",
  T5: "Instalar sensores nuevos",
  T6: "Reabrir el tramo",
};

// Plan original (contiene ciclo T3 -> T4 -> T5 -> T3)
export const DEPENDENCIAS_ORIGINALES = [
  ["T1", "T2"],
  ["T5", "T3"],
  ["T2", "T4"],
  ["T3", "T4"],
  ["T4", "T5"],
  ["T4", "T6"],
];

// Plan corregido (DAG sin ciclos)
export const DEPENDENCIAS_CORREGIDAS = [
  ["T1", "T2"],
  ["T2", "T3"],
  ["T3", "T5"],
  ["T2", "T4"],
  ["T5", "T4"],
  ["T4", "T6"],
];

export function construirGrafoMantenimiento(aristas) {
  const grafo = new GrafoDirigido();
  for (const id of Object.keys(TAREAS_MANTENIMIENTO)) {
    grafo.agregarVertice(id);
  }
  for (const [origen, destino] of aristas) {
    grafo.conectarDirigido(origen, destino);
  }
  return grafo;
}

export function ejecutarDiagnosticoMantenimiento() {
  const grafoOriginal = construirGrafoMantenimiento(DEPENDENCIAS_ORIGINALES);
  const cicloOriginal = grafoOriginal.detectarCiclo();

  console.log("=== Diagnóstico plan original ===");
  if (cicloOriginal) {
    console.log("Ciclo detectado:", cicloOriginal.join(" -> "));
  } else {
    console.log("Sin ciclos.");
  }

  const grafoCorregido = construirGrafoMantenimiento(DEPENDENCIAS_CORREGIDAS);
  const cicloCorregido = grafoCorregido.detectarCiclo();
  const orden = grafoCorregido.ordenDeEjecucion();

  console.log("\n=== Diagnóstico plan corregido ===");
  console.log("¿Tiene ciclo?:", Boolean(cicloCorregido));
  console.log("Orden válido de ejecución:", orden);
  if (orden) {
    for (const [idx, id] of orden.entries()) {
      console.log(`  ${idx + 1}. ${id} — ${TAREAS_MANTENIMIENTO[id]}`);
    }
  }
}