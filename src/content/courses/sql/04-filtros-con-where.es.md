---
title: 'Filtros con WHERE'
course: 'sql'
slug: 'filtros-con-where'
description: 'Filtra filas con comparaciones, AND, OR, NOT, IN, BETWEEN y LIKE, y evita las trampas de la lógica de tres valores que produce NULL.'
order: 4
lang: 'es'
published: true
---

En [Insertar y consultar datos](/cursos/sql/insertar-y-consultar-datos) elegiste columnas y ordenaste filas, pero siempre recibías todas. El problema ahora es quedarse solo con las filas que cumplen una condición: los libros baratos, los de un autor o los que tienen existencias.

## Objetivos

- Filtrar con `WHERE` y los operadores de comparación.
- Combinar condiciones con `AND`, `OR` y `NOT`, con paréntesis.
- Usar `IN`, `BETWEEN` y `LIKE`.
- Entender la lógica de tres valores y la trampa de `NOT IN` con `NULL`.

## Datos de la lección

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    autor       TEXT    NOT NULL,
    anio        INTEGER NOT NULL,
    precio      INTEGER NOT NULL,
    existencias INTEGER NOT NULL,
    genero      TEXT
);
INSERT INTO libros (titulo, autor, anio, precio, existencias, genero) VALUES
    ('Rayuela', 'Cortázar', 1963, 15000, 5, 'novela'),
    ('Ficciones', 'Borges', 1944, 11000, 0, 'cuento'),
    ('Pedro Páramo', 'Rulfo', 1955, 9500, 8, 'novela'),
    ('Cien años de soledad', 'García Márquez', 1967, 18000, 3, 'novela'),
    ('La casa de los espíritus', 'Allende', 1982, 16500, 0, NULL),
    ('Bestiario', 'Cortázar', 1951, 8000, 2, 'cuento');
```

## WHERE y comparaciones

`WHERE` se escribe después de `FROM` y antes de `ORDER BY`. Cada fila se evalúa y solo pasan las que dan verdadero. Los operadores son `=`, `<>` (distinto, también `!=`), `<`, `<=`, `>` y `>=`.

```sql
SELECT titulo, precio
FROM libros
WHERE precio < 11000
ORDER BY precio;
```

Resultado:

```text
   titulo     precio
------------  ------
Bestiario       8000
Pedro Páramo    9500
```

El texto se compara entre comillas simples y en SQLite distingue mayúsculas: `'cortázar'` no es igual a `'Cortázar'`.

## AND, OR y NOT

`AND` exige que se cumplan ambas condiciones; `OR`, al menos una; `NOT` la invierte. `AND` se evalúa antes que `OR`, así que usa paréntesis para decir lo que quieres:

```sql
SELECT titulo, genero, existencias
FROM libros
WHERE (genero = 'cuento' OR autor = 'Rulfo') AND existencias > 0
ORDER BY titulo;
```

Resultado:

```text
   titulo     genero  existencias
------------  ------  -----------
Bestiario     cuento            2
Pedro Páramo  novela            8
```

Sin paréntesis, la consulta habría significado "cuentos, o bien libros de Rulfo con existencias", e incluiría a `Ficciones`, que no tiene ninguna.

## IN y BETWEEN

`IN` comprueba pertenencia a una lista. `BETWEEN a AND b` incluye **ambos extremos**:

```sql
SELECT titulo, anio
FROM libros
WHERE autor IN ('Borges', 'Allende') OR anio BETWEEN 1951 AND 1955
ORDER BY anio;
```

Resultado:

```text
         titulo           anio
------------------------  ----
Ficciones                 1944
Bestiario                 1951
Pedro Páramo              1955
La casa de los espíritus  1982
```

## LIKE: patrones de texto

`LIKE` compara con un patrón: `%` representa cualquier cantidad de caracteres y `_` exactamente uno.

```sql
SELECT titulo
FROM libros
WHERE titulo LIKE 'c%' OR titulo LIKE '%ario'
ORDER BY titulo;
```

Resultado:

```text
       titulo
--------------------
Bestiario
Cien años de soledad
```

En SQLite, `LIKE` ignora mayúsculas solo para las letras sin acento (ASCII). En PostgreSQL distingue mayúsculas; para ignorarlas existe `ILIKE`.

## NULL y la lógica de tres valores

`NULL` significa "desconocido". Comparar algo con un desconocido no da verdadero ni falso, sino **desconocido**, y `WHERE` descarta esas filas. Por eso esta consulta no devuelve ningún libro, aunque uno no tiene género:

```sql
SELECT titulo FROM libros WHERE genero = NULL;
```

No se imprime nada. La forma correcta es `IS NULL` o `IS NOT NULL`:

```sql
SELECT titulo FROM libros WHERE genero IS NULL;
```

Resultado:

```text
         titulo
------------------------
La casa de los espíritus
```

También `genero <> 'novela'` excluye las filas con `NULL`: no se sabe si el género desconocido es distinto. Para incluirlas:

```sql
SELECT titulo, genero
FROM libros
WHERE genero <> 'novela' OR genero IS NULL
ORDER BY titulo;
```

Resultado:

```text
         titulo           genero
------------------------  ------
Bestiario                 cuento
Ficciones                 cuento
La casa de los espíritus  NULL
```

`NOT` de desconocido sigue siendo desconocido. `AND` da falso si alguna parte es falsa y `OR` da verdadero si alguna es verdadera; en los demás casos con `NULL` el resultado es desconocido.

### La trampa de NOT IN

`x NOT IN ('a', NULL)` equivale a `x <> 'a' AND x <> NULL`. La segunda parte es desconocida, así que **nunca** es verdadero:

```sql
SELECT titulo FROM libros WHERE autor NOT IN ('Borges', NULL);
```

No devuelve filas. Revisa que las listas de `NOT IN` no contengan `NULL`.

## Errores comunes

- **Escribir `= NULL`.** Usa `IS NULL`.
- **Mezclar `AND` y `OR` sin paréntesis.** El resultado puede ser otro.
- **Olvidar que `BETWEEN` incluye los extremos** o poner el mayor primero: entonces no devuelve nada.
- **Usar `NOT IN` con `NULL` en la lista.** No devuelve filas.

## Resumen

- `WHERE` conserva las filas cuya condición es verdadera.
- `AND` tiene prioridad sobre `OR`.
- `IN`, `BETWEEN` y `LIKE` simplifican listas, rangos y patrones.
- `NULL` produce desconocido; se comprueba con `IS NULL`.

## Ejercicios prácticos

### Ejercicio 1: disponibles y accesibles

Muestra título y precio de los libros con existencias y precio entre 9000 y 16000, del más barato al más caro.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, precio
FROM libros
WHERE existencias > 0 AND precio BETWEEN 9000 AND 16000
ORDER BY precio;
```

Resultado:

```text
   titulo     precio
------------  ------
Pedro Páramo    9500
Rayuela        15000
```

</details>

### Ejercicio 2: patrón de título

Lista los títulos cuya segunda letra es `i`.

<details><summary>Ver solución</summary>

```sql
SELECT titulo
FROM libros
WHERE titulo LIKE '_i%'
ORDER BY titulo;
```

Resultado:

```text
       titulo
--------------------
Cien años de soledad
Ficciones
```

</details>

### Ejercicio 3: todo menos cuentos

Muestra los libros que no son de género `cuento`, incluidos los que no tienen género.

<details><summary>Ver solución</summary>

```sql
SELECT titulo, genero
FROM libros
WHERE genero IS NULL OR genero <> 'cuento'
ORDER BY titulo;
```

Resultado:

```text
         titulo           genero
------------------------  ------
Cien años de soledad      novela
La casa de los espíritus  NULL
Pedro Páramo              novela
Rayuela                   novela
```

</details>
