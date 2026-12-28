---
title: 'Agregaciones y GROUP BY'
course: 'sql'
slug: 'agregaciones-y-group-by'
description: 'Resume muchas filas en totales, promedios y conteos, agrúpalas con GROUP BY y filtra los grupos con HAVING sin confundirlo con WHERE.'
order: 7
lang: 'es'
published: true
---

En [Funciones y expresiones](/cursos/sql/funciones-y-expresiones) calculaste un valor por cada fila. Las preguntas de un negocio suelen ser otras: ¿cuántos libros hay?, ¿cuánto vale el inventario?, ¿qué autor tiene más ejemplares? Para responderlas hay que **resumir** muchas filas en una.

## Objetivos

- Usar `COUNT`, `SUM`, `AVG`, `MIN` y `MAX`.
- Agrupar filas con `GROUP BY`.
- Filtrar grupos con `HAVING` y distinguirlo de `WHERE`.
- Entender cómo tratan los agregados a `NULL`.

## Datos de la lección

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    autor       TEXT    NOT NULL,
    genero      TEXT,
    precio      INTEGER NOT NULL,
    existencias INTEGER NOT NULL
);
INSERT INTO libros (titulo, autor, genero, precio, existencias) VALUES
    ('Rayuela', 'Cortázar', 'novela', 15000, 5),
    ('Bestiario', 'Cortázar', 'cuento', 8000, 2),
    ('Ficciones', 'Borges', 'cuento', 11000, 0),
    ('El Aleph', 'Borges', 'cuento', 12000, 4),
    ('Pedro Páramo', 'Rulfo', 'novela', 9500, 8),
    ('Cien años de soledad', 'García Márquez', 'novela', 18000, 3),
    ('La casa de los espíritus', 'Allende', NULL, 16500, 6);
```

## Funciones de agregación

Un **agregado** recibe muchas filas y devuelve un solo valor:

```sql
SELECT COUNT(*) AS libros,
       SUM(existencias) AS ejemplares,
       ROUND(AVG(precio), 1) AS precio_medio,
       MIN(precio) AS minimo,
       MAX(precio) AS maximo
FROM libros;
```

Resultado:

```text
libros  ejemplares  precio_medio  minimo  maximo
------  ----------  ------------  ------  ------
     7          28       12857.1    8000   18000
```

### Tres formas de contar

```sql
SELECT COUNT(*) AS filas,
       COUNT(genero) AS con_genero,
       COUNT(DISTINCT genero) AS generos
FROM libros;
```

Resultado:

```text
filas  con_genero  generos
-----  ----------  -------
    7           6        2
```

`COUNT(*)` cuenta filas. `COUNT(columna)` cuenta los valores que **no** son `NULL`. `COUNT(DISTINCT columna)` cuenta valores diferentes.

Los demás agregados también ignoran `NULL`: `AVG` promedia solo los valores conocidos. Y sobre un conjunto vacío, `COUNT` da 0 pero `SUM` da `NULL`:

```sql
SELECT COUNT(*) AS filas, SUM(precio) AS total, COALESCE(SUM(precio), 0) AS total_cero
FROM libros
WHERE autor = 'Nadie';
```

Resultado:

```text
filas  total  total_cero
-----  -----  ----------
    0  NULL            0
```

## GROUP BY

`GROUP BY` divide las filas en grupos según los valores de una columna y calcula los agregados **por grupo**:

```sql
SELECT autor, COUNT(*) AS titulos, SUM(existencias) AS ejemplares
FROM libros
GROUP BY autor
ORDER BY autor;
```

Resultado:

```text
    autor       titulos  ejemplares
--------------  -------  ----------
Allende               1           6
Borges                2           4
Cortázar              2           7
García Márquez        1           3
Rulfo                 1           8
```

Las filas con `NULL` en la columna agrupada forman su propio grupo. También puedes agrupar por una expresión.

También puedes agrupar por varias columnas: cada combinación distinta forma un grupo.

```sql
SELECT autor, genero, COUNT(*) AS titulos
FROM libros
GROUP BY autor, genero
ORDER BY autor, genero;
```

Resultado:

```text
    autor       genero  titulos
--------------  ------  -------
Allende         NULL          1
Borges          cuento        2
Cortázar        cuento        1
Cortázar        novela        1
García Márquez  novela        1
Rulfo           novela        1
```

Regla importante: en el `SELECT` de una consulta agrupada, cada columna debe estar en `GROUP BY` o dentro de un agregado. PostgreSQL lo exige (salvo cuando agrupas por la clave primaria de la tabla). SQLite permite columnas "sueltas" y toma el valor de una fila cualquiera del grupo, lo que suele ser un error silencioso.

## WHERE frente a HAVING

- `WHERE` filtra **filas** antes de agrupar. No puede usar agregados.
- `HAVING` filtra **grupos** después de agregar.

```sql
SELECT autor, COUNT(*) AS titulos, SUM(existencias) AS ejemplares
FROM libros
WHERE precio > 9000
GROUP BY autor
HAVING SUM(existencias) >= 4
ORDER BY ejemplares DESC, autor;
```

Resultado:

```text
 autor    titulos  ejemplares
--------  -------  ----------
Rulfo           1           8
Allende         1           6
Cortázar        1           5
Borges          2           4
```

Primero `WHERE` descartó Bestiario por su precio. Luego se agrupó. Por último, `HAVING` quitó los autores con menos de 4 ejemplares.

El orden lógico de evaluación es: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`. Por eso el alias de `SELECT` puede usarse en `ORDER BY`, pero en `WHERE` no está disponible según el estándar.

## Errores comunes

- **Poner un agregado en `WHERE`.** `WHERE COUNT(*) > 1` falla; va en `HAVING`.
- **Filtrar filas en `HAVING`.** Si no depende de un agregado, ponlo en `WHERE`: es más claro y más rápido.
- **Seleccionar columnas fuera del grupo** y confiar en el valor que devuelve SQLite.
- **Creer que `SUM` de nada es 0.** Es `NULL`; usa `COALESCE`.

## Resumen

- Los agregados resumen muchas filas en un valor.
- `COUNT(*)`, `COUNT(col)` y `COUNT(DISTINCT col)` cuentan cosas distintas.
- `GROUP BY` calcula por grupo; `HAVING` filtra grupos y `WHERE` filtra filas.
- Los agregados ignoran `NULL`.

## Ejercicios prácticos

### Ejercicio 1: resumen por género

Muestra cada género con la cantidad de libros y el precio máximo.

<details><summary>Ver solución</summary>

```sql
SELECT COALESCE(genero, 'sin género') AS categoria,
       COUNT(*) AS libros,
       MAX(precio) AS maximo
FROM libros
GROUP BY categoria
ORDER BY categoria;
```

Resultado:

```text
categoria   libros  maximo
----------  ------  ------
cuento           3   12000
novela           3   18000
sin género       1   16500
```

</details>

### Ejercicio 2: autores con más de un libro

Lista los autores que tienen al menos dos títulos.

<details><summary>Ver solución</summary>

```sql
SELECT autor, COUNT(*) AS titulos
FROM libros
GROUP BY autor
HAVING COUNT(*) >= 2
ORDER BY autor;
```

Resultado:

```text
 autor    titulos
--------  -------
Borges          2
Cortázar        2
```

</details>

### Ejercicio 3: valor del inventario por autor

Calcula `precio * existencias` sumado por autor y muestra los tres más altos.

<details><summary>Ver solución</summary>

```sql
SELECT autor, SUM(precio * existencias) AS valor
FROM libros
GROUP BY autor
ORDER BY valor DESC, autor
LIMIT 3;
```

Resultado:

```text
 autor    valor
--------  -----
Allende   99000
Cortázar  91000
Rulfo     76000
```

</details>
