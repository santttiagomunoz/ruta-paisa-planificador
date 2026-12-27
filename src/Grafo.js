    // mc-5.1-d2

export class Grafo {
  constructor() {
    this.adyacencia = new Map();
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
}