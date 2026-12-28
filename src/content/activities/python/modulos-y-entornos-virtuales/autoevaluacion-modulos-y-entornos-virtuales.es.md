---
course: 'python'
lesson: 'modulos-y-entornos-virtuales'
slug: 'autoevaluacion-modulos-y-entornos-virtuales'
title: 'Autoevaluación: Módulos y entornos virtuales'
description: 'Once preguntas sobre las formas de import, la biblioteca estándar, el bloque principal, los entornos virtuales y pip.'
kind: 'quiz'
order: 1
lang: 'es'
published: true
estimatedMinutes: 14
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: '¿Qué muestra este programa?'
    code: |-
      import math as m

      print(m.floor(6.9), m.ceil(6.1))
    codeLanguage: 'python'
    # check: output "6 7"
    options:
      - id: 'a'
        text: '`7 6`'
      - id: 'b'
        text: '`7 7`'
      - id: 'c'
        text: '`6 7`'
      - id: 'd'
        text: '`6 6`'
    correctOptionId: 'c'
    explanation: >-
      `floor` redondea hacia abajo y `ceil` hacia arriba. `as m` le da un alias al
      módulo.
  - kind: 'single-choice'
    id: 'q2'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from datetime import date, timedelta

      print(date(2026, 12, 30) + timedelta(days=3))
    codeLanguage: 'python'
    # check: output "2027-01-02"
    options:
      - id: 'a'
        text: '`2027-01-02`'
      - id: 'b'
        text: '`2026-12-33`'
      - id: 'c'
        text: '`2026-01-02`'
      - id: 'd'
        text: '`2027-01-03`'
    correctOptionId: 'a'
    explanation: >-
      `timedelta` suma días respetando el calendario: 31 de diciembre, 1 y 2 de
      enero del año siguiente.
  - kind: 'true-false'
    id: 'q3'
    prompt: '`from modulo import *` es la forma recomendada, porque deja claro de dónde viene cada nombre.'
    correctAnswer: false
    explanation: >-
      Llena el espacio de nombres y oculta el origen de cada cosa. Es mejor
      importar el módulo o nombres concretos.
  - kind: 'single-choice'
    id: 'q4'
    prompt: '¿Qué muestra este programa?'
    code: |-
      from collections import Counter

      print(Counter("banana").most_common(1))
    codeLanguage: 'python'
    # check: output "[('a', 3)]"
    options:
      - id: 'a'
        text: '`[(''b'', 1)]`'
      - id: 'b'
        text: '`[(''n'', 2)]`'
      - id: 'c'
        text: '`[(3, ''a'')]`'
      - id: 'd'
        text: '`[(''a'', 3)]`'
    correctOptionId: 'd'
    explanation: >-
      `most_common(1)` devuelve una lista con el par elemento y cantidad más
      frecuente.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |-
      import json

      texto = json.dumps({"x": [1, 2]})
      datos = json.loads(texto)
      print(type(texto).__name__, datos["x"][1])
    codeLanguage: 'python'
    # check: output "str 2"
    options:
      - id: 'a'
        text: '`dict 2`'
      - id: 'b'
        text: '`str 2`'
      - id: 'c'
        text: '`str 1`'
      - id: 'd'
        text: '`list 2`'
    correctOptionId: 'b'
    explanation: >-
      `dumps` convierte el objeto en texto JSON y `loads` lo vuelve a convertir en
      objetos de Python. El índice 1 es el segundo elemento.
  - kind: 'single-choice'
    id: 'q6'
    prompt: '¿Qué muestra este archivo cuando lo ejecutas directamente?'
    code: |-
      if __name__ == "__main__":
          print("programa", __name__)
      else:
          print("módulo", __name__)
    codeLanguage: 'python'
    # check: output "programa __main__"
    options:
      - id: 'a'
        text: '`programa __main__`'
      - id: 'b'
        text: '`módulo __main__`'
      - id: 'c'
        text: '`programa main`'
      - id: 'd'
        text: 'No muestra nada.'
    correctOptionId: 'a'
    explanation: >-
      Al ejecutarlo directamente, `__name__` vale `"__main__"` y se toma la
      primera rama.
  - kind: 'true-false'
    id: 'q7'
    prompt: 'Si otro archivo importa `precios.py`, dentro de ese módulo `__name__` vale `"precios"`.'
    correctAnswer: true
    explanation: >-
      Al importarse, `__name__` es el nombre del módulo, así que el código del
      bloque principal no se ejecuta.
  - kind: 'single-choice'
    id: 'q8'
    prompt: '¿Qué comando crea un entorno virtual en la carpeta `.venv`?'
    options:
      - id: 'a'
        text: '`python3 -m pip .venv`'
      - id: 'b'
        text: '`source .venv/bin/activate`'
      - id: 'c'
        text: '`python3 -m venv .venv`'
      - id: 'd'
        text: '`python3 -m pip install .venv`'
    correctOptionId: 'c'
    explanation: >-
      El módulo `venv` crea el entorno. `source .venv/bin/activate` lo activa
      después, en macOS o Linux.
  - kind: 'single-choice'
    id: 'q9'
    prompt: '¿Qué ventaja tiene instalar con `python -m pip install`?'
    options:
      - id: 'a'
        text: 'Instala el paquete en todos los intérpretes del equipo.'
      - id: 'b'
        text: 'Instala en el mismo intérprete que está activo.'
      - id: 'c'
        text: 'Crea y activa un entorno virtual por su cuenta.'
      - id: 'd'
        text: 'Comprueba que el paquete no sea malicioso.'
    correctOptionId: 'b'
    explanation: >-
      Así el `pip` usado corresponde a ese `python`. No verifica la seguridad del
      paquete: revisa bien el nombre antes de instalar.
  - kind: 'single-choice'
    id: 'q10'
    prompt: 'Un programa falla con `ModuleNotFoundError: No module named ''requests''`. ¿Cuál es la causa más probable?'
    options:
      - id: 'a'
        text: 'El `import` está al principio del archivo.'
      - id: 'b'
        text: 'Falta el bloque `if __name__ == "__main__":`.'
      - id: 'c'
        text: 'Dos módulos del proyecto se importan entre sí.'
      - id: 'd'
        text: 'El paquete no está instalado en el intérprete que lo ejecuta.'
    correctOptionId: 'd'
    explanation: >-
      `requests` es externo. Suele pasar al instalarlo fuera del entorno o al no
      activar el entorno antes de ejecutar.
  - kind: 'true-false'
    id: 'q11'
    prompt: 'La carpeta `.venv` debe subirse al repositorio para que otra persona reproduzca el entorno.'
    correctAnswer: false
    explanation: >-
      `.venv` se agrega a `.gitignore`. Para reproducir el entorno se comparte
      `requirements.txt`.
---
