---
title: 'Subconsultas y CTE'
course: 'sql'
slug: 'subconsultas-y-cte'
description: 'Usa consultas dentro de consultas, EXISTS y NOT EXISTS, y organiza el razonamiento con expresiones de tabla comunes, incluidas las recursivas.'
order: 10
lang: 'es'
published: true
---

En [Joins](/cursos/sql/joins) combinaste tablas. Algunas preguntas necesitan además un resultado intermedio: "libros más caros que el promedio" exige calcular primero el promedio. Para eso existen las **subconsultas** y las **CTE** (expresiones de tabla comunes).

## Objetivos

- Usar subconsultas escalares y de lista.
- Comprobar existencia con `EXISTS` y `NOT EXISTS`.
- Evitar la trampa de `NOT IN` con `NULL`.
- Escribir consultas legibles con `WITH`, incluidas CTE recursivas.

## Datos de la lección

```sql
CREATE TABLE autores (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL
);
CREATE TABLE libros (
    id       INTEGER PRIMARY KEY,
    titulo   TEXT    NOT NULL,
    autor_id INTEGER REFERENCES autores(id),
    precio   INTEGER NOT NULL
);
INSERT INTO autores (id, nombre) VALUES
    (1, 'Cortázar'), (2, 'Rulfo'), (3, 'Borges'), (4, 'Allende');
INSERT INTO libros (id, titulo, autor_id, precio) VALUES
    (1, 'Rayuela', 1, 15000),
    (2, 'Bestiario', 1, 8000),
    (3, 'Pedro Páramo', 2, 9500),
    (4, 'Ficciones', 3, 11000),
    (5, 'Lazarillo de Tormes', NULL, 7000);
```

## Subconsultas escalares

Una subconsulta que devuelve **una sola fila y columna** se usa como un valor:

```sql
SELECT titulo, precio
FROM libros
WHERE precio > (SELECT AVG(precio) FROM libros)
ORDER BY precio DESC;
```

Resultado:

```text
 titulo    precio
---------  ------
Rayuela     15000
Ficciones   11000
```

Si una subconsulta escalar devolviera varias filas, PostgreSQL daría un error y SQLite tomaría la primera sin avisar.

## IN y la trampa de NOT IN

`IN` compara contra la lista que devuelve una subconsulta:

```sql
SELECT nombre
FROM autores
WHERE id IN (SELECT autor_id FROM libros WHERE precio < 10000)
ORDER BY nombre;
```

Resultado:

```text
 nombre
--------
Cortázar
Rulfo
```

Ahora los autores **sin** libros. Esta consulta parece correcta y no devuelve nada:

```sql
SELECT nombre FROM autores
WHERE id NOT IN (SELECT autor_id FROM libros);
```

La subconsulta incluye un `NULL` (el libro anónimo). Como viste en `Filtros con WHERE`, `NOT IN` con un desconocido nunca es verdadero. Hay que excluir los `NULL`:

```sql
SELECT nombre FROM autores
WHERE id NOT IN (SELECT autor_id FROM libros WHERE autor_id IS NOT NULL);
```

Resultado:

```text
nombre
-------
Allende
```

## EXISTS y subconsultas correlacionadas

`EXISTS` es verdadero si la subconsulta devuelve al menos una fila. Es **correlacionada** cuando usa columnas de la consulta exterior, y conceptualmente se evalúa por cada fila:

```sql
SELECT a.nombre
FROM autores AS a
WHERE NOT EXISTS (
    SELECT 1 FROM libros AS l WHERE l.autor_id = a.id
);
```

Resultado:

```text
nombre
-------
Allende
```

`NOT EXISTS` no sufre la trampa del `NULL` y suele ser la mejor opción para "los que no tienen".

## CTE con WITH

Una CTE da nombre a un resultado intermedio que solo existe durante la sentencia. Puedes definir varias, y cada una usa las anteriores. También sirve como tabla en el `FROM`, igual que una subconsulta:

```sql
WITH totales AS (
    SELECT autor_id, SUM(precio) AS total
    FROM libros
    WHERE autor_id IS NOT NULL
    GROUP BY autor_id
),
promedio AS (
    SELECT AVG(total) AS valor FROM totales
)
SELECT a.nombre, t.total
FROM totales AS t
JOIN autores AS a ON a.id = t.autor_id
WHERE t.total > (SELECT valor FROM promedio)
ORDER BY t.total DESC;
```

Resultado:

```text
 nombre   total
--------  -----
Cortázar  23000
```

Frente a subconsultas anidadas, una CTE se lee de arriba hacia abajo. No implica por sí sola más velocidad.

## CTE recursivas

`WITH RECURSIVE` combina un caso base y un paso que se refiere a la propia CTE, unidos con `UNION ALL` (que une dos resultados sin quitar duplicados). El `WHERE` es lo que detiene la recursión:

```sql
WITH RECURSIVE numeros(n) AS (
    SELECT 1
    UNION ALL
    SELECT n + 1 FROM numeros WHERE n < 5
)
SELECT n, n * n AS cuadrado FROM numeros;
```

Resultado:

```text
n  cuadrado
-  --------
1         1
2         4
3         9
4        16
5        25
```

Sirve para generar series y recorrer jerarquías, como categorías dentro de categorías.

## Errores comunes

- **`NOT IN` sobre una columna con `NULL`.**
- **Subconsulta escalar que devuelve varias filas.**
- **Recursión sin condición de corte**, que no termina.
- **Anidar muchas subconsultas** cuando una CTE con nombres claros se entiende mejor.

## Resumen

- Las subconsultas pueden dar un valor, una lista o una tabla.
- `EXISTS` comprueba existencia; `NOT EXISTS` es seguro con `NULL`.
- `WITH` nombra pasos intermedios.
- `WITH RECURSIVE` necesita caso base y condición de parada.

## Ejercicios prácticos

### Ejercicio 1: el libro más barato

Muestra el título y precio del libro más barato, usando una subconsulta.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, precio
FROM libros
WHERE precio = (SELECT MIN(precio) FROM libros);
```

Resultado:

```text
      titulo         precio
-------------------  ------
Lazarillo de Tormes    7000
```

</details>

### Ejercicio 2: autores con libros caros

Con `EXISTS`, lista los autores con algún libro de más de 10000.

<details><summary>Ver solución</summary>

```sql
SELECT a.nombre
FROM autores AS a
WHERE EXISTS (
    SELECT 1 FROM libros AS l
    WHERE l.autor_id = a.id AND l.precio > 10000
)
ORDER BY a.nombre;
```

Resultado:

```text
 nombre
--------
Borges
Cortázar
```

</details>

### Ejercicio 3: conteo con CTE

Usa una CTE para contar libros por autor y muestra a quienes tienen más de uno.

<details><summary>Ver solución</summary>

```sql
WITH cantidades AS (
    SELECT autor_id, COUNT(*) AS libros
    FROM libros
    GROUP BY autor_id
)
SELECT a.nombre, c.libros
FROM cantidades AS c
JOIN autores AS a ON a.id = c.autor_id
WHERE c.libros > 1;
```

Resultado:

```text
 nombre   libros
--------  ------
Cortázar       2
```

</details>
