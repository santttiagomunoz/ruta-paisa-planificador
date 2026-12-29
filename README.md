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

## mc-12.4-d3
# ruta-paisa-planificador (v1.0)

Planificador integral de la red **Ruta Paisa** en Node.js: jerarquía de red, índice por código de torniquete, grafo no dirigido etiquetado, análisis de cierres, rutas BFS con transbordos, validación de mantenimiento sin ciclos y soluciones de simulacros técnicos.

## Ejecución
```bash
node src/dominio/planificador.js 10 59
node src/dominio/planificador.js 29 70 --cerradas 56
node src/dominio/planificador.js --listado
node src/dominio/planificador.js --rango 10,30
node src/dominio/planificador.js --criticas
node src/dominio/planificador.js --mantenimiento
node pruebas/todo.js

| **Problema** | **Estructura / algoritmo elegido** | **Alternativa descartada** | **Complejidad** | **Justificación** |
|---------------|------------------------------------|----------------------------|-----------------|-------------------|
| Jerarquía de red y servicios | Árbol general (`NodoArbol`) + recursión | Objeto plano sin recursión / lista plana | $O(n)$ | Modela relaciones padre-hijo de profundidad variable con recorridos claros. |
| Índice por código de torniquete | Árbol binario de búsqueda (`ArbolBusqueda`) | Arreglo lineal sin índice | $O(\log n)$ prom. / $O(n)$ deg. | Búsqueda por clave más rápida que $O(n)$; se documenta degradación si entra ordenado. |
| Red con transbordos y cierres | Grafo no dirigido (`Map` + `Set`) + DFS/BFS | Árbol general (duplica estaciones) / matriz $V^2$ | $O(V + E)$ | Elimina duplicación de estaciones compartidas y ahorra memoria en red dispersa. |
| Ruta con menos paradas | BFS con cola, `Set` y `Map` de padres | DFS | $O(V + E)$ | Garantiza el mínimo número de aristas en grafos sin pesos. |
| Detección de duplicados en cobros | `Set` con clave compuesta `tarjeta\|estacion\|hora` | Bucle anidado de pares | $O(n)$ | Reduce comparaciones cuadráticas a tiempo lineal en una pasada. |
| Hora pico (ventana de $k$ min) | Ventana deslizante (*sliding window*) | Suma desde cero en cada ventana | $O(n)$ | Evita recalcular $k$ elementos por cada minuto desplazado. |
| Plan de obras sin ciclos | Grafo dirigido + DFS 3 estados + orden topológico | Orden manual / lista no dirigida | $O(V + E)$ | Detecta ciclos exactos (`T3 -> T4 -> T5 -> T3`) y produce secuencia válida. |
```