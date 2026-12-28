---
course: 'typescript'
lesson: 'tipos-avanzados'
slug: 'validador-de-registros'
title: 'Validador de registros'
description: 'Programa que valida solicitudes de registro con un tipo mapeado que genera los validadores a partir de los campos.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 55
objectives:
  - 'Escribir un tipo mapeado que renombra claves con una plantilla literal.'
  - 'Calcular con una condición qué campos son de texto.'
  - 'Restringir los mensajes de error con un tipo de plantilla.'
requirements:
  - 'La interfaz Registro tiene usuario (string), edad (number) y acepta (boolean).'
  - 'El tipo Validadores<T> genera, por cada campo, una función valida más el nombre capitalizado que recibe el tipo del campo y devuelve boolean.'
  - 'Un usuario válido tiene al menos 3 caracteres sin contar espacios a los lados, la edad mínima es 13 y acepta debe ser true.'
  - 'El tipo CamposDeTexto<T> calcula las claves cuyo valor es string y se usa para imprimir el nombre.'
  - 'Los errores son de tipo plantilla error- más la clave, en el orden usuario, edad, acepta.'
  - 'Las solicitudes son marta (30, true), jo (15, true) y leo (11, false); al final se muestran los nombres de los validadores.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  marta: aceptada
  jo: error-usuario
  leo: error-edad, error-acepta
  Validadores: validaUsuario validaEdad validaAcepta
extensionChallenges:
  - 'Agrega el campo correo a Registro y observa qué errores aparecen.'
  - 'Escribe un tipo mapeado que genere un mensaje de texto por cada campo.'
deliveryTips:
  - 'Capitalize pone en mayúscula la primera letra de un literal.'
  - 'Object.keys respeta el orden en que escribiste las propiedades.'
---

## Contexto

Un formulario de registro tiene una regla por campo. Si mañana aparece un campo nuevo, el compilador debe exigir su validador sin que tengas que acordarte.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   interface Registro {
     usuario: string;
     edad: number;
     acepta: boolean;
   }

   // Validadores, CamposDeTexto, validadores, revisión y solicitudes
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Quita un validador y lee el error que informa `tsc`.

## Criterios de evaluación

- [ ] Los nombres de los validadores salen del tipo mapeado, no de una interfaz escrita a mano.
- [ ] Cada validador recibe el tipo de su campo sin anotarlo.
- [ ] Un mensaje como `"error-clave"` no compila.
- [ ] La salida coincide exactamente con la del ejemplo.
