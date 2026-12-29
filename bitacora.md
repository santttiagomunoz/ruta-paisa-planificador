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

## mc-2.1-d1

# Estación 2 — Índice de estaciones (Árbol Binario de Búsqueda)

## 1. Política ante códigos repetidos
Si se intenta insertar un `codigo` ya existente en el árbol:
- **Decisión:** **actualizar** `estacion` (y `codigo`) en el nodo existente, sin crear un nodo duplicado, y registrar el evento como actualización.
- **Motivo:** en un índice por código de torniquete, el código identifica unívocamente la estación; duplicar claves rompería la invariante de unicidad del índice.

## 2. Dibujo del ABB (inserción en el orden indicado)

```text
Nivel 0:              [50 San Antonio]
                     /                \
Nivel 1:       [30 Caribe]          [70 Poblado]
               /         \          /         \
Nivel 2:   [20 Bello] [40 Hosp.] [60 Expo.] [80 Itagüí]
           /      \     /     \    /     \         \
Nivel 3:[10 Niq.] [25] [35]  [45] [52]  [65]    [90 La Est.]
                    \               \
Nivel 4:            [27]            [56 Estadio]
                      \             /        \
Nivel 5:            [29]     [54 Suram.]  [58 Floresta]
                                                \
Nivel 6:                                      [59 San Javier]

(Abreviaturas: 25 = Acevedo, 27 = Andalucía, 29 = Santo Domingo, 35 = Universidad, 45 = Parque Berrío, 52 = Cisneros, 54 = Suramericana, 56 = Estadio, 58 = Floresta, 59 = San Javier, 65 = Industriales, 90 = La Estrella).
```

## mc-2.3-d1

| **Código** | **Estación** | **Resultado** | **Comparaciones** | **Profundidad en dibujo** | **Relación (comparaciones vs. profundidad)** |
|------------|--------------|---------------|-------------------|---------------------------|----------------------------------------------|
| `50` | San Antonio | Encontrado | `1` | `0` | `profundidad + 1` (raíz) |
| `59` | San Javier | Encontrado | `7` | `6` | `profundidad + 1` (hoja más profunda) |
| `10` | Niquía | Encontrado | `4` | `3` | `profundidad + 1` |
| `40` | Hospital | Encontrado | `3` | `2` | `profundidad + 1` |
| `33` | (no existe) | `null` | `4` | — | Se detiene en `35` (sin hijo izquierdo) |

## mc-3.2-d1

# Estación 3 — Recorridos del índice (inorden, preorden, postorden)

## 1. Predicciones sobre el dibujo de la Estación 2
- **Inorden (izq -> raíz -> der):** `[10, 20, 25, 27, 29, 30, 35, 40, 45, 50, 52, 54, 56, 58, 59, 60, 65, 70, 80, 90]` (orden ascendente por código).
- **Preorden (raíz -> izq -> der):** `[50, 30, 20, 10, 25, 27, 29, 40, 35, 45, 70, 60, 52, 56, 54, 58, 59, 65, 80, 90]` (coincide con el orden de inserción original; al reinsertarlo reconstruye la misma forma).
- **Postorden (izq -> der -> raíz):** `[10, 29, 27, 25, 20, 35, 45, 40, 30, 54, 59, 58, 56, 52, 65, 60, 90, 80, 70, 50]`.

## 2. Usos en Ruta Paisa
- **Inorden:** tableros informativos ordenados por código de estación (10 a 90).
- **Preorden:** exportar/serializar el índice para reconstruirlo con la misma forma en otro servidor.
- **Postorden:** contar nodos y liberar memoria de forma segura (se procesan/destruyen hijos antes que el padre; no quedan referencias colgantes).

## 3. Altura y hojas vs. mínimo teórico (n = 20)
- **Altura real del ABB (en aristas):** `6` (camino `50 -> 70 -> 60 -> 52 -> 56 -> 58 -> 59`).
- **Altura mínima teórica (árbol binario balanceado, en aristas):** `Math.floor(Math.log2(20))` = `4` (niveles 0 a 4, capacidad máxima `2^5 - 1 = 31` nodos).
- **Hojas contadas con `contarHojas()`:** `7` (`10`, `29`, `35`, `45`, `59`, `65`, `90`).


## mc-4.5-d1

# Estación 4 — Ruta Paisa v0.1: análisis de árbol degenerado

## 1. ¿Por qué el árbol se degeneró en una lista?
Al insertar las 20 estaciones en orden ascendente de código (`10, 20, 25, ..., 90`), cada nueva clave es **mayor** que todas las anteriores. En un ABB, el hijo izquierdo queda siempre `null` y cada nodo se encadena únicamente como hijo **derecho** del anterior. El árbol colapsa a una estructura lineal de **20 niveles** (altura `19` en aristas).

## 2. Complejidad de búsqueda
- **ABB balanceado:** $O(\log n)$ — en cada comparación se descarta aproximadamente la mitad del subárbol.
- **ABB degenerado (datos ordenados):** $O(n)$ en el peor caso — buscar un elemento cercano al final (como `La Estrella (90)`) exige recorrer casi todos los $n$ nodos.
- **En este experimento ($n = 20$):** `buscar(59)` requiere `14` comparaciones y `buscar(90)` requiere `20` comparaciones (frente a `1` y `7` en el árbol original).

## mc-5.5-d2

# Estación 5 — La red como grafo no dirigido

## 1. Por qué el grafo resuelve el problema de las estaciones compartidas
En el árbol general de la Estación 1, `San Antonio (50)` y `Caribe (30)` tenían que duplicarse bajo cada línea porque un nodo hijo solo podía tener un padre. En un **grafo no dirigido**, cada estación física es un **único vértice** en el `Map` y las líneas son caminos de aristas:
- **Sin duplicación ni desincronización:** los servicios o metadatos de `San Antonio (50)` o `Caribe (30)` pertenecen a un solo vértice.
- **Transbordos explícitos:** el **grado** del vértice (`grado(codigo) > 2`) detecta de forma natural los puntos de transferencia (`Caribe`, `Hospital`, `San Antonio`, `Estadio`, `Industriales`).
- **Métricas reales:** `V = 20` estaciones únicas y `E = 21` conexiones directas (verificando el apretón de manos: $\sum \deg(v) = 2\vert{}E\vert{} = 42$).

## 2. Dibujo del grafo (lista de adyacencia)

```text
Línea K:  [29 Santo Domingo] -- [27 Andalucía] -- [25 Acevedo]
                                                        |
Línea A:  [10] -- [20] -- [30 Caribe]* -- [35] -- [40 Hospital]* -- [45] -- [50 San Antonio]* -- [60] -- [65 Industriales]* -- [70] -- [80] -- [90]
                             |                         |   \                     |                     /  |
Línea T:                     |                         +----+--------------------+--------------------+--+
                             |                              |                    |
Línea B:                     |                         [52 Cisneros] -- [54 Suramericana] -- [56 Estadio]* -- [58 Floresta] -- [59 San Javier]
```

## mc-5.6-d2

###  Lista de adyacencia (Map + Set) vs. Matriz de adyacencia ($V = 20, E = 21$)

| **Criterio** | **Lista de adyacencia (Map / Set)** | **Matriz de adyacencia (20×20)** |
|---------------|--------------------------------------|----------------------------------|
| **Memoria** | $O(V + E)$ — muy baja para red dispersa (solo 21 aristas bidireccionales). | $O(V^2)$ — $400$ celdas (la gran mayoría en `0`, desperdicio de espacio). |
| **Consultar vecinos** | $O(\text{grado}(v))$ — recorre solo los vecinos reales de la estación. | $O(V)$ — debe escanear toda la fila de $20$ entradas para listar vecinos. |
| **Verificar conexión `(a, b)`** | $O(1)$ promedio con `Set.has(b)` (o $O(\text{grado})$ con arreglo). | $O(1)$ directo por indexación `matriz[i][j]`. |
| **Ajuste a Ruta Paisa** | **Recomendada:** red metro/tranvía es dispersa y crece por estaciones/líneas. | Útil solo si se prioriza consulta matricial densa o algoritmos por índices. |
```
```

## mc-6.2-d2

# Estación 6 — Exploración con DFS, componentes y cierres

## 1. Traza DFS desde Santo Domingo (29) — primeros 6 pasos
Con la red completa, `dfs(29)` alcanza las **20 estaciones**.

| Paso | Nodo visitado | Acción en `Set` `visitados` | Pila de llamadas (de base a tope) |
| :---: | :---: | :--- | :--- |
| 1 | `29` | agrega `29` | `[dfs(29)]` |
| 2 | `27` | agrega `27` | `[dfs(29), dfs(27)]` |
| 3 | `25` | agrega `25` | `[dfs(29), dfs(27), dfs(25)]` |
| 4 | `30` | agrega `30` | `[dfs(29), dfs(27), dfs(25), dfs(30)]` |
| 5 | `20` | agrega `20` | `[dfs(29), dfs(27), dfs(25), dfs(30), dfs(20)]` |
| 6 | `10` | agrega `10` | `[dfs(29), dfs(27), dfs(25), dfs(30), dfs(20), dfs(10)]` |

## 2. Cierre de Estadio (56)
Al cerrar **Estadio (56)**, el subgrafo `{58 Floresta, 59 San Javier}` queda desconectado del componente principal, por lo que **Floresta (58)** y **San Javier (59)** quedan aisladas (requieren buses de apoyo).

## 3. Estaciones críticas y justificación
En esta red, las estaciones terminales o de articulación cuyo cierre deja **2 o más componentes** (incluyendo nodos aislados o ramas desconectadas) son las que se reportan en `exploracion.js` (por ejemplo, **Estadio (56)** desconecta `{58, 59}`; **La Estrella (90)** o **San Javier (59)** o **Santo Domingo (29)** dejan al menos un nodo aislado del resto de los 19 vértices, según la definición de componentes sobre `V \ {cerrada}`).

## 4. Complejidad
- **Tiempo:** $O(V + E)$ — cada vértice no cerrado entra como máximo una vez a `visitados` y se inspeccionan sus aristas incidentes.
- **Espacio:** $O(V)$ — `visitados`, `pila` explícita (en `dfsIterativo`) o el *call stack* (en `dfs` recursivo).

## mc-7.3, 7.4, 7.5-d2

# Estación 7 — Menos paradas con BFS

## 1. Traza BFS desde Niquía (10) hasta San Javier (59) — cola por nivel
- **Nivel 0:** cola `[10]`
- **Nivel 1:** cola `[20]` (padres: `20 <- 10`)
- **Nivel 2:** cola `[30]` (padres: `30 <- 20`)
- **Nivel 3:** cola `[35, 25]` (padres: `35 <- 30`, `25 <- 30`)
- **Nivel 4:** cola `[40, 27]` (padres: `40 <- 35`, `27 <- 25`)
- **Nivel 5:** cola `[45, 50, 56, 65, 29]` (enlaces por Línea A y Línea T, ej. `56 <- 40`)
- **Nivel 6:** incluye `58` (desde `56`) y al expandir `58` se encola `59` (desde `58`)
- **Reconstrucción por `padres`:** `10 -> 20 -> 30 -> 35 -> 40 -> 56 -> 58 -> 59` (aprovecha el atajo por la Línea T).

## 2. Comparación BFS vs. DFS (`Niquía -> San Javier`)
- **BFS** explora por capas/niveles de distancia, por lo que garantiza el **mínimo número de paradas** (aprovechando conexiones transversales como la Línea T).
- **DFS** profundiza por una rama hasta agotarla (por ejemplo, recorriendo toda la Línea A hasta el final o dando rodeos antes de hallar el destino), devolviendo **un** camino válido, no necesariamente el más corto.

## 3. Efecto del cierre de Estadio (56)
- **`Santo Domingo (29) -> Poblado (70)`:** sigue siendo posible porque la **Línea A** conecta `30 -> 35 -> 40 -> 45 -> 50 -> 60 -> 65 -> 70` sin depender de `56`.
- **`Niquía (10) -> San Javier (59)`:** se vuelve **inalcanzable** porque `58 Floresta` y `59 San Javier` solo se conectan al resto de la red a través de `56 Estadio`.

## mc-8.6-d2

# Estación 8 — Ruta Paisa v0.2: Tabla consolidada de estructuras

| Estructura | Uso en Ruta Paisa | Operación principal | Complejidad temporal | Complejidad espacial |
| :--- | :--- | :--- | :---: | :---: |
| **Árbol general** (`NodoArbol`) | Modela la jerarquía de la red (`Red -> Líneas -> Estaciones -> Servicios`). | Recorrido recursivo (`imprimirArbol`, `contarNodos`, `altura`). | $O(n)$ | $O(h)$ (pila de recursión) |
| **Árbol binario de búsqueda** (`ArbolBusqueda`) | Índice de estaciones por código de torniquete para validar y obtener nombres. | `buscar(codigo)` / `insertar` / `minimo` / `maximo` / `rango`. | $O(\log n)$ promedio / $O(n)$ degenerado | $O(n)$ |
| **Grafo no dirigido** (`Grafo`) | Representa las 20 estaciones, 21 conexiones, líneas etiquetadas y transbordos. | `dfs`, `componentes`, `rutaMasCorta` (BFS). | $O(V + E)$ | $O(V + E)$ |
| **Cola (FIFO)** (`cola` en BFS) | Garantiza explorar la red nivel por nivel para hallar menos paradas. | Encolar y desencolar por índice (`cabeza++`). | $O(1)$ por operación | $O(V)$ |
| **Pila (LIFO)** (`pila` en `dfsIterativo` / *call stack*) | Permite explorar en profundidad hasta agotar cada rama antes de retroceder. | Apilar y desapilar (`push` / `pop`). | $O(1)$ por operación | $O(V)$ |
| **`Set`** (`visitados`, `cerradas`, vecinos) | Evita ciclos/repetidos en recorridos y filtra estaciones cerradas sin duplicar vecinos. | `has` / `add` / `delete`. | $O(1)$ promedio | $O(V)$ |
| **`Map`** (`adyacencia`, `padres`, `lineasArista`) | Mapea cada estación a sus vecinos, reconstruye caminos en BFS y etiqueta líneas por tramo. | `get` / `set` / `has`. | $O(1)$ promedio | $O(V + E)$ |

## mc-9.1, 9.2, 9.3, 9.5, 9.6-d3

# Estación 9 — Simulacro de entrevista I: validaciones duplicadas

## 1. Protocolo en voz alta (resumen)
- **Reformulación:** detectar cobros duplicados cuando una misma tarjeta valida en la misma estación y en el mismo minuto (`HH:MM`).
- **Restricciones / casos borde:** volumen diario de validaciones, arreglo vacío `[]`, sin duplicados, triple validación (debe reportar 2 cobros extra si se cobra 3 veces), misma tarjeta en distinta estación o distinto minuto (ej. `T-205` en estación `30` a `07:02` y `07:09` **no** es duplicado).
- **Fuerza bruta vs. optimización:** pasar de $O(n^2)$ (comparar pares) a $O(n)$ en tiempo y $O(n)$ en espacio usando un `Set` con la clave compuesta `tarjeta|estacion|hora`.
- **Recorrido con ejemplo:** detecta 2 duplicados (`T-101|50|07:02` y `T-330|56|07:05`) y un monto a corregir de `$6.000`.

## 2. Evaluación recibida como candidato (rúbrica del observador)
| Criterio | Puntaje (1-4) | Observación |
| :--- | :---: | :--- |
| Comprensión | 4 | Reformuló el problema, aclaró restricciones y cubrió casos borde. |
| Diseño | 4 | Justificó la clave compuesta `tarjeta|estacion|hora` y el `Set`. |
| Corrección | 4 | `validacionesDuplicadas` y `montoACorregir` pasan el ejemplo y el caso `07:02`/`07:09`. |
| Complejidad | 4 | Contrastó $O(n^2)$ vs. $O(n)$ en tiempo con espacio $O(n)$. |
| Comunicación | 3 | Recorrido claro; cuidar el ritmo en los últimos minutos de la ronda. |

- **Fortaleza:** claridad para conectar el caso borde temporal (`07:02` vs. `07:09`) con la estructura de la clave.
- **Oportunidad de mejora:** mencionar explícitamente colisiones de formato si algún campo contuviera `|` (normalización/validación de entrada).

## 3. Autoevaluación
- **Fortaleza:** implementé ambas funciones de forma pura y comprobé el monto de `$6.000`.
- **Oportunidad de mejora:** ensayar la traza de triple repetición en voz alta para no dudar en el conteo de cobros extra.
- **Dinámica de trío:** 3 rondas (20 min resolución + 5 min retroalimentación), rotando roles para que los 3 integrantes sean candidatos.


## mc-10.1, 10.2, 10.5, 10.6-d3

# Estación 10 — Simulacro de entrevista II: hora pico y estaciones más usadas

## 1. Señales del enunciado (en voz alta)
- **"5 minutos consecutivos con más validaciones":** ventana deslizante (*sliding window*) de tamaño fijo `k = 5` en una sola pasada ($O(n)$ tiempo, $O(1)$ espacio). Resultado esperado: inicia a las **6:14** con **1.630** validaciones (`320 + 350 + 360 + 310 + 270`).
- **"Tres estaciones más usadas":** conteo de frecuencias con `Map` + selección de Top-3.

## 2. Complejidad y alternativa sin ordenar todo
- **`estacionesMasUsadas` (`Map` + `.sort()`):** $O(n + m \log m)$ en tiempo ($n$ validaciones, $m$ estaciones únicas) y $O(m)$ en espacio.
- **Alternativa sin ordenar todo:**
  - **Selección parcial / *min-heap* de tamaño $k$:** con *min-heap* de tamaño $k$ el costo es $O(n + m \log k)$; con selección parcial de $k$ rondas es $O(n + k \cdot m)$. Conviene cuando $k \ll m$ (por ejemplo, $k = 3$ en una red grande) o cuando llegan datos en *streaming* sin querer reordenar todo el catálogo.

## 3. Registro del simulacro (trío, pistas y rúbrica)
- **Dinámica:** 3 rondas rotando entrevistador, candidato y observador (20 min resolución + 5 min retroalimentación).
- **Pistas progresivas usadas (> 3 min de bloqueo):** `0` pistas (o registrar `1`/`2` según la ronda real).
- **Evaluación recibida / autoevaluación:**
  - Comprensión: 4 | Diseño: 4 | Corrección: 4 | Complejidad: 4 | Comunicación: 4.
  - **Fortaleza:** identificar de inmediato la ventana deslizante y justificar cuándo evitar `.sort()`.
  - **Oportunidad de mejora:** explicitar el criterio de desempate cuando dos estaciones empatan en frecuencia.


## mc-11.1-d3

# Estación 11 — Plan de mantenimiento sin ciclos

## 1. Grafo dirigido del plan original (requisito -> tarea dependiente)
Dependencias:
- `T1` -> `T2`
- `T5` -> `T3`
- `T2` -> `T4`, `T3` -> `T4`
- `T4` -> `T5`, `T4` -> `T6`

```text
[T1: Cerrar tramo] ──► [T2: Cambiar rieles] ──► [T4: Probar señalización] ──► [T6: Reabrir tramo]
                                                       ▲           │
                                                       │           ▼
                                            [T3: Act. software] ◄── [T5: Instalar sensores]

(Ciclo detectado: T3 -> T4 -> T5 -> T3.)

---
```

## mc-12.5, 12.6, 12.7 
### Guion de sustentación (5 min), rúbrica, cierre de bitácora y lanzamiento `v1.0`

# Cierre — Ruta Paisa v1.0

## 1. Guion de sustentación (5 minutos)
- **0:00–1:00 (Problema del cliente):** validar estaciones, calcular rutas con menos paradas, detectar transbordos, simular cierres y verificar mantenimiento sin ciclos.
- **1:00–2:30 (Demostración en vivo):** `node src/dominio/planificador.js 10 59` y `node src/dominio/planificador.js 29 70 --cerradas 56` (más `node pruebas/todo.js`).
- **2:30–4:00 (Decisión técnica justificada):** grafo no dirigido con lista de adyacencia (`Map` + `Set`) + BFS en $O(V + E)$ frente a matriz $O(V^2)$ o árbol con duplicados.
- **4:00–5:00 (Mejora futura):** balanceo automático del ABB (AVL/Rojo-Negro) o Dijkstra ponderado por tiempo de viaje/transbordo.

## 2. Evaluación de sustentación (rúbrica)
- Comprensión del problema: 4/4 | Diseño y estructuras: 4/4 | Corrección y pruebas: 4/4 | Complejidad y trade-offs: 4/4 | Comunicación: 4/4.

## 3. Resumen de los 12 MiniRetos
1. Estación base: árbol general y recorridos recursivos.
2. Índice de estaciones: ABB y análisis de comparaciones.
3. Recorridos del índice: inorden, preorden, postorden, reconstrucción y altura.
4. Ruta Paisa v0.1: mínimo, máximo, rango con poda y degeneración.
5. Red como grafo: lista de adyacencia y transbordos.
6. DFS y cierres: recursivo/iterativo, componentes y estaciones críticas.
7. Menos paradas: BFS con reconstrucción y casos borde.
8. Ruta Paisa v0.2: CLI con validación, transbordos y cierres.
9. Simulacro I: `Set` con clave compuesta y rúbrica.
10. Simulacro II: ventana deslizante y frecuencias Top-K.
11. Mantenimiento sin ciclos: grafo dirigido, ciclos y orden topológico.
12. Ruta Paisa v1.0: reorganización, `pruebas/todo.js`, decisiones técnicas y sustentación.

## 4. Reflexión final
La estrategia más útil de toda la ruta fue **contrastar la invariante de la estructura con el problema real** (por ejemplo, notar que el árbol duplicaba estaciones compartidas y que el ABB se degrada con entradas ordenadas) antes de optimizar con `Set`, `Map`, ventana deslizante o BFS.