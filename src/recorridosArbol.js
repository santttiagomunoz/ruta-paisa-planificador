// mc-1.4-d1

export function imprimirArbol(nodo, nivel = 0) {
  if (!nodo) return;
  const sangria = "  ".repeat(nivel);
  console.log(`${sangria}- ${nodo.valor}`);

  for (const hijo of nodo.hijos) {
    imprimirArbol(hijo, nivel + 1);
  }
}

export function contarNodos(nodo) {
  if (!nodo) return 0;

  let total = 1;
  for (const hijo of nodo.hijos) {
    total += contarNodos(hijo);
  }
  return total;
}

export function contarHojas(nodo) {
  if (!nodo) return 0;
  if (nodo.hijos.length === 0) return 1;

  let hojas = 0;
  for (const hijo of nodo.hijos) {
    hojas += contarHojas(hijo);
  }
  return hojas;
}

export function altura(nodo) {
  if (!nodo) return 0;
  if (nodo.hijos.length === 0) return 0;

  let maxAlturaHijo = 0;
  for (const hijo of nodo.hijos) {
    const h = altura(hijo);
    if (h > maxAlturaHijo) {
      maxAlturaHijo = h;
    }
  }
  return 1 + maxAlturaHijo;
}