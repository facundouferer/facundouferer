---
course: 'c'
lesson: 'procesamiento-secuencial-de-archivos'
slug: 'autoevaluacion-procesamiento-secuencial-de-archivos'
title: 'Autoevaluación: Procesamiento Secuencial de Archivos'
description: 'Dieciséis preguntas sobre lectura anticipada, feof y ferror, filtros, corte de control, mezcla de archivos y costo.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué parte de un archivo secuencial de diez millones de registros tiene que estar en la memoria para sumar un campo?'
    options:
      - id: 'a'
        text: 'El archivo completo.'
      - id: 'b'
        text: 'La mitad.'
      - id: 'c'
        text: 'El último registro leído.'
      - id: 'd'
        text: 'Solo la cantidad de registros.'
    correctOptionId: 'c'
    explanation: >-
      Cada registro se lee, se suma y se reemplaza por el siguiente. La memoria
      usada no depende del tamaño del archivo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: 'En el esquema de lectura anticipada, ¿en qué lugares se lee?'
    options:
      - id: 'a'
        text: 'Antes del ciclo y al final de cada vuelta.'
      - id: 'b'
        text: 'Solo al principio de cada vuelta.'
      - id: 'c'
        text: 'Antes y después del ciclo.'
      - id: 'd'
        text: 'Dos veces al principio de cada vuelta.'
    correctOptionId: 'a'
    explanation: >-
      Así, cuando se evalúa la condición, ya se sabe si hay un registro para
      tratar.
  - kind: 'single-choice'
    id: 'q3'
    prompt: 'Un archivo tiene los enteros 1, 2 y 3. ¿Cuánto vale `s` al terminar?'
    code: |-
      int s = 0;
      int x = 0;
      while (!feof(archivo)) {
          fread(&x, sizeof x, 1, archivo);
          s += x;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '6'
      - id: 'b'
        text: '9'
      - id: 'c'
        text: '3'
      - id: 'd'
        text: '10'
    correctOptionId: 'b'
    explanation: >-
      Después de leer el 3, feof todavía es falso. En la vuelta siguiente fread
      falla, x conserva el 3 y se suma otra vez: 6 + 3.
  - kind: 'true-false'
    id: 'q4'
    prompt: '`feof(archivo)` es verdadero en cuanto se lee el último registro.'
    correctAnswer: false
    explanation: >-
      Se vuelve verdadero recién cuando una lectura intenta pasar el final. Por
      eso se pregunta si la lectura tuvo éxito.
  - kind: 'single-choice'
    id: 'q5'
    prompt: 'Al pasar un algoritmo de arreglos a archivos, ¿qué reemplaza a `i < n`?'
    options:
      - id: 'a'
        text: 'ftell(archivo)'
      - id: 'b'
        text: 'sizeof registro'
      - id: 'c'
        text: 'El número de registro.'
      - id: 'd'
        text: 'La variable que dice si la última lectura tuvo éxito.'
    correctOptionId: 'd'
    explanation: >-
      La condición pregunta si queda un elemento para tratar. En un archivo eso
      se sabe por el resultado de la última lectura.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'Este es el ciclo interno de un corte de control. ¿Qué falta para que sea correcto?'
    code: |-
      while (hay && v.sucursal == actual) {
          subtotal += v.importe;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Leer el registro siguiente dentro del ciclo.'
      - id: 'b'
        text: 'Comprobar i < n.'
      - id: 'c'
        text: 'Poner subtotal en 0 en cada vuelta.'
      - id: 'd'
        text: 'Volver al principio con rewind.'
    correctOptionId: 'a'
    explanation: >-
      Sin otra lectura, v y hay no cambian nunca y el ciclo no termina. Falta
      hay = leer_venta(archivo, &v).
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'En un corte de control sobre un archivo, el ciclo interno se detiene porque cambió la clave. ¿Qué contiene el registro `v`?'
    options:
      - id: 'a'
        text: 'El último registro del grupo que se cerró.'
      - id: 'b'
        text: 'Nada: hay que volver a leer.'
      - id: 'c'
        text: 'El primer registro del grupo siguiente.'
      - id: 'd'
        text: 'El primer registro del archivo.'
    correctOptionId: 'c'
    explanation: >-
      La lectura que detectó el cambio ya trajo ese registro. El ciclo externo
      lo usa para abrir el grupo nuevo, y leer otra vez lo perdería.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Al mezclar dos archivos, ¿qué condición elige el registro de `a` sin leer datos inválidos?'
    options:
      - id: 'a'
        text: 'va.fecha <= vb.fecha'
      - id: 'b'
        text: '!hay_b || (hay_a && va.fecha <= vb.fecha)'
      - id: 'c'
        text: 'hay_a && hay_b'
      - id: 'd'
        text: 'hay_b && va.fecha <= vb.fecha'
    correctOptionId: 'b'
    explanation: >-
      Si b terminó, sale el de a. Si no, se comparan las fechas solo cuando a
      también tiene un registro válido.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué pasa si un programa abre `datos.dat` con `"rb"` y después el mismo nombre con `"wb"` para escribir el resultado?'
    options:
      - id: 'a'
        text: 'El resultado se agrega al final.'
      - id: 'b'
        text: 'fopen devuelve siempre NULL.'
      - id: 'c'
        text: 'Se crea una copia automática.'
      - id: 'd'
        text: 'El contenido se borra antes de terminar de leerlo.'
    correctOptionId: 'd'
    explanation: >-
      El modo wb vacía el archivo al abrirlo. La salida tiene que ir a otro
      archivo.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Un ciclo de lectura terminó. ¿Cómo se sabe si fue por un error y no por llegar al final?'
    options:
      - id: 'a'
        text: 'Con ferror(archivo).'
      - id: 'b'
        text: 'Con fclose(archivo).'
      - id: 'c'
        text: 'Con ftell(archivo) == 0.'
      - id: 'd'
        text: 'No se puede saber.'
    correctOptionId: 'a'
    explanation: >-
      ferror es verdadero si hubo un error de lectura o escritura. Sin esa
      comprobación, un archivo leído a medias parece corto.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'Si `leer_venta` pasa de leer con `fread` a leer con `fscanf`, hay que cambiar también el algoritmo del corte de control.'
    correctAnswer: false
    explanation: >-
      El algoritmo solo usa el registro y el valor devuelto. Separar la lectura
      en una función aísla el formato.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué hace este ciclo?'
    code: |-
      bool hay = leer_venta(entrada, &v);
      while (hay) {
          if (v.importe >= 500) {
              fwrite(&v, sizeof v, 1, salida);
          }
          hay = leer_venta(entrada, &v);
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Borra de entrada las ventas menores que 500.'
      - id: 'b'
        text: 'Ordena las ventas por importe.'
      - id: 'c'
        text: 'Cuenta las ventas de 500 o más.'
      - id: 'd'
        text: 'Copia en salida las ventas de 500 o más.'
    correctOptionId: 'd'
    explanation: >-
      Es un filtro: trata cada registro y escribe solo los que cumplen la
      condición. El archivo de entrada no cambia.
  - kind: 'single-choice'
    id: 'q13'
    prompt: '¿Para qué se llama a `rewind(archivo)` después de escribir y antes de leer el mismo archivo?'
    options:
      - id: 'a'
        text: 'Para borrar su contenido.'
      - id: 'b'
        text: 'Para volver al principio.'
      - id: 'c'
        text: 'Para cerrarlo.'
      - id: 'd'
        text: 'Para ordenarlo.'
    correctOptionId: 'b'
    explanation: >-
      Después de escribir, la posición está al final. rewind la lleva al
      comienzo y permite pasar de escribir a leer.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Por qué conviene aparear dos archivos ordenados en lugar de buscar cada registro del primero en el segundo?'
    options:
      - id: 'a'
        text: 'Porque cada archivo se recorre una sola vez.'
      - id: 'b'
        text: 'Porque usa más memoria.'
      - id: 'c'
        text: 'Porque no hace falta abrirlos.'
      - id: 'd'
        text: 'Porque funciona aunque estén desordenados.'
    correctOptionId: 'a'
    explanation: >-
      Buscar cada registro obliga a releer el segundo archivo una y otra vez, y
      el disco es mucho más lento que la memoria.
  - kind: 'single-choice'
    id: 'q15'
    prompt: 'Un filtro terminó y `fclose(salida)` devolvió `EOF`. ¿Qué conviene concluir?'
    options:
      - id: 'a'
        text: 'Que todo salió bien: EOF es el final del archivo.'
      - id: 'b'
        text: 'Que la entrada estaba vacía.'
      - id: 'c'
        text: 'Que los últimos registros pueden no haberse guardado.'
      - id: 'd'
        text: 'Que hay que llamar otra vez a fclose.'
    correctOptionId: 'c'
    explanation: >-
      fclose vacía el búfer. Si falla, los datos pendientes pueden no haber
      llegado al disco y el resultado no es confiable.
  - kind: 'single-choice'
    id: 'q16'
    prompt: '¿Qué calcula este fragmento, si el archivo contiene los enteros 4, 9, 2 y 7?'
    code: |-
      int x;
      int r = 0;
      if (fread(&x, sizeof x, 1, archivo) == 1) {
          r = x;
          while (fread(&x, sizeof x, 1, archivo) == 1) {
              if (x > r) {
                  r = x;
              }
          }
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'El último entero, 7'
      - id: 'b'
        text: 'El mayor, 9'
      - id: 'c'
        text: 'La cantidad de enteros, 4'
      - id: 'd'
        text: 'La suma, 22'
    correctOptionId: 'b'
    explanation: >-
      El primer entero sirve de valor inicial y cada uno de los siguientes se
      compara con el mayor encontrado. Alcanza con un entero en la memoria.
---
