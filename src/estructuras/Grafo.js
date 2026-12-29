    // mc-5.1-d2

export class Grafo {
  constructor() {
    this.adyacencia = new Map(); 
    this.lineasArista = new Map(); // clave "a-b" -> Set de líneas (ej. "A", "B", "K", "T")
  }

  // mc-8.4-d2
  _claveArista(a, b) {
    return a < b ? `${a}-${b}` : `${b}-${a}`;
  }

  //mc-5.2-d2

  agregarEstacion(codigo) {
    if (!this.adyacencia.has(codigo)) {
      this.adyacencia.set(codigo, new Set());
    }
    return this.adyacencia.get(codigo);
  }

  conectar(a, b) {
    if (a === b) return;
    const vecinosA = this.agregarEstacion(a);
    const vecinosB = this.agregarEstacion(b);
    vecinosA.add(b);
    vecinosB.add(a);
  }

  obtenerLineasEntre(a, b) {
    const clave = this._claveArista(a, b);
    const conjunto = this.lineasArista.get(clave);
    return conjunto ? [...conjunto] : [];
  }

  vecinos(codigo) {
    const conjunto = this.adyacencia.get(codigo);
    return conjunto ? [...conjunto] : [];
  }

  grado(codigo) {
    const conjunto = this.adyacencia.get(codigo);
    return conjunto ? conjunto.size : 0;
  }

  numeroVertices() {
    return this.adyacencia.size;
  }

  numeroAristas() {
    let sumaGrados = 0;
    for (const conjunto of this.adyacencia.values()) {
      sumaGrados += conjunto.size;
    }
    return sumaGrados / 2;
  }

  // mc-6.1-d2

  dfs(inicio, cerradas = new Set()) {
    const visitados = new Set();
    if (!this.adyacencia.has(inicio) || cerradas.has(inicio)) {
      return visitados;
    }

    const explorar = (actual) => {
      visitados.add(actual);
      const vecinosActual = this.adyacencia.get(actual);
      if (!vecinosActual) return;

      for (const vecino of vecinosActual) {
        if (!cerradas.has(vecino) && !visitados.has(vecino)) {
          explorar(vecino);
        }
      }
    };

    explorar(inicio);
    return visitados;
  }

  dfsIterativo(inicio, cerradas = new Set()) {
    const visitados = new Set();
    if (!this.adyacencia.has(inicio) || cerradas.has(inicio)) {
      return visitados;
    }

    const pila = [inicio];
    visitados.add(inicio);

    while (pila.length > 0) {
      const actual = pila.pop();
      const vecinosActual = this.adyacencia.get(actual);
      if (!vecinosActual) continue;

      for (const vecino of vecinosActual) {
        if (!cerradas.has(vecino) && !visitados.has(vecino)) {
          visitados.add(vecino);
          pila.push(vecino);
        }
      }
    }

    return visitados;
  }

  // mc-6.3-d2
  componentes(cerradas = new Set()) {
    const visitadosGlobal = new Set();
    const grupos = [];

    for (const estacion of this.adyacencia.keys()) {
      if (cerradas.has(estacion) || visitadosGlobal.has(estacion)) {
        continue;
      }

      const alcanzables = this.dfs(estacion, cerradas);
      for (const nodo of alcanzables) {
        visitadosGlobal.add(nodo);
      }
      grupos.push([...alcanzables]);
    }

    return grupos;
  }

  // mc-7.1-d2

  rutaMasCorta(origen, destino, cerradas = new Set()) {
    // Caso borde 1: estación inexistente
    if (!this.adyacencia.has(origen) || !this.adyacencia.has(destino)) {
      return {
        ruta: null,
        paradas: null,
        estado: "estacion_inexistente",
      };
    }

    // Caso borde 1b: origen o destino cerrado
    if (cerradas.has(origen) || cerradas.has(destino)) {
      return {
        ruta: null,
        paradas: null,
        estado: "inalcanzable",
      };
    }

    // Caso borde 2: origen igual al destino
    if (origen === destino) {
      return {
        ruta: [origen],
        paradas: 0,
        estado: "ok",
      };
    }

    const visitados = new Set([origen]);
    const padres = new Map();
    const cola = [origen];
    let cabeza = 0; // Evita O(n) de Array.shift()

    while (cabeza < cola.length) {
      const actual = cola[cabeza++];

      if (actual === destino) {
        const ruta = [];
        let cursor = destino;
        while (cursor !== undefined) {
          ruta.push(cursor);
          cursor = padres.get(cursor);
        }
        ruta.reverse();

        return {
          ruta,
          paradas: ruta.length - 1,
          estado: "ok",
        };
      }

      const vecinosActual = this.adyacencia.get(actual);
      if (!vecinosActual) continue;

      for (const vecino of vecinosActual) {
        if (!cerradas.has(vecino) && !visitados.has(vecino)) {
          visitados.add(vecino);
          padres.set(vecino, actual);
          cola.push(vecino);
        }
      }
    }

    // Caso borde 3: destino inalcanzable
    return {
      ruta: null,
      paradas: null,
      estado: "inalcanzable",
    };
  }
}