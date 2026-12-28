---
title: 'Actualizar y borrar datos'
course: 'sql'
slug: 'actualizar-y-borrar-datos'
description: 'Modifica y elimina filas con UPDATE y DELETE sin accidentes: comprueba antes la condición, usa RETURNING y conoce el riesgo de olvidar WHERE.'
order: 5
lang: 'es'
published: true
---

En [Filtros con WHERE](/cursos/sql/filtros-con-where) aprendiste a elegir exactamente qué filas te interesan. Esa habilidad se vuelve crítica ahora: los precios suben, se venden ejemplares y hay libros que se retiran del catálogo. El problema es cambiar o borrar **solo** lo que corresponde.

## Objetivos

- Cambiar datos con `UPDATE ... SET`.
- Eliminar filas con `DELETE FROM`.
- Comprobar la condición antes de modificar.
- Ver las filas afectadas con `RETURNING`.

## Datos de la lección

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    autor       TEXT    NOT NULL,
    precio      INTEGER NOT NULL CHECK (precio > 0),
    existencias INTEGER NOT NULL CHECK (existencias >= 0)
);
INSERT INTO libros (titulo, autor, precio, existencias) VALUES
    ('Rayuela', 'Cortázar', 15000, 5),
    ('Ficciones', 'Borges', 11000, 0),
    ('Pedro Páramo', 'Rulfo', 9500, 8),
    ('Cien años de soledad', 'García Márquez', 18000, 3),
    ('Bestiario', 'Cortázar', 8000, 2);
```

## UPDATE

La forma es `UPDATE tabla SET columna = valor WHERE condición`. El valor puede usar el valor actual de la columna. Puedes cambiar varias columnas separándolas con comas:

```sql
UPDATE libros
SET precio = 16000, existencias = existencias + 10
WHERE id = 1;

SELECT titulo, precio, existencias FROM libros WHERE id = 1;
```

Resultado:

```text
titulo   precio  existencias
-------  ------  -----------
Rayuela   16000           15
```

`existencias + 10` se calcula con el valor que tenía la fila antes del cambio. En la próxima lección verás en detalle las expresiones.

Identificar la fila por su clave primaria (`id`) es la forma más segura: el título puede repetirse, la clave no.

### Mira antes de cambiar

Antes de un `UPDATE` o `DELETE`, ejecuta un `SELECT` con el mismo `WHERE` y revisa qué filas salen:

```sql
SELECT titulo, precio FROM libros WHERE autor = 'Cortázar' ORDER BY titulo;
```

Resultado:

```text
 titulo    precio
---------  ------
Bestiario    8000
Rayuela     16000
```

Si son las que esperabas, haces el cambio. Con `RETURNING` la propia sentencia devuelve las filas modificadas, ya con sus valores nuevos:

```sql
UPDATE libros
SET precio = precio + 1000
WHERE autor = 'Cortázar'
RETURNING titulo, precio;
```

Resultado:

```text
 titulo    precio
---------  ------
Rayuela     17000
Bestiario    9000
```

`RETURNING` existe en SQLite 3.35 o posterior y en PostgreSQL, pero no forma parte del estándar. El orden en que devuelve las filas no está garantizado.

### Sin WHERE se cambia todo

Un `UPDATE` sin `WHERE` modifica **todas** las filas. Este, que no se ejecuta en el curso, pondría cero existencias en el catálogo completo:

<!-- check: skip -->
```sql
UPDATE libros SET existencias = 0;
```

Las restricciones también actúan aquí. Si un cambio las viola, la sentencia completa se cancela y no queda ninguna fila a medias. Esta falla a propósito, porque dejaría existencias negativas:

<!-- check: skip -->
```sql
UPDATE libros SET existencias = existencias - 4;
```

```text
Error: CHECK constraint failed: existencias >= 0
```

## DELETE

`DELETE FROM tabla WHERE condición` elimina filas completas. No hay columnas que indicar:

```sql
DELETE FROM libros
WHERE existencias = 0
RETURNING id, titulo;
```

Resultado:

```text
id   titulo
--  ---------
 2  Ficciones
```

Comprueba el resultado final:

```sql
SELECT id, titulo, existencias FROM libros ORDER BY id;
```

Resultado:

```text
id         titulo         existencias
--  --------------------  -----------
 1  Rayuela                        15
 3  Pedro Páramo                    8
 4  Cien años de soledad            3
 5  Bestiario                       2
```

Ficciones ya no está. `DELETE` sin `WHERE` vacía la tabla, pero la conserva; `DROP TABLE` elimina también su estructura. PostgreSQL además ofrece `TRUNCATE` para vaciar tablas grandes; SQLite no lo tiene.

Un borrado no se deshace solo. Tienes copias de seguridad y, como verás en la lección `Transacciones, vistas y seguridad`, puedes agrupar cambios y revertirlos antes de confirmarlos.

### Borrado lógico

A veces no conviene borrar de verdad: un libro descatalogado puede seguir figurando en ventas antiguas. Entonces se agrega una columna `activo` y se "borra" con un `UPDATE ... SET activo = 0`, filtrando luego con `WHERE activo = 1`.

## Errores comunes

- **Olvidar `WHERE`.** Cambia o borra todo.
- **Usar `=` con `NULL` en la condición.** No coincide con nada; usa `IS NULL`.
- **Filtrar por un dato repetible** como el título cuando quieres una sola fila: usa la clave primaria.
- **Escribir `AND` entre asignaciones.** `SET precio = 1 AND existencias = 2` no hace dos cambios; separa con comas.

## Resumen

- `UPDATE ... SET ... WHERE` modifica filas; `DELETE FROM ... WHERE` las elimina.
- Sin `WHERE` se afecta la tabla entera.
- Prueba la condición con `SELECT` y usa `RETURNING` para ver el resultado.
- Las restricciones cancelan la sentencia completa si una fila las viola.

## Ejercicios prácticos

### Ejercicio 1: registrar una venta

Se vendieron 2 ejemplares de `Pedro Páramo`. Réstalos de las existencias y muestra el resultado.

<details><summary>Ver solución</summary>

```sql
UPDATE libros
SET existencias = existencias - 2
WHERE titulo = 'Pedro Páramo'
RETURNING titulo, existencias;
```

Resultado:

```text
   titulo     existencias
------------  -----------
Pedro Páramo            6
```

</details>

### Ejercicio 2: rebaja selectiva

Resta 500 al precio de los libros de más de 10000 y muestra los precios ordenados por `id`.

<details><summary>Ver solución</summary>

```sql
UPDATE libros SET precio = precio - 500 WHERE precio > 10000;
SELECT titulo, precio FROM libros ORDER BY id;
```

Resultado:

```text
       titulo         precio
--------------------  ------
Rayuela                16500
Pedro Páramo            9500
Cien años de soledad   17500
Bestiario               9000
```

</details>

### Ejercicio 3: retirar un libro

Borra el libro con `id` 5 y muestra cuál fue.

<details><summary>Ver solución</summary>

```sql
DELETE FROM libros WHERE id = 5 RETURNING titulo;
```

Resultado:

```text
 titulo
---------
Bestiario
```

</details>
