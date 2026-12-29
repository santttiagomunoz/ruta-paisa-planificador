export const POR_MINUTO = [
  120, 135, 150, 180, 210, 260, 310, 340, 330, 300,
  280, 250, 240, 260, 290, 320, 350, 360, 310, 270,
];

const ESTACIONES_RED = [
  { codigo: 10, nombre: "Niquía" },
  { codigo: 20, nombre: "Bello" },
  { codigo: 25, nombre: "Acevedo" },
  { codigo: 27, nombre: "Andalucía" },
  { codigo: 29, nombre: "Santo Domingo" },
  { codigo: 30, nombre: "Caribe" },
  { codigo: 35, nombre: "Universidad" },
  { codigo: 40, nombre: "Hospital" },
  { codigo: 45, nombre: "Parque Berrío" },
  { codigo: 50, nombre: "San Antonio" },
  { codigo: 52, nombre: "Cisneros" },
  { codigo: 54, nombre: "Suramericana" },
  { codigo: 56, nombre: "Estadio" },
  { codigo: 58, nombre: "Floresta" },
  { codigo: 59, nombre: "San Javier" },
  { codigo: 60, nombre: "Exposiciones" },
  { codigo: 65, nombre: "Industriales" },
  { codigo: 70, nombre: "Poblado" },
  { codigo: 80, nombre: "Itagüí" },
  { codigo: 90, nombre: "La Estrella" },
];

/**
 * mc-10.3-d3: Ventana deslizante de tamaño fijo `k` en un solo recorrido O(n).
 * Devuelve el minuto de inicio en formato "6:mm" (desde 6:00) y el total máximo.
 */
export function horaPico(porMinuto, k) {
  if (!Array.isArray(porMinuto) || k <= 0 || porMinuto.length < k) {
    return null;
  }

  let sumaActual = 0;
  for (let i = 0; i < k; i++) {
    sumaActual += porMinuto[i];
  }

  let maxTotal = sumaActual;
  let inicioMinuto = 0;

  for (let i = k; i < porMinuto.length; i++) {
    sumaActual = sumaActual + porMinuto[i] - porMinuto[i - k];
    if (sumaActual > maxTotal) {
      maxTotal = sumaActual;
      inicioMinuto = i - k + 1;
    }
  }

  const formatoHora = `6:${String(inicioMinuto).padStart(2, "0")}`;
  return {
    inicio: formatoHora,
    minutoIndice: inicioMinuto,
    total: maxTotal,
  };
}

/**
 * mc-10.4-d3: Genera `n` validaciones con estaciones al azar de la red.
 */
export function generarValidaciones(cantidad = 50000) {
  const validaciones = new Array(cantidad);
  for (let i = 0; i < cantidad; i++) {
    const est = ESTACIONES_RED[Math.floor(Math.random() * ESTACIONES_RED.length)];
    validaciones[i] = {
      tarjeta: `T-${1000 + (i % 9000)}`,
      estacion: est.codigo,
      nombre: est.nombre,
      hora: `06:${String(i % 60).padStart(2, "0")}`,
      valor: 3000,
    };
  }
  return validaciones;
}

/**
 * mc-10.4-d3: Conteo de frecuencias con Map + ordenamiento de entradas -> O(n + m log m).
 */
export function estacionesMasUsadas(validaciones, k = 3) {
  const conteo = new Map();

  for (const v of validaciones) {
    const clave = v.estacion;
    const actual = conteo.get(clave) ?? {
      estacion: v.estacion,
      nombre: v.nombre ?? `Estación ${v.estacion}`,
      total: 0,
    };
    actual.total += 1;
    conteo.set(clave, actual);
  }

  return [...conteo.values()]
    .sort((a, b) => b.total - a.total)
    .slice(0, Math.max(0, k));
}

/**
 * mc-10.5-d3: Alternativa sin ordenar todas las estaciones (selección parcial / Top-K).
 * Complejidad: O(n + k * m), útil cuando k es muy pequeño respecto a m.
 */
export function estacionesMasUsadasSinOrdenarTotal(validaciones, k = 3) {
  const conteo = new Map();
  for (const v of validaciones) {
    const actual = conteo.get(v.estacion) ?? {
      estacion: v.estacion,
      nombre: v.nombre ?? `Estación ${v.estacion}`,
      total: 0,
    };
    actual.total += 1;
    conteo.set(v.estacion, actual);
  }

  const entradas = [...conteo.values()];
  const usados = new Set();
  const top = [];

  for (let ronda = 0; ronda < Math.min(k, entradas.length); ronda++) {
    let mejor = null;
    for (const item of entradas) {
      if (usados.has(item.estacion)) continue;
      if (!mejor || item.total > mejor.total) {
        mejor = item;
      }
    }
    if (!mejor) break;
    usados.add(mejor.estacion);
    top.push(mejor);
  }

  return top;
}

const esEntradaDirecta = process.argv[1]?.endsWith("demanda.js");
if (esEntradaDirecta) {
  const pico = horaPico(POR_MINUTO, 5);
  console.log("=== Hora pico (k = 5) ===", pico);

  const validaciones50k = generarValidaciones(50000);
  const top3Sort = estacionesMasUsadas(validaciones50k, 3);
  const top3Parcial = estacionesMasUsadasSinOrdenarTotal(validaciones50k, 3);

  console.log("\n=== Top 3 estaciones (Map + sort) ===");
  console.table(top3Sort);
  console.log("Coincide con selección parcial:", JSON.stringify(top3Sort) === JSON.stringify(top3Parcial));
}