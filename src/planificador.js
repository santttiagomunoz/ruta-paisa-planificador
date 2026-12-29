import { construirIndiceEstaciones } from "./indiceEstaciones.js";
import { construirGrafoRed } from "./red.js";

// mc-11.7-d3
import { ejecutarDiagnosticoMantenimiento } from "./mantenimiento.js";
if (process.argv.includes("--mantenimiento")) {
  ejecutarDiagnosticoMantenimiento();
  process.exit(0);
}

// mc-8.1-d2g

function parsearArgumentos(argv = process.argv.slice(2)) {
  const origen = Number(argv[0]);
  const destino = Number(argv[1]);
  const cerradas = new Set();

  const idxCerradas = argv.indexOf("--cerradas");
  if (idxCerradas !== -1 && argv[idxCerradas + 1]) {
    const raw = argv[idxCerradas + 1].split(",");
    for (const item of raw) {
      const code = Number(item.trim());
      if (Number.isInteger(code)) {
        cerradas.add(code);
      }
    }
  }

  return { origen, destino, cerradas };
}

function nombreEstacion(indice, codigo) {
  const res = indice.buscar(codigo);
  return res ? `${res.estacion} (${codigo})` : `Código ${codigo}`;
}

function planificarViaje() {
  const indice = construirIndiceEstaciones();
  const grafo = construirGrafoRed();
  const { origen, destino, cerradas } = parsearArgumentos();

  // Punto 1 y 2: Validación de argumentos y existencia en el ABB
  if (!Number.isInteger(origen) || !Number.isInteger(destino)) {
    console.log("Uso: node src/planificador.js <codigoOrigen> <codigoDestino> [--cerradas 56,40]");
    return;
  }

  const infoOrigen = indice.buscar(origen);
  const infoDestino = indice.buscar(destino);

  if (!infoOrigen) {
    console.log(`Error de validación: la estación de origen con código ${origen} no existe en la red.`);
    return;
  }

  if (!infoDestino) {
    console.log(`Error de validación: la estación de destino con código ${destino} no existe en la red.`);
    return;
  }

  // Punto 3 y 5: Cálculo BFS con posibles estaciones cerradas
  const resultado = grafo.rutaMasCorta(origen, destino, cerradas);

  console.log("=== Planificador Ruta Paisa v0.2 ===");
  console.log(`Origen:  ${infoOrigen.estacion} (${origen})`);
  console.log(`Destino: ${infoDestino.estacion} (${destino})`);

  if (cerradas.size > 0) {
    const listaCerradas = [...cerradas].map((c) => nombreEstacion(indice, c)).join(", ");
    console.log(`Estaciones cerradas: ${listaCerradas}`);
  }

  if (!resultado.ruta) {
    console.log("\nViaje imposible: no existe una ruta disponible con las estaciones abiertas actuales.");
    return;
  }

  const { ruta, paradas } = resultado;
  console.log(`\nParadas totales: ${paradas}`);

  if (paradas === 0) {
    console.log("Ya te encuentras en la estación de destino.");
    return;
  }

  // Punto 4: Detección de transbordos comparando la línea de cada tramo
  console.log("\n--- Itinerario paso a paso ---");
  let lineaActual = null;
  let transbordos = 0;

  for (let i = 0; i < ruta.length - 1; i++) {
    const desde = ruta[i];
    const hasta = ruta[i + 1];
    const lineasDisponibles = grafo.obtenerLineasEntre(desde, hasta);

    // Mantiene la línea actual si continúa disponible en este tramo; si no, toma la primera disponible
    const lineaTramo =
      lineaActual && lineasDisponibles.includes(lineaActual)
        ? lineaActual
        : lineasDisponibles[0] ?? "?";

    if (lineaActual !== null && lineaTramo !== lineaActual) {
      transbordos++;
      console.log(`  [TRANSBORDO] En ${nombreEstacion(indice, desde)}: cambia de Línea ${lineaActual} a Línea ${lineaTramo}`);
    }

    console.log(
      `  Tramo ${i + 1} [Línea ${lineaTramo}]: ${nombreEstacion(indice, desde)} -> ${nombreEstacion(indice, hasta)}`
    );

    lineaActual = lineaTramo;
  }

  console.log(`\nResumen: ${paradas} paradas | ${transbordos} transbordo(s).`);
}

planificarViaje();