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