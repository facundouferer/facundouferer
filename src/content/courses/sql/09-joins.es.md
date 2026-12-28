---
title: 'Joins'
course: 'sql'
slug: 'joins'
description: 'Combina tablas con INNER JOIN, LEFT JOIN, CROSS JOIN y autouniones, y evita el error de filtrar en WHERE lo que corresponde a la condición ON.'
order: 9
lang: 'es'
published: true
---

En [Claves y relaciones](/cursos/sql/claves-y-relaciones) separaste los datos en tablas unidas por claves. Ahora el pedido del negocio vuelve a ser "quiero ver el título **y** el nombre del autor en el mismo listado". Para eso se **unen** las tablas con un `JOIN`.

## Objetivos

- Combinar tablas con `INNER JOIN` y `LEFT JOIN`.
- Unir varias tablas y usar alias.
- Encontrar filas sin correspondencia.
- Distinguir la condición de `ON` de la de `WHERE`.

## Datos de la lección

```sql
CREATE TABLE autores (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    pais   TEXT NOT NULL
);
CREATE TABLE libros (
    id       INTEGER PRIMARY KEY,
    titulo   TEXT    NOT NULL,
    autor_id INTEGER REFERENCES autores(id),
    precio   INTEGER NOT NULL
);
CREATE TABLE ventas (
    id       INTEGER PRIMARY KEY,
    libro_id INTEGER NOT NULL REFERENCES libros(id),
    anio     INTEGER NOT NULL,
    cantidad INTEGER NOT NULL
);
INSERT INTO autores (id, nombre, pais) VALUES
    (1, 'Cortázar', 'Argentina'),
    (2, 'Rulfo', 'México'),
    (3, 'Borges', 'Argentina'),
    (4, 'Allende', 'Chile');
INSERT INTO libros (id, titulo, autor_id, precio) VALUES
    (1, 'Rayuela', 1, 15000),
    (2, 'Bestiario', 1, 8000),
    (3, 'Pedro Páramo', 2, 9500),
    (4, 'Ficciones', 3, 11000),
    (5, 'Lazarillo de Tormes', NULL, 7000);
INSERT INTO ventas (libro_id, anio, cantidad) VALUES
    (1, 2024, 3), (1, 2025, 2), (3, 2024, 5), (4, 2025, 1);
```

Hay una autora sin libros (Allende) y un libro anónimo (`autor_id` es `NULL`).

## INNER JOIN

`INNER JOIN` devuelve solo las parejas que cumplen la condición de `ON`. Los alias `l` y `a` acortan los nombres:

```sql
SELECT l.titulo, a.nombre AS autor
FROM libros AS l
INNER JOIN autores AS a ON a.id = l.autor_id
ORDER BY l.id;
```

Resultado:

```text
   titulo      autor
------------  --------
Rayuela       Cortázar
Bestiario     Cortázar
Pedro Páramo  Rulfo
Ficciones     Borges
```

El libro anónimo y Allende desaparecen: no tienen pareja. La palabra `INNER` es opcional.

## LEFT JOIN

`LEFT JOIN` conserva **todas** las filas de la tabla de la izquierda; si no hay pareja, rellena con `NULL` las columnas de la derecha:

```sql
SELECT a.nombre, l.titulo
FROM autores AS a
LEFT JOIN libros AS l ON l.autor_id = a.id
ORDER BY a.nombre, l.titulo;
```

Resultado:

```text
 nombre      titulo
--------  ------------
Allende   NULL
Borges    Ficciones
Cortázar  Bestiario
Cortázar  Rayuela
Rulfo     Pedro Páramo
```

Combinado con `IS NULL` encuentra lo que **falta**, por ejemplo libros sin ventas:

```sql
SELECT l.titulo
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
WHERE v.id IS NULL
ORDER BY l.titulo;
```

Resultado:

```text
      titulo
-------------------
Bestiario
Lazarillo de Tormes
```

También existen `RIGHT JOIN` y `FULL JOIN` (SQLite 3.39 o posterior y PostgreSQL). `RIGHT` es un `LEFT` con las tablas al revés.

## La condición: ON o WHERE

Con `LEFT JOIN`, poner un filtro sobre la tabla derecha en `WHERE` elimina las filas rellenadas con `NULL` y la convierte, en la práctica, en un `INNER JOIN`. Este es el filtro mal puesto:

```sql
SELECT l.titulo, v.cantidad
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
WHERE v.anio = 2024
ORDER BY l.titulo;
```

Resultado:

```text
   titulo     cantidad
------------  --------
Pedro Páramo         5
Rayuela              3
```

Si lo que quieres es todos los libros con sus ventas de 2024, el filtro va en `ON`:

```sql
SELECT l.titulo, v.cantidad
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id AND v.anio = 2024
ORDER BY l.titulo;
```

Resultado:

```text
      titulo         cantidad
-------------------  --------
Bestiario            NULL
Ficciones            NULL
Lazarillo de Tormes  NULL
Pedro Páramo                5
Rayuela                     3
```

## Varias tablas y agregación

Se encadenan los `JOIN` y luego se puede agrupar:

```sql
SELECT a.nombre, SUM(v.cantidad) AS unidades
FROM autores AS a
JOIN libros AS l ON l.autor_id = a.id
JOIN ventas AS v ON v.libro_id = l.id
GROUP BY a.id, a.nombre
ORDER BY unidades DESC, a.nombre;
```

Resultado:

```text
 nombre   unidades
--------  --------
Cortázar         5
Rulfo            5
Borges           1
```

## CROSS JOIN y autounión

`CROSS JOIN` combina cada fila de una tabla con cada fila de la otra: 4 autores por 5 libros son 20 filas. Úsalo cuando lo necesites de verdad; olvidar la condición de un `JOIN` suele producirlo por accidente.

Una **autounión** une una tabla consigo misma, con dos alias. Aquí, parejas de autores del mismo país:

```sql
SELECT a1.nombre AS uno, a2.nombre AS otro, a1.pais
FROM autores AS a1
JOIN autores AS a2 ON a2.pais = a1.pais AND a1.id < a2.id;
```

Resultado:

```text
  uno      otro     pais
--------  ------  ---------
Cortázar  Borges  Argentina
```

La condición `a1.id < a2.id` evita emparejar a alguien consigo mismo y repetir la pareja invertida.

## Errores comunes

- **Unir sin condición** y obtener un producto cartesiano.
- **Filtrar la tabla derecha en `WHERE`** con `LEFT JOIN`.
- **No calificar columnas** ambiguas como `id`.
- **Sumar después de unir dos relaciones "muchos"**: las filas se multiplican y los totales salen inflados.

## Resumen

- `INNER JOIN` da solo coincidencias; `LEFT JOIN` conserva la izquierda.
- `IS NULL` después de un `LEFT JOIN` encuentra ausencias.
- `ON` define las parejas; `WHERE` filtra el resultado.
- Los alias hacen legibles las consultas con varias tablas.

## Ejercicios prácticos

### Ejercicio 1: ventas detalladas

Muestra título, autor, año y cantidad de cada venta.

<details><summary>Ver solución</summary>

```sql
SELECT l.titulo, a.nombre, v.anio, v.cantidad
FROM ventas AS v
JOIN libros AS l ON l.id = v.libro_id
JOIN autores AS a ON a.id = l.autor_id
ORDER BY v.anio, l.titulo;
```

Resultado:

```text
   titulo      nombre   anio  cantidad
------------  --------  ----  --------
Pedro Páramo  Rulfo     2024         5
Rayuela       Cortázar  2024         3
Ficciones     Borges    2025         1
Rayuela       Cortázar  2025         2
```

</details>

### Ejercicio 2: libros por autor, incluidos los de cero

Cuenta los libros de cada autor, incluyendo a quienes no tienen ninguno.

<details><summary>Ver solución</summary>

```sql
SELECT a.nombre, COUNT(l.id) AS libros
FROM autores AS a
LEFT JOIN libros AS l ON l.autor_id = a.id
GROUP BY a.id, a.nombre
ORDER BY libros DESC, a.nombre;
```

Resultado:

```text
 nombre   libros
--------  ------
Cortázar       2
Borges         1
Rulfo          1
Allende        0
```

Se cuenta `l.id` y no `*`: la fila rellenada con `NULL` de Allende debe contar 0.

</details>

### Ejercicio 3: todos con autor

Lista todos los libros con su autor, mostrando `anónimo` cuando no lo hay.

<details><summary>Ver solución</summary>

```sql
SELECT l.titulo, COALESCE(a.nombre, 'anónimo') AS autor
FROM libros AS l
LEFT JOIN autores AS a ON a.id = l.autor_id
ORDER BY l.titulo;
```

Resultado:

```text
      titulo          autor
-------------------  --------
Bestiario            Cortázar
Ficciones            Borges
Lazarillo de Tormes  anónimo
Pedro Páramo         Rulfo
Rayuela              Cortázar
```

</details>
