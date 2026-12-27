---
course: 'c'
lesson: 'actualizacion-de-archivos-maestros'
slug: 'autoevaluacion-actualizacion-de-archivos-maestros'
title: 'Autoevaluación: Actualización de Archivos Maestros'
description: 'Dieciséis preguntas sobre maestro y novedades, altas, bajas y modificaciones, novedades inválidas, reemplazo seguro y modificación en el lugar.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué guarda un archivo de novedades?'
    options:
      - id: 'a'
        text: 'El estado actual de todos los registros.'
      - id: 'b'
        text: 'Una copia de seguridad del maestro.'
      - id: 'c'
        text: 'Los cambios ocurridos desde la última actualización.'
      - id: 'd'
        text: 'La posición de cada registro.'
    correctOptionId: 'c'
    explanation: >-
      El maestro guarda el estado y las novedades guardan lo que pasó: altas,
      bajas y modificaciones.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Cuál de estas novedades es inválida?'
    options:
      - id: 'a'
        text: 'Una baja de un código que existe.'
      - id: 'b'
        text: 'Un alta de un código que ya existe.'
      - id: 'c'
        text: 'Una modificación de un código que existe.'
      - id: 'd'
        text: 'Un alta de un código que no existe.'
    correctOptionId: 'b'
    explanation: >-
      El alta exige que la clave no esté en el maestro. La baja y la
      modificación exigen lo contrario.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Por qué la actualización secuencial escribe un maestro nuevo?'
    options:
      - id: 'a'
        text: 'Porque no se puede insertar ni quitar un registro en el medio de un archivo.'
      - id: 'b'
        text: 'Porque fread borra lo que lee.'
      - id: 'c'
        text: 'Porque los archivos solo se pueden abrir una vez.'
      - id: 'd'
        text: 'Para que ocupe menos.'
    correctOptionId: 'a'
    explanation: >-
      Un archivo no tiene una operación que haga lugar o cierre un hueco. Copiar
      a uno nuevo permite agregar y omitir registros.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'El maestro señala la clave 20 y las novedades, la 15. ¿Qué clave se procesa?'
    options:
      - id: 'a'
        text: '20'
      - id: 'b'
        text: '15'
      - id: 'c'
        text: 'Las dos a la vez.'
      - id: 'd'
        text: 'Ninguna: es un error.'
    correctOptionId: 'b'
    explanation: >-
      Se procesa siempre la menor. Como el maestro ya va por 20, la clave 15 no
      existe en él: solo es válida si empieza con un alta.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Maestro: 7 con stock 10. Novedades: `7 M +5`, `7 M -3`. ¿Qué se escribe en el maestro nuevo?'
    options:
      - id: 'a'
        text: '7 con 15 y 7 con 12'
      - id: 'b'
        text: '7 con 15'
      - id: 'c'
        text: '7 con 7'
      - id: 'd'
        text: '7 con 12'
    correctOptionId: 'd'
    explanation: >-
      Se aplican todas las novedades de la clave antes de escribir, y se escribe
      una sola vez: 10 + 5 - 3.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué indica `existe` cuando termina este ciclo?'
    code: |-
      while (v.codigo == clave) {
          aplicar(&v, &actual, &existe);
          leer_novedad(novedades, &v);
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Si quedan novedades.'
      - id: 'b'
        text: 'Si la última novedad fue válida.'
      - id: 'c'
        text: 'Si el registro tiene que quedar en el maestro nuevo.'
      - id: 'd'
        text: 'Si el archivo maestro terminó.'
    correctOptionId: 'c'
    explanation: >-
      Cada alta la pone en verdadero y cada baja en falso. Al final resume si el
      registro está presente.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Una clave que no está en el maestro tiene las novedades `A 30` y `B`, en ese orden. ¿Qué pasa?'
    options:
      - id: 'a'
        text: 'Las dos son inválidas.'
      - id: 'b'
        text: 'Solo la baja es inválida.'
      - id: 'c'
        text: 'Se escribe con 30.'
      - id: 'd'
        text: 'Las dos son válidas y el registro no se escribe.'
    correctOptionId: 'd'
    explanation: >-
      El alta lo crea y la baja lo elimina. Al terminar, existe es falso.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Para qué sirve la clave alta en este programa?'
    code: |-
      void leer_novedad(FILE *archivo, struct novedad *v) {
          if (fread(v, sizeof *v, 1, archivo) != 1) {
              v->codigo = CLAVE_ALTA;
          }
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Para que un archivo terminado nunca tenga la clave menor.'
      - id: 'b'
        text: 'Para ordenar las novedades.'
      - id: 'c'
        text: 'Para detectar altas duplicadas.'
      - id: 'd'
        text: 'Para reservar memoria.'
    correctOptionId: 'a'
    explanation: >-
      La clave alta es mayor que cualquier otra, así que el archivo que queda se
      procesa hasta el final con el mismo código.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Si las novedades no están ordenadas por clave, el programa las aplica igual, pero más lento.'
    correctAnswer: false
    explanation: >-
      El apareo supone el orden. Una novedad fuera de lugar se compara con un
      maestro que ya pasó y se informa como inexistente.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Cuál es el orden seguro para terminar una actualización?'
    options:
      - id: 'a'
        text: 'Borrar el maestro, escribir el nuevo, cerrarlo.'
      - id: 'b'
        text: 'Reemplazar el maestro y después comprobar fclose.'
      - id: 'c'
        text: 'Escribir el nuevo, cerrarlo, comprobar que no hubo errores y reemplazar.'
      - id: 'd'
        text: 'Escribir encima del maestro para no usar dos archivos.'
    correctOptionId: 'c'
    explanation: >-
      Hasta el último paso el original está intacto. Si algo falla antes, se
      repite el proceso sin haber perdido nada.
  - kind: 'single-choice'
    id: 'q11'
    prompt: '¿Qué registro modifica este fragmento, si `archivo` está al principio?'
    code: |-
      struct producto p;
      fread(&p, sizeof p, 1, archivo);
      p.stock = 0;
      fseek(archivo, 0, SEEK_CUR);
      fwrite(&p, sizeof p, 1, archivo);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'El primero.'
      - id: 'b'
        text: 'El segundo.'
      - id: 'c'
        text: 'El último.'
      - id: 'd'
        text: 'Todos.'
    correctOptionId: 'b'
    explanation: >-
      Después de leer, la posición quedó en el segundo registro, y fseek con 0
      desde la posición actual no la mueve. Hay que volver al comienzo del
      registro leído.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué modo permite modificar registros de un archivo binario que ya existe sin borrar su contenido?'
    options:
      - id: 'a'
        text: '"wb"'
      - id: 'b'
        text: '"w+b"'
      - id: 'c'
        text: '"rb"'
      - id: 'd'
        text: '"r+b"'
    correctOptionId: 'd'
    explanation: >-
      r+b abre para leer y escribir y conserva el contenido. Los modos con w lo
      vacían y rb no permite escribir.
  - kind: 'single-choice'
    id: 'q13'
    prompt: '¿Qué es una baja lógica?'
    options:
      - id: 'a'
        text: 'Marcar el registro como inactivo sin quitarlo del archivo.'
      - id: 'b'
        text: 'Borrar el archivo completo.'
      - id: 'c'
        text: 'Una baja con un código inexistente.'
      - id: 'd'
        text: 'Copiar el archivo sin ese registro.'
    correctOptionId: 'a'
    explanation: >-
      El registro sigue ocupando su lugar, y los programas lo saltean. Copiar el
      archivo sin él es una baja física.
  - kind: 'single-choice'
    id: 'q14'
    prompt: 'Un maestro tiene 200 registros. Se aplican 20 altas, 8 bajas y 50 modificaciones, todas válidas y sobre claves distintas. ¿Cuántos tiene el nuevo?'
    options:
      - id: 'a'
        text: '278'
      - id: 'b'
        text: '262'
      - id: 'c'
        text: '212'
      - id: 'd'
        text: '192'
    correctOptionId: 'c'
    explanation: >-
      200 + 20 - 8 = 212. Las modificaciones no cambian la cantidad.
  - kind: 'true-false'
    id: 'q15'
    prompt: 'Para cambiar un solo registro cuya posición se conoce, conviene modificarlo en el lugar en vez de reescribir el maestro.'
    correctAnswer: true
    explanation: >-
      Con registros de tamaño fijo alcanza con una lectura y una escritura. El
      maestro nuevo conviene cuando hay muchas novedades juntas.
  - kind: 'single-choice'
    id: 'q16'
    prompt: '¿Qué muestra este programa, que actualiza un maestro con arreglos en lugar de archivos?'
    code: |-
      #include <limits.h>
      #include <stdio.h>

      int main(void) {
          int maestro[] = {10, 20, INT_MAX};
          int novedades[] = {10, 15, INT_MAX};
          int i = 0;
          int j = 0;

          while (maestro[i] != INT_MAX || novedades[j] != INT_MAX) {
              int clave = maestro[i] < novedades[j] ? maestro[i] : novedades[j];
              printf("%d ", clave);
              if (maestro[i] == clave) {
                  i++;
              }
              if (novedades[j] == clave) {
                  j++;
              }
          }
          return 0;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '10 10 15 20'
      - id: 'b'
        text: '10 15 20'
      - id: 'c'
        text: '10 20'
      - id: 'd'
        text: '10 20 15'
    correctOptionId: 'b'
    explanation: >-
      En cada vuelta se procesa la menor clave señalada. El 10 está en los dos y
      avanza en ambos, así que aparece una sola vez.
---
