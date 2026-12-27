## mc-1.5, 1.6-d1

# Bitácora — Estación base: Red Ruta Paisa

## 1. Problema de estaciones compartidas (`San Antonio` y `Caribe`)
En un **árbol general**, cada nodo hijo tiene exactamente **un padre** (relación jerárquica estricta). Como `San Antonio (50)` pertenece a las líneas **A** y **B**, y `Caribe (30)` pertenece a las líneas **A** y **K**, modelarlas como nodos independientes genera:

- **Duplicación de datos y desincronización:** si un servicio cambia (por ejemplo, mantenimiento de un ascensor o nuevo horario), hay que actualizar varias copias y el riesgo de inconsistencia aumenta.
- **Métricas infladas:** `contarNodos` y `contarHojas` contabilizan apariciones en el árbol, no estaciones físicas únicas de la red.
- **Ambigüedad de identidad:** el árbol no expresa nativamente que dos ramas apuntan a la misma estación física.

### Estructura alternativa recomendada
Un **grafo** (específicamente un **grafo dirigido etiquetado / multigrafo** o modelo relacional/normalizado con catálogo de estaciones + aristas por línea). En un grafo, `San Antonio` y `Caribe` existen como **un único vértice** (o entidad) conectado a múltiples líneas/aristas, evitando duplicación y representando transferencias de forma natural.

## 2. Árbol de la red y terminología
- **Raíz (nivel 0):** `Red Ruta Paisa`.
- **Nodos internos (niveles 1 y 2):** las 3 líneas (`Línea A`, `Línea B`, `Línea K` en nivel 1) y las estaciones que tienen hijos/servicios (`San Antonio (50)` y `Poblado (70)` en nivel 2).
- **Hojas:** estaciones sin servicios (en niveles 2 o 3) y los nodos de servicio (`Bicicletas públicas`, `Ascensor`, `Parqueadero` en nivel 3).
- **Niveles:** `0` (raíz), `1` (líneas), `2` (estaciones / servicios en estaciones sin hijos), `3` (servicios colgados de estaciones).
- **Altura:** `3` (contando aristas desde la raíz `Red Ruta Paisa` hasta un servicio como `Ascensor`: `0 -> 1 -> 2 -> 3`).

```text
Nivel 0 (raíz)
└── Red Ruta Paisa
    ├── Nivel 1: Línea A
    │   ├── Niquía (10) [hoja]
    │   ├── Bello (20) [hoja]
    │   ├── Caribe (30) [hoja]
    │   ├── Universidad (35) [hoja]
    │   ├── Hospital (40) [hoja]
    │   ├── Parque Berrío (45) [hoja]
    │   ├── San Antonio (50) [interno]
    │   │   ├── Bicicletas públicas [hoja, nivel 3]
    │   │   └── Ascensor [hoja, nivel 3]
    │   ├── Exposiciones (60) [hoja]
    │   ├── Industriales (65) [hoja]
    │   ├── Poblado (70) [interno]
    │   │   └── Parqueadero [hoja, nivel 3]
    │   ├── Itagüí (80) [hoja]
    │   └── La Estrella (90) [hoja]
    ├── Nivel 1: Línea B
    │   ├── San Antonio (50) [interno]
    │   │   ├── Bicicletas públicas [hoja, nivel 3]
    │   │   └── Ascensor [hoja, nivel 3]
    │   ├── Cisneros (52) [hoja]
    │   ├── Suramericana (54) [hoja]
    │   ├── Estadio (56) [hoja]
    │   ├── Floresta (58) [hoja]
    │   └── San Javier (59) [hoja]
    └── Nivel 1: Línea K
        ├── Caribe (30) [hoja]
        ├── Acevedo (25) [hoja]
        ├── Andalucía (27) [hoja]
        └── Santo Domingo (29) [hoja]
```

#### nota de conteo
hay 22 apariciones de estaciones (12 + 6 + 4) y 5 nodos de servicio en esta construcción (2 en San Antonio de Línea A + 1 en Poblado + 2 en San Antonio de Línea B). Si solo deseas 3 nodos de servicio en total (uno por instancia física), omite los servicios en la copia de San Antonio de Línea B.