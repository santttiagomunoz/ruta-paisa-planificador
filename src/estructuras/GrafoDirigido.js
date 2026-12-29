
// mc-11.2, 11.3, 11.4, 11.6-d3 — `GrafoDirigido`, `detectarCiclo()`, `tieneCiclo()` y `ordenDeEjecucion()`

export class GrafoDirigido {
  constructor() {
    this.adyacencia = new Map();
  }

  agregarVertice(vertice) {
    if (!this.adyacencia.has(vertice)) {
      this.adyacencia.set(vertice, new Set());
    }
    return this.adyacencia.get(vertice);
  }

  // Conexión en un solo sentido: origen -> destino
  conectarDirigido(origen, destino) {
    this.agregarVertice(origen);
    this.agregarVertice(destino);
    this.adyacencia.get(origen).add(destino);
  }

  vecinos(vertice) {
    const set = this.adyacencia.get(vertice);
    return set ? [...set] : [];
  }

  /**
   * Tres estados por tarea:
   * 0 = sin visitar (BLANCO)
   * 1 = en proceso (GRIS)
   * 2 = terminada (NEGRO)
   * Devuelve el arreglo de tareas que forman el ciclo (ej. ["T3", "T4", "T5", "T3"]) o null.
   */
  detectarCiclo() {
    const estado = new Map();
    const pilaRuta = [];

    for (const v of this.adyacencia.keys()) {
      estado.set(v, 0);
    }

    const dfs = (actual) => {
      estado.set(actual, 1);
      pilaRuta.push(actual);

      for (const vecino of this.vecinos(actual)) {
        const estadoVecino = estado.get(vecino) ?? 0;

        if (estadoVecino === 1) {
          const idxInicio = pilaRuta.indexOf(vecino);
          return [...pilaRuta.slice(idxInicio), vecino];
        }

        if (estadoVecino === 0) {
          const ciclo = dfs(vecino);
          if (ciclo) return ciclo;
        }
      }

      pilaRuta.pop();
      estado.set(actual, 2);
      return null;
    };

    for (const v of this.adyacencia.keys()) {
      if ((estado.get(v) ?? 0) === 0) {
        const ciclo = dfs(v);
        if (ciclo) return ciclo;
      }
    }

    return null;
  }

  tieneCiclo() {
    return this.detectarCiclo() !== null;
  }

  /**
   * Ordenamiento topológico basado en el orden de finalización de DFS.
   * Si existe ciclo, devuelve null.
   */
  ordenDeEjecucion() {
    if (this.tieneCiclo()) return null;

    const visitados = new Set();
    const postorden = [];

    const dfs = (actual) => {
      visitados.add(actual);
      for (const vecino of this.vecinos(actual)) {
        if (!visitados.has(vecino)) {
          dfs(vecino);
        }
      }
      postorden.push(actual);
    };

    for (const v of this.adyacencia.keys()) {
      if (!visitados.has(v)) {
        dfs(v);
      }
    }

    return postorden.reverse();
  }
}