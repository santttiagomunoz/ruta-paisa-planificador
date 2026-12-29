import { construirIndiceEstaciones } from "./indiceEstaciones.js";
import { construirGrafoRed } from "./red.js";
import { ejecutarDiagnosticoMantenimiento } from "./mantenimiento.js";

// mc-12.2-d3

function parsearArgumentos(argv = process.argv.slice(2)) {
  const flags = {
    mantenimiento: argv.includes("--mantenimiento"),
    listado: argv.includes("--listado"),
    criticas: argv.includes("--criticas"),
    rango: null,
    cerradas: new Set(),
    posicionales: [],
  };

  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--rango" && argv[i + 1]) {
      const [desde, hasta] = argv[i + 1].split(",").map(Number);
      if (Number.isInteger(desde) && Number.isInteger(hasta)) {
        flags.rango = { desde, hasta };
      }
      i++;
    } else if (token === "--cerradas" && argv[i + 1]) {
      for (const item of argv[i + 1].split(",")) {
        const code = Number(item.trim());
        if (Number.isInteger(code)) flags.cerradas.add(code);
      }
      i++;
    } else if (!token.startsWith("--")) {
      flags.posicionales.push(token);
    }
  }

  return flags;
}

function nombreEstacion(indice, codigo) {
  const res = indice.buscar(codigo);
  return res ? `${res.estacion} (${codigo})` : `Código ${codigo}`;
}

export function ejecutarPlanificador(argv = process.argv.slice(2)) {
  const flags = parsearArgumentos(argv);

  // 5. Validación del plan de mantenimiento
  if (flags.mantenimiento) {
    ejecutarDiagnosticoMantenimiento();
    return;
  }

  const indice = construirIndiceEstaciones();
  const grafo = construirGrafoRed();

  // 2. Listado ordenado de estaciones (inorden)
  if (flags.listado) {
    const lista = [];
    indice.inorden((nodo) => lista.push({ codigo: nodo.codigo, estacion: nodo.estacion }));
    console.log("=== Listado ordenado de estaciones (inorden) ===");
    console.table(lista);
    return;
  }

  // 3. Consulta por rango de códigos
  if (flags.rango) {
    const { desde, hasta } = flags.rango;
    console.log(`=== Estaciones en rango ${desde}..${hasta} ===`);
    console.table(indice.rango(desde, hasta));
    return;
  }

  // 4. Análisis de estaciones críticas
  if (flags.criticas) {
    const todas = [...grafo.adyacencia.keys()];
    const criticas = [];
    for (const codigo of todas) {
      const comps = grafo.componentes(new Set([codigo]));
      if (comps.length >= 2) {
        criticas.push({
          codigo,
          estacion: nombreEstacion(indice, codigo),
          componentes: comps.length,
        });
      }
    }
    console.log("=== Estaciones críticas ===");
    console.table(criticas);
    return;
  }

  // 1. Consulta de ruta con transbordos y cierres
  const origen = Number(flags.posicionales[0]);
  const destino = Number(flags.posicionales[1]);

  if (!Number.isInteger(origen) || !Number.isInteger(destino)) {
    console.log(
      "Uso: node src/dominio/planificador.js <origen> <destino> [--cerradas 56,40] | --listado | --rango 10,30 | --criticas | --mantenimiento"
    );
    return;
  }

  const infoOrigen = indice.buscar(origen);
  const infoDestino = indice.buscar(destino);

  if (!infoOrigen) {
    console.log(`Error de validación: la estación de origen ${origen} no existe.`);
    return;
  }
  if (!infoDestino) {
    console.log(`Error de validación: la estación de destino ${destino} no existe.`);
    return;
  }

  const resultado = grafo.rutaMasCorta(origen, destino, flags.cerradas);
  console.log("=== Planificador Ruta Paisa v1.0 ===");
  console.log(`Origen:  ${nombreEstacion(indice, origen)}`);
  console.log(`Destino: ${nombreEstacion(indice, destino)}`);

  if (flags.cerradas.size > 0) {
    console.log(
      "Cerradas:",
      [...flags.cerradas].map((c) => nombreEstacion(indice, c)).join(", ")
    );
  }

  if (!resultado.ruta) {
    console.log("Viaje imposible: no existe ruta disponible con las estaciones abiertas.");
    return;
  }

  console.log(`Paradas totales: ${resultado.paradas}`);
  let lineaActual = null;
  let transbordos = 0;

  for (let i = 0; i < resultado.ruta.length - 1; i++) {
    const desde = resultado.ruta[i];
    const hasta = resultado.ruta[i + 1];
    const lineas = grafo.obtenerLineasEntre(desde, hasta);
    const lineaTramo =
      lineaActual && lineas.includes(lineaActual) ? lineaActual : lineas[0] ?? "?";

    if (lineaActual !== null && lineaTramo !== lineaActual) {
      transbordos++;
      console.log(
        `  [TRANSBORDO] En ${nombreEstacion(indice, desde)}: Línea ${lineaActual} -> Línea ${lineaTramo}`
      );
    }
    console.log(
      `  Tramo ${i + 1} [Línea ${lineaTramo}]: ${nombreEstacion(indice, desde)} -> ${nombreEstacion(indice, hasta)}`
    );
    lineaActual = lineaTramo;
  }

  console.log(`Resumen: ${resultado.paradas} paradas | ${transbordos} transbordo(s).`);
}

const esEntradaDirecta = process.argv[1]?.endsWith("planificador.js");
if (esEntradaDirecta) {
  ejecutarPlanificador();
}