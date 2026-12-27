---
course: 'java'
lesson: '08-herencia-polimorfismo-y-sobrecarga'
slug: 'autoevaluacion-herencia-y-polimorfismo'
title: 'Autoevaluación: Herencia, Polimorfismo y Sobrescritura de Métodos'
description: 'Validá tus conocimientos sobre la relación es-un, uso de super, la anotación @Override, despacho dinámico y polimorfismo.'
kind: 'quiz'
order: 2
lang: 'es'
published: true
questions:
  - kind: 'single-choice'
    id: 'q1'
    prompt: 'En Java, ¿cuántas clases directas puede extender una clase mediante la palabra clave `extends`?'
    options:
      - id: 'a'
        text: 'Cualquier cantidad, separadas por coma.'
      - id: 'b'
        text: 'Exactamente una sola clase directa (herencia simple de clases).'
      - id: 'c'
        text: 'Hasta dos clases, una concreta y una abstracta.'
      - id: 'd'
        text: 'Depende de si las clases se encuentran en el mismo paquete o no.'
    correctOptionId: 'b'
    explanation: >-
      Java implementa herencia simple de implementación para clases: una clase solo puede extender directamente a una única superclase, evitando problemas de ambigüedad como el problema del diamante.
  - kind: 'true-false'
    id: 'q2'
    prompt: 'En Java 21, el siguiente constructor de `Auto` (subclase de `Vehiculo`) compila correctamente.'
    code: |
      public Auto(String marca, int puertas) {
          this.puertas = puertas;
          super(marca);
      }
    correctAnswer: false
    explanation: >-
      Falso. Hasta Java 21, la llamada a `super(...)` (o a `this(...)`) tiene que ser la primera sentencia del constructor. El motivo es que un objeto se construye de arriba hacia abajo: primero se inicializa la parte heredada de `Vehiculo` y recién después la parte propia de `Auto`. Como aquí hay una asignación antes de `super(marca)`, el compilador rechaza el código con el error "call to super must be first statement in constructor". La forma correcta es invertir el orden: primero `super(marca);` y después `this.puertas = puertas;`.

      Nota: desde Java 25 (JEP 513, "Flexible Constructor Bodies") se permite escribir algunas sentencias antes de `super(...)`, como validar argumentos o asignar atributos propios, por lo que este ejemplo sí compilaría en esa versión.
  - kind: 'single-choice'
    id: 'q3'
    prompt: '¿Qué visibilidad otorga el modificador de acceso `protected` a un atributo o método en Java?'
    options:
      - id: 'a'
        text: 'Solo es accesible dentro de la misma clase donde fue declarado.'
      - id: 'b'
        text: 'Es accesible desde cualquier clase de cualquier paquete sin restricciones.'
      - id: 'c'
        text: 'Es accesible por cualquier clase dentro del mismo paquete y por cualquier subclase, incluso si está en un paquete diferente.'
      - id: 'd'
        text: 'Solo es accesible por clases que implementen una interfaz compartida.'
    correctOptionId: 'c'
    explanation: >-
      El nivel `protected` combina acceso a nivel de paquete (package-private) con acceso a través de la línea de herencia para subclases ubicadas en paquetes externos.
  - kind: 'true-false'
    id: 'q4'
    prompt: 'La anotación `@Override` es opcional para que el polimorfismo funcione, pero es una buena práctica crítica porque hace que el compilador verifique que realmente estemos sobrescribiendo un método de la superclase.'
    correctAnswer: true
    explanation: >-
      Verdadero. Si cometemos un error en el nombre o en los tipos de parámetros sin usar `@Override`, el compilador tratará el método como uno nuevo sobrecargado, y la sobrescritura fallará silenciosamente.
  - kind: 'single-choice'
    id: 'q5'
    prompt: '¿Qué muestra este programa?'
    code: |
      class Vehiculo {
          void arrancar() { System.out.println("Vehículo en marcha"); }
      }
      class Auto extends Vehiculo {
          @Override
          void arrancar() {
              super.arrancar();
              System.out.println("Auto listo");
          }
      }
      // En main:
      Vehiculo v = new Auto();
      v.arrancar();
    options:
      - id: 'a'
        text: 'Solo `Vehículo en marcha`, porque la variable es de tipo `Vehiculo`.'
      - id: 'b'
        text: 'Solo `Auto listo`, porque `Auto` sobrescribe el método.'
      - id: 'c'
        text: '`Vehículo en marcha` y, en la línea siguiente, `Auto listo`.'
      - id: 'd'
        text: 'No compila: un `Auto` no se puede guardar en una variable `Vehiculo`.'
    correctOptionId: 'c'
    explanation: >-
      El objeto real es un `Auto`, así que el despacho dinámico elige `Auto.arrancar()`. Su primera línea, `super.arrancar()`, ejecuta la versión de `Vehiculo`; después se imprime `Auto listo`.
  - kind: 'single-choice'
    id: 'q6'
    prompt: 'La clase `Impresora` declara estos dos métodos. ¿Qué muestra la llamada?'
    code: |
      class Impresora {
          void mostrar(Object o) { System.out.println("Object"); }
          void mostrar(String s) { System.out.println("String"); }
      }
      // En main:
      Object dato = "hola";
      new Impresora().mostrar(dato);
    options:
      - id: 'a'
        text: '`String`, porque el objeto guardado es un `String`.'
      - id: 'b'
        text: '`Object`, porque la sobrecarga se elige al compilar según el tipo declarado de `dato`.'
      - id: 'c'
        text: '`Object` y después `String`.'
      - id: 'd'
        text: 'No compila, porque los dos métodos se llaman igual.'
    correctOptionId: 'b'
    explanation: >-
      Son métodos sobrecargados: el compilador elige la firma con el tipo declarado de la variable, que es `Object`. El tipo real del objeto solo interviene en la sobrescritura.
  - kind: 'single-choice'
    id: 'q7'
    prompt: '`Auto` y `Moto` son subclases de `Vehiculo`. ¿Qué ocurre con este código?'
    code: |
      Vehiculo v = new Moto();
      Auto a = (Auto) v;
    options:
      - id: 'a'
        text: 'No compila.'
      - id: 'b'
        text: 'Compila y lanza `ClassCastException` al ejecutarse.'
      - id: 'c'
        text: 'Compila y `a` queda en `null`.'
      - id: 'd'
        text: 'Compila y la moto se convierte en un auto.'
    correctOptionId: 'b'
    explanation: >-
      El compilador acepta el casteo porque un `Vehiculo` podría ser un `Auto`. Al ejecutar, el objeto es una `Moto` y la conversión falla. Por eso se comprueba antes con `if (v instanceof Auto auto)`.
  - kind: 'single-choice'
    id: 'q8'
    prompt: 'Si tenemos la referencia `Vehiculo v = new Camion();`, y la clase `Camion` declara un método propio `descargarCarga()` que no existe en `Vehiculo`, ¿qué ocurre al escribir `v.descargarCarga();`?'
    options:
      - id: 'a'
        text: 'Se ejecuta normalmente porque el objeto en el Heap es un Camion.'
      - id: 'b'
        text: 'Falla en tiempo de compilación, porque el compilador solo conoce los métodos declarados en el tipo estático de la referencia (Vehiculo).'
      - id: 'c'
        text: 'El programa lanza un NullPointerException en tiempo de ejecución.'
      - id: 'd'
        text: 'La JVM añade automáticamente el método a la clase Vehiculo.'
    correctOptionId: 'b'
    explanation: >-
      El compilador valida los métodos contra el tipo estático de la variable (`Vehiculo`). Para invocar `descargarCarga()`, es necesario verificar el tipo con `instanceof` y realizar un casteo explícito a `Camion`.
  - kind: 'true-false'
    id: 'q9'
    prompt: 'Un método declarado con el modificador `final` en una superclase puede ser sobrescrito por cualquier subclase siempre que se agregue `@Override`.'
    correctAnswer: false
    explanation: >-
      Falso. El modificador `final` en un método prohíbe explícitamente su sobrescritura en cualquier subclase, garantizando que el comportamiento definido por la superclase permanezca inmutable.

---
