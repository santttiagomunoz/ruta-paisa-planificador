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
}