---
course: 'sql'
lesson: 'funciones-y-expresiones'
slug: 'autoevaluacion-funciones-y-expresiones'
title: 'Autoevaluación: Funciones y expresiones'
description: 'Doce preguntas sobre aritmética, funciones de texto y fecha, el manejo de NULL con COALESCE y NULLIF, y el orden de las ramas de CASE.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 16
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra esta consulta?'
    # check: prints "3|3.5|1"
    code: |-
      SELECT 7 / 2 AS a, 7 / 2.0 AS b, 7 % 2 AS c;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`a` = 3.5, `b` = 3.5 y `c` = 1'
      - id: 'b'
        text: '`a` = 4, `b` = 3.5 y `c` = 0'
      - id: 'c'
        text: '`a` = 3, `b` = 3.5 y `c` = 1'
      - id: 'd'
        text: '`a` = 3, `b` = 3 y `c` = 1'
    correctOptionId: 'c'
    explanation: >-
      La división entre dos enteros descarta los decimales. Con un operando
      decimal se conservan, y `%` da el resto.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra la consulta final?'
    # check: output "900"
    code: |-
      CREATE TABLE libros (precio INTEGER, descuento INTEGER);
      INSERT INTO libros (precio, descuento) VALUES (900, NULL);
      SELECT precio - precio * COALESCE(descuento, 0) / 100 FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`900`'
      - id: 'b'
        text: '`NULL`'
      - id: 'c'
        text: '`0`'
      - id: 'd'
        text: '`800`'
    correctOptionId: 'a'
    explanation: >-
      `COALESCE` devuelve el primer valor que no sea `NULL`, o sea `0`. Se
      descuenta el 0 % y el precio queda igual.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Si `descuento` es `NULL`, la expresión `precio - descuento` también es `NULL`.'
    correctAnswer: true
    explanation: >-
      Un solo operando desconocido anula el cálculo. Para evitarlo se usa
      `COALESCE`.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'Un libro sin existencias debería figurar como `agotado`. ¿Qué muestra la consulta?'
    # check: output "pocas"
    code: |-
      CREATE TABLE libros (existencias INTEGER);
      INSERT INTO libros (existencias) VALUES (0);
      SELECT CASE
          WHEN existencias < 3 THEN 'pocas'
          WHEN existencias = 0 THEN 'agotado'
          ELSE 'disponible'
      END
      FROM libros;
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`agotado`, por ser la condición más precisa.'
      - id: 'b'
        text: '`pocas`, porque esa rama se cumple primero.'
      - id: 'c'
        text: '`disponible`, porque hay dos ramas verdaderas.'
      - id: 'd'
        text: '`NULL`, porque las ramas se contradicen.'
    correctOptionId: 'b'
    explanation: >-
      `CASE` evalúa las ramas en orden y gana la primera verdadera. La condición
      `existencias = 0` tiene que ir antes que `existencias < 3`.
  - kind: 'true-false'
    id: 'q5'
    prompt: 'Esta consulta muestra `NULL`.'
    # check: output "NULL"
    code: |-
      SELECT CASE WHEN 1 > 2 THEN 'si' END;
    codeLanguage: 'sql'
    correctAnswer: true
    explanation: >-
      Ninguna rama se cumple y no hay `ELSE`, así que `CASE` devuelve `NULL`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "Ray-ABC"
    code: |-
      SELECT SUBSTR('Rayuela', 1, 3) || '-' || UPPER('abc');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`ayu-ABC`'
      - id: 'b'
        text: '`Rayu-ABC`'
      - id: 'c'
        text: '`Ray-abc`'
      - id: 'd'
        text: '`Ray-ABC`'
    correctOptionId: 'd'
    explanation: >-
      `SUBSTR` empieza a contar en 1 y toma 3 caracteres. `||` une los textos y
      `UPPER` pasa a mayúsculas.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '¿Qué muestra esta consulta en SQLite?'
    # check: output "áRBOL"
    code: |-
      SELECT UPPER('árbol');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`áRBOL`'
      - id: 'b'
        text: '`ÁRBOL`'
      - id: 'c'
        text: '`Árbol`'
      - id: 'd'
        text: '`árbol`'
    correctOptionId: 'a'
    explanation: >-
      En SQLite, `UPPER` y `LOWER` solo transforman letras ASCII, así que la
      `á` queda igual. PostgreSQL sí convierte las letras con acento.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Para qué sirve escribir `total / NULLIF(cantidad, 0)`?'
    options:
      - id: 'a'
        text: 'Para reemplazar una `cantidad` desconocida por cero.'
      - id: 'b'
        text: 'Para dividir por `NULL` en lugar de dividir por cero.'
      - id: 'c'
        text: 'Para que la división conserve los decimales.'
      - id: 'd'
        text: 'Para redondear el resultado cuando `cantidad` es cero.'
    correctOptionId: 'b'
    explanation: >-
      `NULLIF(a, b)` devuelve `NULL` si ambos son iguales. Con `cantidad` en 0
      el resultado queda `NULL` y se evita la división por cero.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "03"
    code: |-
      SELECT strftime('%m', '2025-03-20');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`20`'
      - id: 'b'
        text: '`2025`'
      - id: 'c'
        text: '`03`'
      - id: 'd'
        text: '`3.20`'
    correctOptionId: 'c'
    explanation: >-
      `%m` extrae el mes con dos cifras; `%Y` extrae el año. Por eso se compara
      con `'03'`.
  - kind: 'true-false'
    id: 'q10'
    prompt: 'Las fechas guardadas como texto `''DD/MM/AAAA''` se ordenan correctamente y las funciones de fecha las entienden.'
    correctAnswer: false
    explanation: >-
      El formato que ordena bien y que las funciones entienden es `AAAA-MM-DD`.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué muestra esta consulta?'
    # check: output "2025-02-14"
    code: |-
      SELECT date('2025-01-15', '+30 days');
    codeLanguage: 'sql'
    options:
      - id: 'a'
        text: '`2025-01-45`'
      - id: 'b'
        text: '`2025-02-15`'
      - id: 'c'
        text: '`2025-04-15`'
      - id: 'd'
        text: '`2025-02-14`'
    correctOptionId: 'd'
    explanation: >-
      A enero le quedan 16 días después del 15; los 14 restantes llevan al 14 de
      febrero.
  - kind: 'true-false'
    id: 'q12'
    prompt: 'Calcular `precio * 1.21` en un `SELECT` cambia el precio guardado en la tabla.'
    correctAnswer: false
    explanation: >-
      Una expresión en `SELECT` crea una columna calculada en el resultado. Para
      cambiar lo guardado hace falta `UPDATE`.
---
