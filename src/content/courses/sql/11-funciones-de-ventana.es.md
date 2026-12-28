---
title: 'Funciones de ventana'
course: 'sql'
slug: 'funciones-de-ventana'
description: 'Calcula rankings, totales acumulados y comparaciones con la fila anterior sin perder el detalle, usando OVER, PARTITION BY, RANK y LAG.'
order: 11
lang: 'es'
published: true
---

En [Subconsultas y CTE](/cursos/sql/subconsultas-y-cte) resolviste preguntas con pasos intermedios. Con `GROUP BY`, sin embargo, cada grupo se colapsa en una fila y se pierde el detalle. ¿Y si quieres ver cada venta **junto con** el total de su género, o su puesto en un ranking? Las **funciones de ventana** calculan sobre un conjunto de filas sin agruparlas.

## Objetivos

- Usar `OVER` con `PARTITION BY` y `ORDER BY`.
- Numerar y ordenar con `ROW_NUMBER`, `RANK` y `DENSE_RANK`.
- Calcular totales acumulados y medias móviles con marcos.
- Comparar filas con `LAG` y `LEAD`.

## Datos de la lección

```sql
CREATE TABLE ventas (
    id      INTEGER PRIMARY KEY,
    libro   TEXT    NOT NULL,
    genero  TEXT    NOT NULL,
    mes     TEXT    NOT NULL,
    unidades INTEGER NOT NULL
);
INSERT INTO ventas (libro, genero, mes, unidades) VALUES
    ('Rayuela', 'novela', '2025-01', 8),
    ('Pedro Páramo', 'novela', '2025-01', 8),
    ('Ficciones', 'cuento', '2025-01', 6),
    ('Rayuela', 'novela', '2025-02', 4),
    ('Bestiario', 'cuento', '2025-02', 9),
    ('Pedro Páramo', 'novela', '2025-03', 7),
    ('Ficciones', 'cuento', '2025-03', 3);
```

## OVER y PARTITION BY

Un agregado seguido de `OVER` actúa como ventana: cada fila conserva su detalle y recibe el resultado. `PARTITION BY` define los grupos; un `OVER ()` vacío usa todas las filas:

```sql
SELECT libro, genero, unidades,
       SUM(unidades) OVER (PARTITION BY genero) AS total_genero,
       SUM(unidades) OVER () AS total
FROM ventas
ORDER BY genero, mes, libro;
```

Resultado:

```text
   libro      genero  unidades  total_genero  total
------------  ------  --------  ------------  -----
Ficciones     cuento         6            18     45
Bestiario     cuento         9            18     45
Ficciones     cuento         3            18     45
Pedro Páramo  novela         8            27     45
Rayuela       novela         8            27     45
Rayuela       novela         4            27     45
Pedro Páramo  novela         7            27     45
```

## Rankings

Dentro de `OVER`, `ORDER BY` define el orden de la ventana. Las tres funciones se diferencian en los empates:

```sql
SELECT libro, unidades,
       ROW_NUMBER() OVER (ORDER BY unidades DESC, libro) AS numero,
       RANK()       OVER (ORDER BY unidades DESC) AS puesto,
       DENSE_RANK() OVER (ORDER BY unidades DESC) AS puesto_denso
FROM ventas
ORDER BY unidades DESC, libro;
```

Resultado:

```text
   libro      unidades  numero  puesto  puesto_denso
------------  --------  ------  ------  ------------
Bestiario            9       1       1             1
Pedro Páramo         8       2       2             2
Rayuela              8       3       2             2
Pedro Páramo         7       4       4             3
Ficciones            6       5       5             4
Rayuela              4       6       6             5
Ficciones            3       7       7             6
```

`ROW_NUMBER` nunca repite; `RANK` repite en empates y deja huecos; `DENSE_RANK` repite sin huecos.

## Los N mejores por grupo

No se puede filtrar por una función de ventana en `WHERE`, porque se calcula después. Se envuelve en una CTE:

```sql
WITH ranking AS (
    SELECT genero, libro, mes, unidades,
           ROW_NUMBER() OVER (PARTITION BY genero ORDER BY unidades DESC, mes, libro) AS n
    FROM ventas
)
SELECT genero, libro, mes, unidades
FROM ranking
WHERE n <= 2
ORDER BY genero, n;
```

Resultado:

```text
genero     libro        mes    unidades
------  ------------  -------  --------
cuento  Bestiario     2025-02         9
cuento  Ficciones     2025-01         6
novela  Pedro Páramo  2025-01         8
novela  Rayuela       2025-01         8
```

## Acumulados y marcos

Con `ORDER BY` en la ventana, un agregado es **acumulado**. Para ser explícito indica el **marco** (*frame*), es decir, qué filas entran. Primero agrupamos por mes y luego aplicamos la ventana:

```sql
WITH por_mes AS (
    SELECT mes, SUM(unidades) AS unidades
    FROM ventas
    GROUP BY mes
)
SELECT mes, unidades,
       SUM(unidades) OVER (ORDER BY mes ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS acumulado,
       ROUND(AVG(unidades) OVER (ORDER BY mes ROWS BETWEEN 1 PRECEDING AND CURRENT ROW), 1) AS media_movil
FROM por_mes
ORDER BY mes;
```

Resultado:

```text
  mes    unidades  acumulado  media_movil
-------  --------  ---------  -----------
2025-01        22         22         22.0
2025-02        13         35         17.5
2025-03        10         45         11.5
```

Sin marco explícito, el valor por defecto es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, que trata las filas empatadas en el orden como un solo bloque. Por eso conviene escribir `ROWS` cuando hay empates posibles.

## LAG y LEAD

`LAG(col)` trae el valor de la fila anterior de la ventana y `LEAD(col)` el de la siguiente. En los extremos devuelven `NULL`:

```sql
WITH por_mes AS (
    SELECT mes, SUM(unidades) AS unidades
    FROM ventas
    GROUP BY mes
)
SELECT mes, unidades,
       LAG(unidades) OVER (ORDER BY mes) AS anterior,
       unidades - LAG(unidades) OVER (ORDER BY mes) AS cambio
FROM por_mes
ORDER BY mes;
```

Resultado:

```text
  mes    unidades  anterior  cambio
-------  --------  --------  ------
2025-01        22  NULL      NULL
2025-02        13        22      -9
2025-03        10        13      -3
```

## Errores comunes

- **Creer que `ORDER BY` de `OVER` ordena el resultado.** Solo ordena la ventana; agrega un `ORDER BY` final.
- **Filtrar una ventana en `WHERE`.** Usa una CTE o subconsulta.
- **Olvidar el marco con empates** en un acumulado.
- **Usar `ROW_NUMBER` sin desempate**: la numeración puede variar entre ejecuciones.

## Resumen

- `OVER` calcula sin colapsar filas; `PARTITION BY` separa grupos.
- `ROW_NUMBER`, `RANK` y `DENSE_RANK` difieren en los empates.
- Los marcos definen acumulados y medias móviles.
- `LAG` y `LEAD` comparan con filas vecinas.

## Ejercicios prácticos

### Ejercicio 1: porcentaje del género

Muestra cada venta con el porcentaje que representa dentro de su género, redondeado a un decimal.

<details><summary>Ver solución</summary>

```sql
SELECT libro, genero, unidades,
       ROUND(100.0 * unidades / SUM(unidades) OVER (PARTITION BY genero), 1) AS porcentaje
FROM ventas
ORDER BY genero, porcentaje DESC, libro;
```

Resultado:

```text
   libro      genero  unidades  porcentaje
------------  ------  --------  ----------
Bestiario     cuento         9        50.0
Ficciones     cuento         6        33.3
Ficciones     cuento         3        16.7
Pedro Páramo  novela         8        29.6
Rayuela       novela         8        29.6
Pedro Páramo  novela         7        25.9
Rayuela       novela         4        14.8
```

</details>

### Ejercicio 2: ranking de libros

Suma las unidades por libro y muestra el puesto de cada uno con `RANK`.

<details><summary>Ver solución</summary>

```sql
WITH totales AS (
    SELECT libro, SUM(unidades) AS unidades
    FROM ventas
    GROUP BY libro
)
SELECT libro, unidades, RANK() OVER (ORDER BY unidades DESC) AS puesto
FROM totales
ORDER BY puesto, libro;
```

Resultado:

```text
   libro      unidades  puesto
------------  --------  ------
Pedro Páramo        15       1
Rayuela             12       2
Bestiario            9       3
Ficciones            9       3
```

</details>

### Ejercicio 3: la venta siguiente

Para `Rayuela`, muestra cada mes y las unidades de la siguiente venta del mismo libro.

<details><summary>Ver solución</summary>

```sql
SELECT mes, unidades,
       LEAD(unidades) OVER (ORDER BY mes) AS siguiente
FROM ventas
WHERE libro = 'Rayuela'
ORDER BY mes;
```

Resultado:

```text
  mes    unidades  siguiente
-------  --------  ---------
2025-01         8          4
2025-02         4  NULL
```

</details>
