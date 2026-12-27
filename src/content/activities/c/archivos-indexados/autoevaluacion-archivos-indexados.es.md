---
course: 'c'
lesson: 'archivos-indexados'
slug: 'autoevaluacion-archivos-indexados'
title: 'Autoevaluación: Archivos Indexados'
description: 'Dieciséis preguntas sobre acceso directo, contenido y construcción del índice, búsqueda, altas, bajas, compactación y reconstrucción.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 22
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'Un archivo tiene registros de 40 bytes. ¿En qué byte empieza el registro de la posición 3, si la primera es la 0?'
    options:
      - id: 'a'
        text: '3'
      - id: 'b'
        text: '80'
      - id: 'c'
        text: '120'
      - id: 'd'
        text: '160'
    correctOptionId: 'c'
    explanation: >-
      Hay tres registros antes: 3 * 40 = 120.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué guarda cada entrada de un índice?'
    options:
      - id: 'a'
        text: 'La clave y la posición del registro.'
      - id: 'b'
        text: 'Una copia completa del registro.'
      - id: 'c'
        text: 'La cantidad de registros.'
      - id: 'd'
        text: 'Solo la clave.'
    correctOptionId: 'a'
    explanation: >-
      Con la clave se busca y con la posición se llega al registro. Los demás
      campos quedan en el archivo de datos.
  - kind: 'true-false'
    id: 'q3'
    prompt: 'Para usar un índice, el archivo de datos tiene que estar ordenado por la clave.'
    correctAnswer: false
    explanation: >-
      El orden lo aporta el índice. Los datos pueden quedar en el orden en que
      se cargaron.
  - kind: 'single-choice'
    id: 'q4'
    prompt: 'El archivo tiene, en este orden, las claves 50, 20 y 80. ¿Cuál es el índice, como pares (clave, posición)?'
    options:
      - id: 'a'
        text: '(50, 0) (20, 1) (80, 2)'
      - id: 'b'
        text: '(20, 0) (50, 1) (80, 2)'
      - id: 'c'
        text: '(80, 2) (50, 0) (20, 1)'
      - id: 'd'
        text: '(20, 1) (50, 0) (80, 2)'
    correctOptionId: 'd'
    explanation: >-
      Se ordena por clave, y cada clave conserva la posición que su registro
      tiene en el archivo.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué lee este fragmento?'
    code: |-
      struct alumno a;
      fseek(archivo, 2 * (long)sizeof a, SEEK_SET);
      fread(&a, sizeof a, 1, archivo);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'Los dos primeros registros.'
      - id: 'b'
        text: 'El tercer registro.'
      - id: 'c'
        text: 'El segundo registro.'
      - id: 'd'
        text: 'El byte 2 del archivo.'
    correctOptionId: 'b'
    explanation: >-
      Salta dos registros completos desde el principio y lee el siguiente, que
      está en la posición 2.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué error tiene esta función?'
    code: |-
      bool leer_en(FILE *archivo, long posicion, struct alumno *a) {
          return fseek(archivo, posicion, SEEK_SET) == 0
                 && fread(a, sizeof *a, 1, archivo) == 1;
      }
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'fread tendría que ir antes de fseek.'
      - id: 'b'
        text: 'Falta cerrar el archivo.'
      - id: 'c'
        text: 'No multiplica la posición por el tamaño del registro.'
      - id: 'd'
        text: 'SEEK_SET tendría que ser SEEK_END.'
    correctOptionId: 'c'
    explanation: >-
      fseek trabaja con bytes. Con posición 2 leería desde el byte 2, en el
      medio del primer registro.
  - kind: 'single-choice'
    id: 'q7'
    prompt: 'Con el índice en memoria, ¿cuántas lecturas del archivo de datos hacen falta para obtener un registro que existe?'
    options:
      - id: 'a'
        text: 'Una.'
      - id: 'b'
        text: 'log n.'
      - id: 'c'
        text: 'n.'
      - id: 'd'
        text: 'Dos.'
    correctOptionId: 'a'
    explanation: >-
      La búsqueda ocurre en la memoria. El archivo de datos se lee una sola vez,
      en la posición encontrada.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Se busca una clave que no está en el índice. ¿Qué hay que hacer con el archivo de datos?'
    options:
      - id: 'a'
        text: 'Recorrerlo completo por si acaso.'
      - id: 'b'
        text: 'Leer la posición 0.'
      - id: 'c'
        text: 'Reconstruirlo.'
      - id: 'd'
        text: 'Nada: el índice alcanza para saber que no está.'
    correctOptionId: 'd'
    explanation: >-
      El índice tiene una entrada por cada registro activo. Si la clave no
      aparece, el registro no existe.
  - kind: 'single-choice'
    id: 'q9'
    prompt: 'Un archivo contiene los registros 30, 10 (inactivo) y 20. ¿Qué posición tiene el 20 en el índice?'
    options:
      - id: 'a'
        text: '0'
      - id: 'b'
        text: '1'
      - id: 'c'
        text: '2'
      - id: 'd'
        text: 'No aparece.'
    correctOptionId: 'c'
    explanation: >-
      El registro inactivo no tiene entrada, pero ocupa la posición 1. Si no se
      contara, las posiciones siguientes quedarían corridas.
  - kind: 'single-choice'
    id: 'q10'
    prompt: '¿Dónde se escribe un registro nuevo en el archivo de datos?'
    options:
      - id: 'a'
        text: 'En la posición que le corresponde por su clave.'
      - id: 'b'
        text: 'Al final.'
      - id: 'c'
        text: 'Al principio.'
      - id: 'd'
        text: 'En el índice.'
    correctOptionId: 'b'
    explanation: >-
      Al final no hay que mover a los demás, y las posiciones guardadas siguen
      siendo correctas. El orden se resuelve en el índice.
  - kind: 'single-choice'
    id: 'q11'
    prompt: 'Al dar un alta, ¿por qué se actualiza el índice después de escribir los datos?'
    options:
      - id: 'a'
        text: 'Porque el índice es más lento.'
      - id: 'b'
        text: 'Porque fseek lo exige.'
      - id: 'c'
        text: 'Porque así el índice queda desordenado.'
      - id: 'd'
        text: 'Porque si la escritura falla, el índice no señala un registro inexistente.'
    correctOptionId: 'd'
    explanation: >-
      El índice tiene que describir lo que hay en el archivo. Los pasos que
      pueden fallar van antes.
  - kind: 'single-choice'
    id: 'q12'
    prompt: '¿Qué pasa si se quitan físicamente los registros inactivos y no se reconstruye el índice?'
    options:
      - id: 'a'
        text: 'Las entradas pueden señalar registros equivocados.'
      - id: 'b'
        text: 'Nada: las claves no cambian.'
      - id: 'c'
        text: 'El índice se corrige solo.'
      - id: 'd'
        text: 'El programa no compila.'
    correctOptionId: 'a'
    explanation: >-
      Los registros que estaban detrás de los quitados cambian de posición, y
      las entradas anteriores ya no sirven.
  - kind: 'single-choice'
    id: 'q13'
    prompt: 'El índice guardado en disco no coincide con el archivo de datos. ¿Qué conviene hacer?'
    options:
      - id: 'a'
        text: 'Corregir los datos para que coincidan con el índice.'
      - id: 'b'
        text: 'Borrar los dos.'
      - id: 'c'
        text: 'Reconstruir el índice a partir de los datos.'
      - id: 'd'
        text: 'Usar el índice igual.'
    correctOptionId: 'c'
    explanation: >-
      Los datos mandan: el índice se puede obtener de ellos en cualquier
      momento, pero no al revés.
  - kind: 'single-choice'
    id: 'q14'
    prompt: '¿Qué devuelve `buscar` para la clave 25?'
    code: |-
      struct entrada tabla[] = {{10, 4}, {25, 0}, {31, 2}};
      struct indice idx = {tabla, 3};
      long p = buscar(&idx, 25);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: '1'
      - id: 'b'
        text: '25'
      - id: 'c'
        text: '0'
      - id: 'd'
        text: '-1'
    correctOptionId: 'c'
    explanation: >-
      Devuelve la posición en el archivo de datos, que es 0, y no el lugar que
      la entrada ocupa en el índice, que es 1.
  - kind: 'true-false'
    id: 'q15'
    prompt: 'Un mismo archivo de datos puede tener un índice por legajo y otro por apellido.'
    correctAnswer: true
    explanation: >-
      Los datos están una sola vez y cada índice aporta un orden distinto. A
      cambio, cada alta y cada baja tiene que actualizar los dos.
  - kind: 'single-choice'
    id: 'q16'
    prompt: 'Un archivo está abierto con registros `struct alumno`. ¿Qué valor queda en `posicion`?'
    code: |-
      fseek(archivo, 0, SEEK_END);
      long posicion = ftell(archivo) / (long)sizeof(struct alumno);
    codeLanguage: 'c'
    options:
      - id: 'a'
        text: 'La posición del último registro'
      - id: 'b'
        text: 'El tamaño del archivo en bytes'
      - id: 'c'
        text: 'Siempre 0'
      - id: 'd'
        text: 'La posición que ocupará un registro agregado al final'
    correctOptionId: 'd'
    explanation: >-
      El tamaño dividido por lo que ocupa un registro da la cantidad de
      registros. Como la primera posición es la 0, esa cantidad es también la
      posición del próximo.
---
