import { NodoArbol } from "../estructuras/NodoArbol.js";

// mc-1.3-d1
const DATOS_RED = [
  {
    linea: "Línea A",
    estaciones: [
      { nombre: "Niquía", codigo: 10 },
      { nombre: "Bello", codigo: 20 },
      { nombre: "Caribe", codigo: 30 },
      { nombre: "Universidad", codigo: 35 },
      { nombre: "Hospital", codigo: 40 },
      { nombre: "Parque Berrío", codigo: 45 },
      { nombre: "San Antonio", codigo: 50, servicios: ["Bicicletas públicas", "Ascensor"] },
      { nombre: "Exposiciones", codigo: 60 },
      { nombre: "Industriales", codigo: 65 },
      { nombre: "Poblado", codigo: 70, servicios: ["Parqueadero"] },
      { nombre: "Itagüí", codigo: 80 },
      { nombre: "La Estrella", codigo: 90 },
    ],
  },
  {
    linea: "Línea B",
    estaciones: [
      { nombre: "San Antonio", codigo: 50, servicios: ["Bicicletas públicas", "Ascensor"] },
      { nombre: "Cisneros", codigo: 52 },
      { nombre: "Suramericana", codigo: 54 },
      { nombre: "Estadio", codigo: 56 },
      { nombre: "Floresta", codigo: 58 },
      { nombre: "San Javier", codigo: 59 },
    ],
  },
  {
    linea: "Línea K",
    estaciones: [
      { nombre: "Caribe", codigo: 30 },
      { nombre: "Acevedo", codigo: 25 },
      { nombre: "Andalucía", codigo: 27 },
      { nombre: "Santo Domingo", codigo: 29 },
    ],
  },
];

export function construirRedRutaPaisa() {
  const raiz = new NodoArbol("Red Ruta Paisa");

  for (const grupo of DATOS_RED) {
    const nodoLinea = new NodoArbol(grupo.linea);
    raiz.agregarHijo(nodoLinea);

    for (const est of grupo.estaciones) {
      const etiqueta = `${est.nombre} (${est.codigo})`;
      const nodoEstacion = new NodoArbol(etiqueta);
      nodoLinea.agregarHijo(nodoEstacion);

      if (Array.isArray(est.servicios)) {
        for (const servicio of est.servicios) {
          nodoEstacion.agregarHijo(new NodoArbol(servicio));
        }
      }
    }
  }

  return raiz;
}