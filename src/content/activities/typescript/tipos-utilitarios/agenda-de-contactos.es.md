---
course: 'typescript'
lesson: 'tipos-utilitarios'
slug: 'agenda-de-contactos'
title: 'Agenda de contactos'
description: 'Programa que deriva de una sola interfaz los tipos para crear, editar y resumir contactos con Omit, Partial, Pick y Record.'
kind: 'project'
order: 2
lang: 'es'
published: true
estimatedMinutes: 45
objectives:
  - 'Derivar tipos nuevos de una única interfaz.'
  - 'Actualizar un objeto sin modificar el original.'
  - 'Exigir todas las claves de una unión con Record y satisfies.'
requirements:
  - 'La interfaz Contacto tiene id, nombre, telefono y grupo (familia o trabajo).'
  - 'Los tipos para crear, editar y resumir se derivan con Omit, Partial y Pick, sin repetir propiedades.'
  - 'Los títulos de cada grupo se validan con satisfies Record sobre Contacto["grupo"].'
  - 'Los contactos son Ana (555-0101, familia), Beto (555-0202, trabajo) y Carla (555-0303, trabajo), con id 1, 2 y 3.'
  - 'El teléfono de Beto cambia a 555-0999 creando un objeto nuevo.'
  - 'De cada contacto se muestra un resumen con solo nombre y telefono, y después la cantidad por grupo.'
exampleOutput: |
  $ npx tsc --noEmit
  $ node src/index.ts
  { nombre: 'Ana', telefono: '555-0101' }
  { nombre: 'Beto', telefono: '555-0999' }
  { nombre: 'Carla', telefono: '555-0303' }
  Familia: 1
  Trabajo: 2
extensionChallenges:
  - 'Agrega el grupo estudio y observa qué objetos quedan incompletos.'
  - 'Escribe una función con keyof que devuelva una propiedad de cada contacto.'
deliveryTips:
  - 'Pick cambia el tipo, no el objeto: para el resumen arma un objeto nuevo.'
  - 'La propagación con ... copia propiedades y las últimas pisan a las anteriores.'
---

## Contexto

Una agenda usa el mismo dato de varias formas: al crear un contacto todavía no hay `id`, al editarlo llegan solo algunos campos y en el listado se muestran dos. Copiar interfaces a mano las desincroniza.

## Consigna

1. Escribe `src/index.ts` a partir de este esqueleto:

   ```typescript
   interface Contacto {
     id: number;
     nombre: string;
     telefono: string;
     grupo: "familia" | "trabajo";
   }

   // tipos derivados, crear, editar, resumir y listado
   ```

2. Revisa y ejecuta:

   ```bash
   npx tsc --noEmit
   node src/index.ts
   ```

3. Agrega `id` al crear un contacto y comprueba qué dice `tsc`.

## Criterios de evaluación

- [ ] Hay una sola interfaz y los demás tipos se derivan de ella.
- [ ] La edición no modifica el objeto original.
- [ ] El resumen no contiene `id` ni `grupo`.
- [ ] La salida coincide exactamente con la del ejemplo.
