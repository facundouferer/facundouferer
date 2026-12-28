---
course: 'sql'
lesson: 'transacciones-vistas-y-seguridad'
slug: 'autoevaluacion-transacciones-vistas-y-seguridad'
title: 'Autoevaluación: Transacciones, vistas y seguridad'
description: 'Doce preguntas sobre COMMIT, ROLLBACK y SAVEPOINT, las propiedades ACID, las vistas, la inyección SQL y los permisos.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 17
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "5"
    code: |-
      CREATE TABLE libros (existencias INTEGER);
      INSERT INTO libros (existencias) VALUES (5);
      BEGIN;
      UPDATE libros SET existencias = 0;
      ROLLBACK;
      SELECT existencias FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`0`'
      - id: 'b'
        text: '`5`'
      - id: 'c'
        text: '`NULL`'
      - id: 'd'
        text: 'Ninguna fila'
    correctOptionId: 'b'
    explanation: >-
      `ROLLBACK` descarta todos los cambios de la transacción. Tampoco borra las
      filas que ya existían antes de `BEGIN`.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué precio queda al final?'
    # check: output "200"
    code: |-
      CREATE TABLE libros (precio INTEGER);
      INSERT INTO libros (precio) VALUES (100);
      BEGIN;
      UPDATE libros SET precio = 200;
      SAVEPOINT antes;
      UPDATE libros SET precio = 1;
      ROLLBACK TO antes;
      COMMIT;
      SELECT precio FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`100`'
      - id: 'b'
        text: '`1`'
      - id: 'c'
        text: '`200`'
      - id: 'd'
        text: '`NULL`'
    correctOptionId: 'c'
    explanation: >-
      `ROLLBACK TO` deshace solo lo posterior al punto marcado. El cambio a 200
      es anterior y lo confirma `COMMIT`.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'La atomicidad significa que una transacción se aplica completa o no se aplica.'
    correctAnswer: true
    explanation: >-
      Es la propiedad de todo o nada.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué propiedad ACID garantiza que lo confirmado sobreviva a un reinicio?'
    options:
      - id: 'a'
        text: 'Atomicidad.'
      - id: 'b'
        text: 'Consistencia.'
      - id: 'c'
        text: 'Aislamiento.'
      - id: 'd'
        text: 'Durabilidad.'
    correctOptionId: 'd'
    explanation: >-
      Durabilidad: una vez hecho `COMMIT`, el cambio permanece.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Una vista guarda una copia de los datos, que no cambia cuando cambia la tabla.'
    # check: output "20"
    code: |-
      CREATE TABLE libros (precio INTEGER);
      INSERT INTO libros (precio) VALUES (10);
      CREATE VIEW precios AS SELECT precio FROM libros;
      UPDATE libros SET precio = 20;
      SELECT precio FROM precios;
    codeLanguage: 'sql'
    correctAnswer: false
    explanation: >-
      Una vista es una consulta guardada: se evalúa cada vez que se usa, así que
      muestra 20.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué ocurre con el `UPDATE` sobre la vista en SQLite, sin disparadores?'
    # check: error "because it is a view"
    code: |-
      CREATE TABLE libros (precio INTEGER);
      CREATE VIEW precios AS SELECT precio FROM libros;
      UPDATE precios SET precio = 20;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Falla: las vistas son de solo lectura.'
      - id: 'b'
        text: 'Actualiza la tabla `libros`.'
      - id: 'c'
        text: 'Actualiza la vista y deja la tabla igual.'
      - id: 'd'
        text: 'Convierte la vista en una tabla.'
    correctOptionId: 'a'
    explanation: >-
      En SQLite una vista no se puede modificar directamente.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Cuál es la defensa adecuada contra la inyección SQL al buscar por un nombre escrito por el usuario?'
    options:
      - id: 'a'
        text: 'Poner el texto del usuario entre comillas dobles al concatenar.'
      - id: 'b'
        text: 'Escapar a mano las comillas antes de concatenar.'
      - id: 'c'
        text: 'Usar una consulta parametrizada y pasar el valor aparte.'
      - id: 'd'
        text: 'Guardar la consulta concatenada como una vista.'
    correctOptionId: 'c'
    explanation: >-
      Con parámetros, el valor viaja aparte y nunca se interpreta como SQL.
      Escapar a mano no es una buena alternativa.
  - kind: 'true-false'
    id: 'q8'
    prompt: 'Los parámetros de una consulta también sirven para elegir el nombre de la tabla.'
    correctAnswer: false
    explanation: >-
      Sirven para valores. Un nombre de tabla o de columna se compara contra una
      lista permitida.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Si una entrada es `x'' OR ''1''=''1` y el programa la concatena en `WHERE nombre = ''...''`, ¿qué devuelve la consulta?'
    # check-setup: "CREATE TABLE usuarios (nombre TEXT); INSERT INTO usuarios VALUES ('ana'), ('bruno');"
    # check: prints "ana\nbruno"
    code: |-
      SELECT nombre FROM usuarios
      WHERE nombre = 'x' OR '1'='1'
      ORDER BY nombre;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: 'Solo un usuario llamado `x`.'
      - id: 'b'
        text: 'Todos los usuarios.'
      - id: 'c'
        text: 'Ningún usuario.'
      - id: 'd'
        text: 'Un error de sintaxis.'
    correctOptionId: 'b'
    explanation: >-
      `'1'='1'` siempre es verdadero, así que el `OR` deja pasar todas las
      filas. El texto del usuario pasó a ser parte de la sentencia.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Qué pide el principio de mínimo privilegio?'
    options:
      - id: 'a'
        text: 'Que la aplicación use la cuenta de administración.'
      - id: 'b'
        text: 'Que todos los usuarios puedan leer todas las tablas.'
      - id: 'c'
        text: 'Que las contraseñas sean lo más cortas posible.'
      - id: 'd'
        text: 'Que cada usuario tenga solo los permisos que necesita.'
    correctOptionId: 'd'
    explanation: >-
      Así, si la cuenta se ve comprometida, el daño posible es menor.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'SQLite no tiene usuarios ni `GRANT`: el acceso se controla con los permisos del archivo.'
    correctAnswer: true
    explanation: >-
      PostgreSQL sí ofrece roles y `GRANT`.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Fuera de una transacción explícita, un cambio queda pendiente hasta que se escribe `COMMIT`.'
    correctAnswer: false
    explanation: >-
      Sin `BEGIN`, cada sentencia se confirma sola: es el modo *autocommit*.
---
