/**
 * mc-9.2-d3 (referencia): Detección por fuerza bruta O(n^2) en tiempo, O(n) en espacio.
 */
export function validacionesDuplicadasFuerzaBruta(validaciones) {
  const duplicados = [];

  for (let i = 0; i < validaciones.length; i++) {
    let yaDuplicadoAntes = false;
    for (let k = 0; k < i; k++) {
      if (
        validaciones[k].tarjeta === validaciones[i].tarjeta &&
        validaciones[k].estacion === validaciones[i].estacion &&
        validaciones[k].hora === validaciones[i].hora
      ) {
        yaDuplicadoAntes = true;
        break;
      }
    }
    if (yaDuplicadoAntes) continue;

    for (let j = i + 1; j < validaciones.length; j++) {
      if (
        validaciones[i].tarjeta === validaciones[j].tarjeta &&
        validaciones[i].estacion === validaciones[j].estacion &&
        validaciones[i].hora === validaciones[j].hora
      ) {
        duplicados.push(validaciones[j]);
        break;
      }
    }
  }

  return duplicados;
}

/**
 * mc-9.3-d3: Clave compuesta tarjeta|estacion|hora.
 */
export function claveValidacion(v) {
  return `${v.tarjeta}|${v.estacion}|${v.hora}`;
}

/**
 * mc-9.4-d3: Devuelve los registros duplicados (misma tarjeta, estación y minuto).
 * Complejidad: O(n) en tiempo, O(n) en espacio.
 */
export function validacionesDuplicadas(validaciones) {
  if (!Array.isArray(validaciones) || validaciones.length === 0) {
    return [];
  }

  const vistas = new Set();
  const duplicados = [];

  for (const v of validaciones) {
    const clave = claveValidacion(v);
    if (vistas.has(clave)) {
      duplicados.push(v);
    } else {
      vistas.add(clave);
    }
  }

  return duplicados;
}

/**
 * mc-9.4-d3 Devuelve el monto total cobrado de más (en miles/pesos según v.valor).
 */
export function montoACorregir(validaciones) {
  const duplicados = validacionesDuplicadas(validaciones);
  return duplicados.reduce((acc, v) => acc + Number(v.valor || 0), 0);
}

// --- mc-9.5-d3: Datos de ejemplo y recorrido de verificación ---
export const VALIDACIONES_EJEMPLO = [
  { tarjeta: "T-101", estacion: 50, hora: "07:02", valor: 3000 },
  { tarjeta: "T-205", estacion: 30, hora: "07:02", valor: 3000 },
  { tarjeta: "T-101", estacion: 50, hora: "07:02", valor: 3000 }, // duplicado 1
  { tarjeta: "T-330", estacion: 56, hora: "07:05", valor: 3000 },
  { tarjeta: "T-205", estacion: 30, hora: "07:09", valor: 3000 }, // distinto minuto (NO duplicado)
  { tarjeta: "T-412", estacion: 10, hora: "07:10", valor: 3000 },
  { tarjeta: "T-330", estacion: 56, hora: "07:05", valor: 3000 }, // duplicado 2
  { tarjeta: "T-101", estacion: 60, hora: "07:31", valor: 3000 },
];

const esEntradaDirecta = process.argv[1]?.endsWith("duplicados.js");
if (esEntradaDirecta) {
  const dups = validacionesDuplicadas(VALIDACIONES_EJEMPLO);
  const monto = montoACorregir(VALIDACIONES_EJEMPLO);

  console.log("=== Simulacro I — Validaciones duplicadas ===");
  console.table(dups);
  console.log("Monto a corregir ($):", monto.toLocaleString("es-CO"));
}