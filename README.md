# ruta-paisa-planificador

* **Archivo:** `README.md`

```markdown
# ruta-paisa-planificador

Estación base del planificador de red **Ruta Paisa**, modelando la jerarquía de líneas, estaciones y servicios como un árbol general con recorridos recursivos en Node.js.

## Estructura
- `src/NodoArbol.js`: clase `NodoArbol` con `valor`, `hijos` y `agregarHijo(nodo)`.
- `src/redRutaPaisa.js`: construcción del árbol piloto (`Red Ruta Paisa`, líneas A, B y K, 22 apariciones de estaciones y servicios).
- `src/recorridosArbol.js`: funciones recursivas `imprimirArbol`, `contarNodos`, `contarHojas` y `altura`.
- `src/index.js`: ejecución de prueba y reporte de métricas.
- `bitacora.md`: análisis de estaciones compartidas, estructura alternativa y diagrama del árbol.

## Ejecución
```bash
npm start
```

## mc-4.6-d1

# ruta-paisa-planificador (v0.1)

Planificador de red **Ruta Paisa** en Node.js: jerarquía de red como árbol general (`NodoArbol`) e índice consultable por código de torniquete basado en Árbol Binario de Búsqueda (`ArbolBusqueda`).

## Cómo ejecutarlo
```bash
npm start                     # Estación base (árbol general)
node src/indiceEstaciones.js  # Búsquedas y prueba de duplicados
node src/recorridosIndice.js  # Inorden, preorden, postorden y métricas
node src/indice.js            # Reporte v0.1 (mínimo, máximo, rango y listado)
node src/degeneracion.js      # Experimento de inserción ascendente
```

### Consultas soportadas por el índice

- Búsqueda por código (buscar(codigo)): devuelve estación y número de comparaciones (o null).

- Mínimo y máximo (minimo(), maximo()): primera y última estación por código sin recorrer todo el árbol.

- Consulta por rango (rango(desde, hasta)): estaciones en orden dentro del intervalo con poda de ramas.

- Recorridos (inorden, preorden, postorden): tablero ordenado, exportación/reconstrucción y conteo/liberación