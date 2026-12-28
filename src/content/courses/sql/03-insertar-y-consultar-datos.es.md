---
title: 'Insertar y consultar datos'
course: 'sql'
slug: 'insertar-y-consultar-datos'
description: 'Carga varias filas a la vez y consulta columnas con alias, sin duplicados, ordenadas y limitadas, entendiendo dónde aparecen los valores NULL.'
order: 3
lang: 'es'
published: true
---

En [Crear tablas y tipos de datos](/cursos/sql/crear-tablas-y-tipos) definiste tablas que rechazan datos inválidos. Ahora toca llenarlas y obtener de ellas exactamente lo que necesitas: ciertas columnas, en cierto orden y solo las primeras filas. Ese es el problema de esta lección.

## Objetivos

- Insertar varias filas con una sola sentencia.
- Elegir columnas y renombrarlas con alias.
- Ordenar con `ORDER BY` y limitar con `LIMIT` y `OFFSET`.
- Eliminar duplicados con `DISTINCT`.

## Datos de la lección

Cada lección crea sus propios datos. Ejecuta esto en una base nueva:

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    autor       TEXT    NOT NULL,
    anio        INTEGER NOT NULL,
    precio      INTEGER NOT NULL CHECK (precio > 0),
    existencias INTEGER NOT NULL DEFAULT 0,
    genero      TEXT
);
INSERT INTO libros (titulo, autor, anio, precio, existencias, genero) VALUES
    ('Rayuela', 'Cortázar', 1963, 15000, 5, 'novela'),
    ('Ficciones', 'Borges', 1944, 11000, 0, 'cuento'),
    ('Pedro Páramo', 'Rulfo', 1955, 9500, 8, 'novela'),
    ('Cien años de soledad', 'García Márquez', 1967, 18000, 3, 'novela');
INSERT INTO libros (titulo, autor, anio, precio) VALUES
    ('La casa de los espíritus', 'Allende', 1982, 16500),
    ('Bestiario', 'Cortázar', 1951, 8000);
```

Una sola sentencia `INSERT` acepta varias filas separadas por comas. Es más rápido y más corto que repetirla.

Indica siempre la lista de columnas. Si la omites (`INSERT INTO libros VALUES (...)`), tienes que dar todos los valores en el orden exacto de la tabla, y el día que la tabla gane una columna la sentencia se romperá. Las columnas que no nombras reciben su `DEFAULT`, o `NULL` si no tienen: las dos últimas filas quedan con `existencias` 0 y sin género.

## Elegir columnas y ponerles alias

`SELECT *` es cómodo para explorar, pero en programas conviene nombrar las columnas. Con `AS` cambias el nombre que aparece en el resultado:

```sql
SELECT titulo AS libro, precio AS precio_de_lista
FROM libros;
```

Resultado:

```text
         libro            precio_de_lista
------------------------  ---------------
Rayuela                             15000
Ficciones                           11000
Pedro Páramo                         9500
Cien años de soledad                18000
La casa de los espíritus            16500
Bestiario                            8000
```

El alias solo cambia la salida: la tabla conserva sus nombres. La palabra `AS` es opcional, pero se lee mejor con ella.

## Ordenar

Sin `ORDER BY` no hay ningún orden garantizado. `ASC` (ascendente) es el valor por defecto y `DESC` invierte el orden:

```sql
SELECT titulo, precio
FROM libros
ORDER BY precio DESC;
```

Resultado:

```text
         titulo           precio
------------------------  ------
Cien años de soledad       18000
La casa de los espíritus   16500
Rayuela                    15000
Ficciones                  11000
Pedro Páramo                9500
Bestiario                   8000
```

Puedes ordenar por varias columnas. Cada una tiene su propia dirección y la segunda solo desempata a la primera:

```sql
SELECT autor, titulo, anio
FROM libros
ORDER BY autor, anio DESC;
```

Resultado:

```text
    autor                titulo           anio
--------------  ------------------------  ----
Allende         La casa de los espíritus  1982
Borges          Ficciones                 1944
Cortázar        Rayuela                   1963
Cortázar        Bestiario                 1951
García Márquez  Cien años de soledad      1967
Rulfo           Pedro Páramo              1955
```

### Dónde quedan los NULL

Al ordenar por una columna con `NULL`, SQLite los pone primero en orden ascendente; PostgreSQL los pone al final. Puedes decidirlo tú con `NULLS FIRST` o `NULLS LAST`, que ambos admiten:

```sql
SELECT titulo, genero
FROM libros
ORDER BY genero NULLS LAST, titulo;
```

Resultado:

```text
         titulo           genero
------------------------  ------
Ficciones                 cuento
Cien años de soledad      novela
Pedro Páramo              novela
Rayuela                   novela
Bestiario                 NULL
La casa de los espíritus  NULL
```

## Limitar el resultado

`LIMIT n` devuelve como mucho `n` filas y `OFFSET m` salta las primeras `m`. Juntos permiten paginar:

```sql
SELECT titulo, precio
FROM libros
ORDER BY precio
LIMIT 2 OFFSET 2;
```

Resultado:

```text
 titulo    precio
---------  ------
Ficciones   11000
Rayuela     15000
```

Sin `ORDER BY`, `LIMIT` devuelve filas cualesquiera y las páginas pueden repetirse. El estándar escribe esto como `OFFSET 2 ROWS FETCH FIRST 2 ROWS ONLY`; PostgreSQL admite ambas formas y SQLite solo `LIMIT`.

## Sin duplicados

`DISTINCT` quita filas repetidas del resultado, considerando todas las columnas seleccionadas:

```sql
SELECT DISTINCT genero
FROM libros
ORDER BY genero;
```

Resultado:

```text
genero
------
NULL
cuento
novela
```

`NULL` aparece una sola vez: para `DISTINCT`, los desconocidos forman un mismo grupo.

## Errores comunes

- **Confiar en el orden sin `ORDER BY`.** Puede cambiar en cualquier momento.
- **Omitir la lista de columnas en `INSERT`.** Se rompe cuando cambia la tabla.
- **Creer que `DISTINCT` actúa sobre una sola columna.** Actúa sobre toda la fila seleccionada.
- **Olvidar la coma entre columnas.** `SELECT titulo precio` no falla: toma `precio` como alias de `titulo`.

## Resumen

- `INSERT` admite varias filas; nombra siempre las columnas.
- `AS` renombra columnas en el resultado.
- `ORDER BY` fija el orden; en `NULL` usa `NULLS FIRST` o `NULLS LAST`.
- `LIMIT` y `OFFSET` recortan el resultado; `DISTINCT` elimina repetidos.

## Ejercicios prácticos

### Ejercicio 1: los más nuevos

Muestra título y año de los tres libros más recientes.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, anio
FROM libros
ORDER BY anio DESC
LIMIT 3;
```

Resultado:

```text
         titulo           anio
------------------------  ----
La casa de los espíritus  1982
Cien años de soledad      1967
Rayuela                   1963
```

</details>

### Ejercicio 2: autores sin repetir

Lista los autores sin duplicados, en orden alfabético, con el encabezado `escritor`.

<details><summary>Ver solución</summary>

```sql
SELECT DISTINCT autor AS escritor
FROM libros
ORDER BY escritor;
```

Resultado:

```text
   escritor
--------------
Allende
Borges
Cortázar
García Márquez
Rulfo
```

</details>

### Ejercicio 3: segunda página

Si cada página muestra 2 libros ordenados por título, muestra la segunda página (título y precio).

<details><summary>Ver solución</summary>

```sql
SELECT titulo, precio
FROM libros
ORDER BY titulo
LIMIT 2 OFFSET 2;
```

Resultado:

```text
         titulo           precio
------------------------  ------
Ficciones                  11000
La casa de los espíritus   16500
```

La primera página tiene `OFFSET 0`; la página `p` salta `(p - 1) * 2` filas.

</details>
