---
title: 'Transacciones, vistas y seguridad'
course: 'sql'
slug: 'transacciones-vistas-y-seguridad'
description: 'Agrupa cambios con transacciones ACID, revierte con ROLLBACK, simplifica consultas con vistas y protege tu aplicación contra la inyección SQL.'
order: 14
lang: 'es'
published: true
---

En [Índices y rendimiento](/cursos/sql/indices-y-rendimiento) hiciste las consultas más rápidas. Quedan tres problemas de la vida real: una venta que requiere varios cambios y falla a mitad de camino, consultas largas que se repiten en todos lados y usuarios que intentan manipular tu base a través de un formulario.

## Objetivos

- Usar `BEGIN`, `COMMIT`, `ROLLBACK` y `SAVEPOINT`.
- Explicar las propiedades ACID.
- Crear y consultar vistas.
- Prevenir la inyección SQL y conocer los permisos.

## Datos de la lección

```sql
CREATE TABLE libros (
    id          INTEGER PRIMARY KEY,
    titulo      TEXT    NOT NULL,
    precio      INTEGER NOT NULL,
    existencias INTEGER NOT NULL CHECK (existencias >= 0)
);
CREATE TABLE ventas (
    id       INTEGER PRIMARY KEY,
    libro_id INTEGER NOT NULL REFERENCES libros(id),
    cantidad INTEGER NOT NULL CHECK (cantidad > 0)
);
INSERT INTO libros (id, titulo, precio, existencias) VALUES
    (1, 'Rayuela', 15000, 5),
    (2, 'Ficciones', 11000, 1);
```

## Transacciones

Vender un libro implica registrar la venta **y** restar existencias. Si solo ocurre una de las dos, los datos quedan mal. Una **transacción** agrupa sentencias para que se apliquen todas o ninguna:

```sql
BEGIN;
INSERT INTO ventas (libro_id, cantidad) VALUES (1, 2);
UPDATE libros SET existencias = existencias - 2 WHERE id = 1;
COMMIT;
SELECT titulo, existencias FROM libros WHERE id = 1;
```

Resultado:

```text
titulo   existencias
-------  -----------
Rayuela            3
```

`COMMIT` confirma los cambios; `ROLLBACK` los descarta, como si nada hubiera pasado:

```sql
BEGIN;
DELETE FROM ventas;
UPDATE libros SET existencias = 0;
ROLLBACK;
SELECT COUNT(*) AS ventas FROM ventas;
SELECT titulo, existencias FROM libros ORDER BY id;
```

Resultado:

```text
ventas
------
     1
 titulo    existencias
---------  -----------
Rayuela              3
Ficciones            1
```

Fuera de una transacción explícita, cada sentencia se confirma sola (modo *autocommit*).

Cuando una sentencia falla dentro de una transacción, SQLite deshace solo esa sentencia y la transacción sigue abierta: tu aplicación debe ejecutar `ROLLBACK`. PostgreSQL marca toda la transacción como abortada hasta que la reviertes. Por ejemplo, vender 3 ejemplares de `Ficciones` fallaría por la restricción:

<!-- check: skip -->
```sql
BEGIN;
INSERT INTO ventas (libro_id, cantidad) VALUES (2, 3);
UPDATE libros SET existencias = existencias - 3 WHERE id = 2;
ROLLBACK;
```

`SAVEPOINT` marca un punto intermedio al que puedes volver sin perder lo anterior:

```sql
BEGIN;
UPDATE libros SET precio = 16000 WHERE id = 1;
SAVEPOINT antes_de_rebaja;
UPDATE libros SET precio = 1 WHERE id = 1;
ROLLBACK TO antes_de_rebaja;
COMMIT;
SELECT precio FROM libros WHERE id = 1;
```

Resultado:

```text
precio
------
 16000
```

## ACID

- **Atomicidad:** todo o nada.
- **Consistencia:** las restricciones se cumplen antes y después.
- **Aislamiento:** las transacciones concurrentes no ven cambios sin confirmar de otras. SQLite permite un solo escritor a la vez; PostgreSQL ofrece niveles de aislamiento configurables (`READ COMMITTED` por defecto).
- **Durabilidad:** lo confirmado sobrevive a un reinicio.

## Vistas

Una **vista** es una consulta guardada con nombre. No copia datos: se evalúa cada vez que la usas.

```sql
CREATE VIEW resumen_ventas AS
SELECT l.titulo, COALESCE(SUM(v.cantidad), 0) AS vendidos, l.existencias
FROM libros AS l
LEFT JOIN ventas AS v ON v.libro_id = l.id
GROUP BY l.id, l.titulo, l.existencias;

SELECT * FROM resumen_ventas ORDER BY titulo;
```

Resultado:

```text
 titulo    vendidos  existencias
---------  --------  -----------
Ficciones         0            1
Rayuela           2            3
```

Sirven para ocultar complejidad y columnas sensibles. En SQLite son de solo lectura (salvo con disparadores). `DROP VIEW` las elimina.

## Inyección SQL

Ocurre cuando un programa arma la sentencia **pegando** texto del usuario:

```text
nombre = leer_formulario()
consulta = "SELECT * FROM usuarios WHERE nombre = '" + nombre + "'"
ejecutar(consulta)

# Si nombre es:  x' OR '1'='1
# queda:  SELECT * FROM usuarios WHERE nombre = 'x' OR '1'='1'
```

La condición siempre es verdadera y devuelve todos los usuarios. La solución son las **consultas parametrizadas**: la sentencia lleva marcadores y los valores viajan aparte, de modo que nunca se interpretan como SQL:

```text
ejecutar("SELECT * FROM usuarios WHERE nombre = ?", [nombre])
```

Los marcadores dependen de la biblioteca (`?`, `:nombre`, `$1`). Los parámetros sirven para **valores**, no para nombres de tablas o columnas: esos compáralos contra una lista permitida. Escapar a mano no es una buena alternativa.

## Permisos

Aplica el **mínimo privilegio**: el usuario de la aplicación solo debe poder hacer lo necesario. SQLite no tiene usuarios ni `GRANT`; el control son los permisos del archivo. PostgreSQL sí:

<!-- check: skip -->
```sql
CREATE ROLE tienda_web LOGIN;
GRANT SELECT ON resumen_ventas TO tienda_web;
GRANT INSERT ON ventas TO tienda_web;
```

Guarda las contraseñas solo como hashes generados por la aplicación, y haz copias de seguridad que hayas probado restaurar.

## Errores comunes

- **Olvidar `COMMIT`**: los cambios se pierden o bloquean a otros.
- **Transacciones muy largas**, que retienen bloqueos.
- **Concatenar entradas del usuario** en SQL.
- **Creer que una vista guarda datos.**
- **Usar la cuenta de administración** en la aplicación.

## Resumen

- Las transacciones aplican todo o nada; `ROLLBACK` revierte.
- ACID describe sus garantías.
- Las vistas reutilizan consultas.
- Parámetros contra la inyección y mínimo privilegio para proteger.

Con esto cierras el curso: ya sabes crear, consultar, relacionar y proteger una base de datos. El siguiente paso es practicar con datos propios y probar PostgreSQL.

## Ejercicios prácticos

### Ejercicio 1: venta atómica

Registra la venta de un ejemplar de `Ficciones` en una transacción y muestra su estado en la vista.

<details><summary>Ver solución</summary>

```sql
BEGIN;
INSERT INTO ventas (libro_id, cantidad) VALUES (2, 1);
UPDATE libros SET existencias = existencias - 1 WHERE id = 2;
COMMIT;
SELECT * FROM resumen_ventas WHERE titulo = 'Ficciones';
```

Resultado:

```text
 titulo    vendidos  existencias
---------  --------  -----------
Ficciones         1            0
```

</details>

### Ejercicio 2: deshacer una prueba

Sube todos los precios un 10 % dentro de una transacción, mira el resultado y revierte.

<details><summary>Ver solución</summary>

```sql
BEGIN;
UPDATE libros SET precio = precio + precio / 10;
SELECT titulo, precio FROM libros ORDER BY id;
ROLLBACK;
SELECT titulo, precio FROM libros ORDER BY id;
```

Resultado:

```text
 titulo    precio
---------  ------
Rayuela     17600
Ficciones   12100
 titulo    precio
---------  ------
Rayuela     16000
Ficciones   11000
```

</details>

### Ejercicio 3: vista de disponibles

Crea la vista `disponibles` con los libros que tienen existencias y consúltala.

<details><summary>Ver solución</summary>

```sql
CREATE VIEW disponibles AS
SELECT titulo, precio FROM libros WHERE existencias > 0;

SELECT * FROM disponibles ORDER BY titulo;
```

Resultado:

```text
titulo   precio
-------  ------
Rayuela   16000
```

</details>
