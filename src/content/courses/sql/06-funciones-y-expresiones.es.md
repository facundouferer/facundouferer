---
title: 'Funciones y expresiones'
course: 'sql'
slug: 'funciones-y-expresiones'
description: 'Calcula columnas nuevas con operadores, funciones de texto, número y fecha, maneja NULL con COALESCE y decide valores con CASE.'
order: 6
lang: 'es'
published: true
---

En [Actualizar y borrar datos](/cursos/sql/actualizar-y-borrar-datos) cambiaste valores guardados. Muchas veces no quieres cambiar nada, sino **calcular** algo a partir de ellos: el precio con impuesto, un texto en mayúsculas, los días desde una fecha o una etiqueta según el stock. De eso trata esta lección.

## Objetivos

- Escribir expresiones aritméticas y de texto en `SELECT` y `WHERE`.
- Usar funciones de texto, numéricas y de fecha.
- Reemplazar `NULL` con `COALESCE` y usar `NULLIF`.
- Elegir un valor según condiciones con `CASE`.

## Datos de la lección

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    autor       TEXT    NOT NULL,
    precio      INTEGER NOT NULL,
    existencias INTEGER NOT NULL,
    descuento   INTEGER,
    ingreso     TEXT    NOT NULL
);
INSERT INTO libros (titulo, autor, precio, existencias, descuento, ingreso) VALUES
    ('Rayuela', 'Cortázar', 15000, 5, 10, '2025-01-15'),
    ('Ficciones', 'Borges', 11000, 0, NULL, '2025-03-02'),
    ('Pedro Páramo', 'Rulfo', 9500, 8, 0, '2025-03-20'),
    ('Bestiario', 'Cortázar', 8000, 2, NULL, '2025-05-05');
```

Las fechas son texto en formato `AAAA-MM-DD`.

## Aritmética

Puedes operar con `+`, `-`, `*`, `/` y `%` (resto). Atención: en SQLite y PostgreSQL, **dividir dos enteros descarta los decimales**:

```sql
SELECT 7 / 2 AS entera, 7 / 2.0 AS decimal, 7 % 2 AS resto;
```

Resultado:

```text
entera  decimal  resto
------  -------  -----
     3      3.5      1
```

Usa un operando decimal cuando quieras decimales. `ROUND(x, n)` redondea a `n` cifras:

```sql
SELECT titulo, precio, ROUND(precio * 1.21, 0) AS con_impuesto
FROM libros
ORDER BY id;
```

Resultado:

```text
   titulo     precio  con_impuesto
------------  ------  ------------
Rayuela        15000       18150.0
Ficciones      11000       13310.0
Pedro Páramo    9500       11495.0
Bestiario       8000        9680.0
```

## Texto

`||` concatena. Entre las funciones útiles: `UPPER`, `LOWER`, `LENGTH`, `SUBSTR(texto, inicio, largo)` (empieza en 1), `TRIM` (quita espacios de los extremos) y `REPLACE`.

```sql
SELECT UPPER(autor) || ': ' || titulo AS ficha,
       LENGTH(titulo) AS letras,
       SUBSTR(titulo, 1, 3) AS inicio
FROM libros
ORDER BY id;
```

Resultado:

```text
       ficha         letras  inicio
-------------------  ------  ------
CORTáZAR: Rayuela         7  Ray
BORGES: Ficciones         9  Fic
RULFO: Pedro Páramo      12  Ped
CORTáZAR: Bestiario       9  Bes
```

En SQLite, `UPPER` y `LOWER` solo transforman letras ASCII: `'á'` queda igual (por eso el resultado muestra `CORTáZAR`). PostgreSQL sí convierte acentos.

## NULL en las expresiones

Cualquier operación con `NULL` da `NULL`. `COALESCE(a, b, ...)` devuelve el primer valor que no sea `NULL`:

```sql
SELECT titulo,
       precio - precio * descuento / 100 AS sin_coalesce,
       precio - precio * COALESCE(descuento, 0) / 100 AS con_coalesce
FROM libros
ORDER BY id;
```

Resultado:

```text
   titulo     sin_coalesce  con_coalesce
------------  ------------  ------------
Rayuela              13500         13500
Ficciones     NULL                 11000
Pedro Páramo          9500          9500
Bestiario     NULL                  8000
```

`NULLIF(a, b)` hace lo contrario: devuelve `NULL` si ambos son iguales. Es útil para evitar divisiones por cero, como `total / NULLIF(cantidad, 0)`.

## CASE

`CASE` es el condicional de SQL. Evalúa las ramas en orden y devuelve la primera verdadera; sin `ELSE`, devuelve `NULL`:

```sql
SELECT titulo,
       CASE
           WHEN existencias = 0 THEN 'agotado'
           WHEN existencias < 3 THEN 'pocas unidades'
           ELSE 'disponible'
       END AS estado
FROM libros
ORDER BY id;
```

Resultado:

```text
   titulo         estado
------------  --------------
Rayuela       disponible
Ficciones     agotado
Pedro Páramo  disponible
Bestiario     pocas unidades
```

## Fechas

SQLite trata las fechas como texto y las maneja con funciones: `date()`, `strftime()` y `julianday()`, que convierte una fecha en un número de días, útil para restar.

```sql
SELECT titulo,
       strftime('%Y', ingreso) AS anio,
       date(ingreso, '+30 days') AS revision,
       CAST(julianday('2025-06-01') - julianday(ingreso) AS INTEGER) AS dias
FROM libros
ORDER BY id;
```

Resultado:

```text
   titulo     anio   revision   dias
------------  ----  ----------  ----
Rayuela       2025  2025-02-14   137
Ficciones     2025  2025-04-01    91
Pedro Páramo  2025  2025-04-19    73
Bestiario     2025  2025-06-04    27
```

`CAST(x AS tipo)` convierte un valor a otro tipo. `date('now')` da la fecha actual (en UTC), así que su resultado cambia cada día. PostgreSQL usa tipos reales: `ingreso + INTERVAL '30 days'`, `EXTRACT(YEAR FROM ingreso)` o restar dos `DATE` directamente.

Las funciones de esta lección actúan sobre **cada fila** por separado. También puedes usarlas en `WHERE`, por ejemplo `WHERE LENGTH(titulo) > 8`.

## Errores comunes

- **Dividir enteros** esperando decimales.
- **Olvidar el `NULL`**: un solo operando desconocido anula el cálculo.
- **Ordenar las ramas de `CASE` mal**: la primera que se cumple gana.
- **Guardar fechas como `'15/01/2025'`**: no ordenan bien y las funciones no las entienden.

## Resumen

- Las expresiones crean columnas calculadas sin cambiar la tabla.
- `||`, `UPPER`, `LENGTH` y `SUBSTR` trabajan con texto.
- `COALESCE` y `NULLIF` controlan los `NULL`.
- `CASE` elige valores; `date`, `strftime` y `julianday` manejan fechas.

## Ejercicios prácticos

### Ejercicio 1: valor del inventario

Muestra título y `precio * existencias` como `valor`, del mayor al menor.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, precio * existencias AS valor
FROM libros
ORDER BY valor DESC;
```

Resultado:

```text
   titulo     valor
------------  -----
Pedro Páramo  76000
Rayuela       75000
Bestiario     16000
Ficciones         0
```

</details>

### Ejercicio 2: etiqueta de precio

Etiqueta cada libro como `caro` (10000 o más) o `económico`.

<details><summary>Ver solución</summary>

```sql
SELECT titulo,
       CASE WHEN precio >= 10000 THEN 'caro' ELSE 'económico' END AS rango
FROM libros
ORDER BY id;
```

Resultado:

```text
   titulo       rango
------------  ---------
Rayuela       caro
Ficciones     caro
Pedro Páramo  económico
Bestiario     económico
```

</details>

### Ejercicio 3: ingresos de marzo

Lista título y fecha de los libros ingresados en marzo, usando `strftime`.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, ingreso
FROM libros
WHERE strftime('%m', ingreso) = '03'
ORDER BY ingreso;
```

Resultado:

```text
   titulo      ingreso
------------  ----------
Ficciones     2025-03-02
Pedro Páramo  2025-03-20
```

</details>
