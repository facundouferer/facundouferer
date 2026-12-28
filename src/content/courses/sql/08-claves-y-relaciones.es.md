---
title: 'Claves y relaciones'
course: 'sql'
slug: 'claves-y-relaciones'
description: 'Relaciona tablas con claves primarias y foráneas, modela uno a muchos y muchos a muchos, y decide qué pasa al borrar una fila referenciada.'
order: 8
lang: 'es'
published: true
---

En [Agregaciones y GROUP BY](/cursos/sql/agregaciones-y-group-by) resumiste una sola tabla. En ella, cada libro repetía el nombre de su autor. Si el autor se escribe mal en una fila, se vuelve "otro autor", y no hay dónde guardar su país. La solución es separar los datos en tablas y **relacionarlas** con claves.

## Objetivos

- Distinguir clave primaria, clave natural, clave sustituta y clave compuesta.
- Declarar claves foráneas y activar su comprobación en SQLite.
- Modelar relaciones uno a muchos y muchos a muchos.
- Elegir qué ocurre al borrar o cambiar una fila referenciada.

## Claves primarias

Una **clave primaria** identifica cada fila: es única y no puede ser `NULL`. Cada tabla tiene como máximo una, formada por una o varias columnas.

- **Natural:** un dato del mundo real, como el ISBN. Puede cambiar o faltar.
- **Sustituta:** un número sin significado, como `id`. Es la opción habitual.

En SQLite, una columna `INTEGER PRIMARY KEY` es el identificador interno de la fila y se numera sola; puede reutilizar números de filas borradas al final. Agregar `AUTOINCREMENT` impide reutilizarlos, con un costo extra. En PostgreSQL la forma estándar es `GENERATED ALWAYS AS IDENTITY`.

Atención a una rareza de SQLite: en tablas normales, una clave primaria que no sea `INTEGER` admite `NULL`. Declara `NOT NULL` en ese caso.

## Claves foráneas

Una **clave foránea** es una columna cuyos valores deben existir en la clave primaria (o una columna única) de otra tabla. Así se garantiza que no queden referencias rotas.

SQLite **no las comprueba por defecto**. Hay que activarlo en cada conexión:

```sql
PRAGMA foreign_keys = ON;
```

PostgreSQL las comprueba siempre.

## Uno a muchos

Un autor escribe muchos libros; cada libro, en nuestro modelo, tiene un autor. La clave foránea va en el lado **muchos**:

```sql
CREATE TABLE autores (
    id     INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL UNIQUE,
    pais   TEXT NOT NULL
);
CREATE TABLE libros (
    id       INTEGER PRIMARY KEY,
    titulo   TEXT    NOT NULL,
    autor_id INTEGER NOT NULL REFERENCES autores(id) ON DELETE RESTRICT,
    precio   INTEGER NOT NULL
);
INSERT INTO autores (id, nombre, pais) VALUES
    (1, 'Julio Cortázar', 'Argentina'),
    (2, 'Juan Rulfo', 'México');
INSERT INTO libros (titulo, autor_id, precio) VALUES
    ('Rayuela', 1, 15000),
    ('Bestiario', 1, 8000),
    ('Pedro Páramo', 2, 9500);
SELECT * FROM libros;
```

Resultado:

```text
id     titulo     autor_id  precio
--  ------------  --------  ------
 1  Rayuela              1   15000
 2  Bestiario            1    8000
 3  Pedro Páramo         2    9500
```

Cada libro guarda solo el número de su autor. El país vive en un único lugar. En la próxima lección verás cómo juntar ambas tablas en un resultado.

Esta inserción falla porque no hay autor 99:

<!-- check: skip -->
```sql
INSERT INTO libros (titulo, autor_id, precio) VALUES ('Fantasma', 99, 1000);
```

```text
Error: FOREIGN KEY constraint failed
```

## ON DELETE y ON UPDATE

La acción decide qué pasa con las filas hijas cuando la fila padre cambia o se borra:

| Acción | Efecto en las filas hijas |
| --- | --- |
| `RESTRICT` / `NO ACTION` | no permite borrar si hay hijas (por defecto, `NO ACTION`) |
| `CASCADE` | las borra o actualiza también |
| `SET NULL` | pone la clave foránea en `NULL` |

Por `RESTRICT`, borrar a Cortázar falla mientras tenga libros:

<!-- check: skip -->
```sql
DELETE FROM autores WHERE id = 1;
```

```text
Error: FOREIGN KEY constraint failed
```

## Muchos a muchos

Un pedido contiene varios libros y cada libro aparece en muchos pedidos. No alcanza con una clave foránea: se necesita una **tabla intermedia** con una fila por cada par. Su clave primaria es **compuesta**:

```sql
CREATE TABLE pedidos (
    id      INTEGER PRIMARY KEY,
    cliente TEXT NOT NULL,
    fecha   TEXT NOT NULL
);
CREATE TABLE detalle (
    pedido_id INTEGER NOT NULL REFERENCES pedidos(id) ON DELETE CASCADE,
    libro_id  INTEGER NOT NULL REFERENCES libros(id),
    cantidad  INTEGER NOT NULL CHECK (cantidad > 0),
    PRIMARY KEY (pedido_id, libro_id)
);
INSERT INTO pedidos (id, cliente, fecha) VALUES (1, 'Ana', '2025-06-01'), (2, 'Bruno', '2025-06-02');
INSERT INTO detalle (pedido_id, libro_id, cantidad) VALUES (1, 1, 1), (1, 3, 2), (2, 1, 1);
SELECT * FROM detalle ORDER BY pedido_id, libro_id;
```

Resultado:

```text
pedido_id  libro_id  cantidad
---------  --------  --------
        1         1         1
        1         3         2
        2         1         1
```

La clave compuesta impide repetir el mismo libro en el mismo pedido. Con `ON DELETE CASCADE`, borrar un pedido elimina su detalle:

```sql
DELETE FROM pedidos WHERE id = 1;
SELECT * FROM detalle ORDER BY pedido_id, libro_id;
```

Resultado:

```text
pedido_id  libro_id  cantidad
---------  --------  --------
        2         1         1
```

Una relación **uno a uno** se logra con una clave foránea que además sea `UNIQUE`.

## Errores comunes

- **Olvidar `PRAGMA foreign_keys = ON`** en SQLite: las referencias rotas se aceptan.
- **Poner la clave foránea en el lado "uno".**
- **Guardar listas en una columna** como `'1,3'` en vez de usar una tabla intermedia.
- **Usar `CASCADE` sin pensar**: un borrado puede llevarse muchos datos.

## Resumen

- La clave primaria identifica; la foránea referencia.
- En SQLite hay que activar las claves foráneas.
- Uno a muchos: clave en el lado muchos. Muchos a muchos: tabla intermedia.
- `ON DELETE` define si se bloquea, se propaga o se anula.

## Ejercicios prácticos

### Ejercicio 1: reseñas

Crea `resenas` con clave foránea a `libros` (con `ON DELETE CASCADE`) y una puntuación de 1 a 5. Agrega una y muéstrala.

<details><summary>Ver solución</summary>

```sql
CREATE TABLE resenas (
    id         INTEGER PRIMARY KEY,
    libro_id   INTEGER NOT NULL REFERENCES libros(id) ON DELETE CASCADE,
    puntuacion INTEGER NOT NULL CHECK (puntuacion BETWEEN 1 AND 5)
);
INSERT INTO resenas (libro_id, puntuacion) VALUES (2, 4);
SELECT * FROM resenas;
```

Resultado:

```text
id  libro_id  puntuacion
--  --------  ----------
 1         2           4
```

</details>

### Ejercicio 2: borrar un libro reseñado

Borra el libro 2 y comprueba que su reseña desapareció.

<details><summary>Ver solución</summary>

```sql
DELETE FROM libros WHERE id = 2;
SELECT COUNT(*) AS resenas_restantes FROM resenas;
```

Resultado:

```text
resenas_restantes
-----------------
                0
```

El libro 2 no figuraba en ningún pedido; si estuviera, la clave foránea de `detalle` habría bloqueado el borrado.

</details>

### Ejercicio 3: unidades por libro

Sobre `detalle`, muestra cuántas unidades se pidieron de cada `libro_id`.

<details><summary>Ver solución</summary>

```sql
SELECT libro_id, SUM(cantidad) AS unidades
FROM detalle
GROUP BY libro_id
ORDER BY libro_id;
```

Resultado:

```text
libro_id  unidades
--------  --------
       1         1
```

</details>
