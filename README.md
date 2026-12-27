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

## mc-8.7-d2

# ruta-paisa-planificador (v0.2)

Planificador de viajes de la red **Ruta Paisa** en Node.js que integra:
- **Árbol general (`NodoArbol`)** para la jerarquía de líneas, estaciones y servicios.
- **Árbol binario de búsqueda (`ArbolBusqueda`)** como índice consultable por código de torniquete.
- **Grafo no dirigido etiquetado (`Grafo`)** con DFS recursivo/iterativo, componentes conectados, estaciones críticas y BFS con reconstrucción de ruta más corta y transbordos.

## Uso del planificador v0.2
```bash
# Viaje estándar (ej. Niquía -> San Javier)
node src/planificador.js 10 59

# Viaje con estación cerrada (ej. Santo Domingo -> Poblado sin Estadio)
node src/planificador.js 29 70 --cerradas 56

# Múltiples estaciones cerradas
node src/planificador.js 10 59 --cerradas 56,40

# Otros scripst de la semana

npm start                     # Estación 1: árbol general
node src/indiceEstaciones.js  # Estación 2: ABB y comparaciones
node src/recorridosIndice.js  # Estación 3: inorden, preorden, postorden y métricas
node src/indice.js            # Estación 4 (v0.1): mínimo, máximo, rango y listado
node src/degeneracion.js      # Estación 4: árbol degenerado
node src/red.js               # Estación 5: grafo y transbordos
node src/exploracion.js       # Estación 6: DFS, componentes y estaciones críticas
node src/rutasBfs.js          # Estación 7: BFS, cierres y casos borde