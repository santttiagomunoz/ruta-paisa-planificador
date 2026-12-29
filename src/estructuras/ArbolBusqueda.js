// mc-2.2-d1
export class NodoBinario {
  constructor(codigo, estacion, izquierdo = null, derecho = null) {
    this.codigo = codigo;
    this.estacion = estacion;
    this.izquierdo = izquierdo;
    this.derecho = derecho;
  }
}

export class ArbolBusqueda {
  constructor() {
    this.raiz = null;
  }

  /**
   * Inserta una estación por código.
   * Política de repetidos: actualiza `estacion` en el nodo existente y retorna { insertado: false, actualizado: true }.
   */

  // mc-2.3-d1
  insertar(codigo, estacion) {
    if (this.raiz === null) {
      this.raiz = new NodoBinario(codigo, estacion);
      return { insertado: true, actualizado: false };
    }

    let actual = this.raiz;
    while (true) {
      if (codigo === actual.codigo) {
        actual.estacion = estacion;
        return { insertado: false, actualizado: true };
      }

      if (codigo < actual.codigo) {
        if (actual.izquierdo === null) {
          actual.izquierdo = new NodoBinario(codigo, estacion);
          return { insertado: true, actualizado: false };
        }
        actual = actual.izquierdo;
      } else {
        if (actual.derecho === null) {
          actual.derecho = new NodoBinario(codigo, estacion);
          return { insertado: true, actualizado: false };
        }
        actual = actual.derecho;
      }
    }
  }

  /**
   * Busca una estación por código.
   * Retorna { estacion, comparaciones } o null si no existe.
   */

  // mc-2.4-s1
  buscar(codigo) {
    let actual = this.raiz;
    let comparaciones = 0;

    while (actual !== null) {
      comparaciones++;
      if (codigo === actual.codigo) {
        return { estacion: actual.estacion, comparaciones };
      }
      actual = codigo < actual.codigo ? actual.izquierdo : actual.derecho;
    }

    return null;
  }

  // mc-3.1-d1

  inorden(callback, nodo = this.raiz) {
    if (nodo === null) return;
    this.inorden(callback, nodo.izquierdo);
    callback(nodo);
    this.inorden(callback, nodo.derecho);
  }

  preorden(callback, nodo = this.raiz) {
    if (nodo === null) return;
    callback(nodo);
    this.preorden(callback, nodo.izquierdo);
    this.preorden(callback, nodo.derecho);
  }

  postorden(callback, nodo = this.raiz) {
    if (nodo === null) return;
    this.postorden(callback, nodo.izquierdo);
    this.postorden(callback, nodo.derecho);
    callback(nodo);
  }

  // mc-3.6-d1

  altura(nodo = this.raiz) {
    if (nodo === null) return -1; // árbol vacío: -1; hoja: 0 (coincide con profundidad máxima 6)
    const izq = this.altura(nodo.izquierdo);
    const der = this.altura(nodo.derecho);
    return 1 + Math.max(izq, der);
  }

  contarHojas(nodo = this.raiz) {
    if (nodo === null) return 0;
    if (nodo.izquierdo === null && nodo.derecho === null) return 1;
    return this.contarHojas(nodo.izquierdo) + this.contarHojas(nodo.derecho);
  }

  // mc-4.1-d1

  minimo(nodo = this.raiz) {
    if (nodo === null) return null;
    let actual = nodo;
    while (actual.izquierdo !== null) {
      actual = actual.izquierdo;
    }
    return { codigo: actual.codigo, estacion: actual.estacion };
  }

  maximo(nodo = this.raiz) {
    if (nodo === null) return null;
    let actual = nodo;
    while (actual.derecho !== null) {
      actual = actual.derecho;
    }
    return { codigo: actual.codigo, estacion: actual.estacion };
  }

  // mc-4.2-d1

  rango(desde, hasta, nodo = this.raiz, acumulador = []) {
    if (nodo === null) return acumulador;

    // Poda izquierda: solo bajar si puede haber claves >= desde
    if (nodo.codigo > desde) {
      this.rango(desde, hasta, nodo.izquierdo, acumulador);
    }

    if (nodo.codigo >= desde && nodo.codigo <= hasta) {
      acumulador.push({ codigo: nodo.codigo, estacion: nodo.estacion });
    }

    // Poda derecha: solo bajar si puede haber claves <= hasta
    if (nodo.codigo < hasta) {
      this.rango(desde, hasta, nodo.derecho, acumulador);
    }

    return acumulador;
  }
}