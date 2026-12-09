---
title: 'GrooveSkills: estándares arquitectónicos y memoria persistente para agentes de IA'
slug: 'grooveskills'
date: 2026-12-09
author: 'Facundo Uferer'
category: 'AI Development'
tags:
  - GrooveSkills
  - AI Agents
  - Clean Code
  - Developer Tools
excerpt: 'GrooveSkills (@3lineas/grooveskills) equipa cualquier repositorio con un plano de control unificado para Antigravity, Claude Code, Cursor y Gemini mediante memoria persistente, skills simbólicas y desarrollo orientado a resultados.'
readingTime: 6
lang: 'es'
published: true
featured: false
---
![Imagen por defecto del articulo](/img/articles/imagenotfound.png)

Los asistentes de programación con IA suelen empezar cada sesión desde cero: no recuerdan qué gestor de paquetes usás, qué decisiones arquitectónicas ya se tomaron ni cuáles son tus estándares de tipado o estructura. **GrooveSkills** (`@3lineas/grooveskills`, actualmente en su versión `1.30.1`), creado por **Diego Nelson** —desarrollador con muchos años en la industria—, ataca exactamente ese problema instalando un plano de control unificado en el repositorio para **Antigravity**, **Claude Code**, **Cursor** y **Gemini**.

En lugar de duplicar archivos de configuración para cada herramienta, GrooveSkills centraliza el conocimiento del proyecto en `.grooveskills/` y expone las capacidades hacia cada agente mediante enlaces simbólicos relativos o reglas específicas.

## Arquitectura en tres capas

El repositorio está organizado alrededor de tres capas complementarias que trabajan juntas desde el primer prompt:

1. **Core Project Harness (`.grooveskills/`)**: se instala automáticamente en el proyecto. Escanea el stack real (`package.json`, `tsconfig.json`, scripts, módulos en `src/`), genera `AGENTS.md` y `CLAUDE.md` con punteros concisos, y mantiene memoria persistente en `.grooveskills/memory/` (`context.md`, `decisions.md` para ADRs y `tasks/` para hipótesis de resultado).
2. **Skills arquitectónicas curadas (`skills/`)**: estándares listos para usar sobre Clean Code, TypeScript 5.5+, Rust, Python, Valibot, Hono RPC, React 19, Vitest, Flutter y UX Writing. Viven en `.grooveskills/skills/<skill>/` como fuente única de verdad y se enlazan simbólicamente a `.agents/skills/`, `.claude/skills/` y `.gemini/skills/` (y como `.mdc` en `.cursor/rules/`).
3. **Perfiles de agentes especializados (`agents/`)**: personas preconfiguradas (como `CF-Turbo-Hono-Next`, `CF-Turbo-Hono-React`, `CF-Nextjs`, `React-Native` y `Flutter`) con permisos de lectura/escritura/terminal, reglas de oro y flujo obligatorio con `.grooveskills/` y bitácora.

## Metodología ODD y flujo en tres carriles

A través de las skills integradas `odd-ai` y `groove-harness`, GrooveSkills impulsa un enfoque de **Organic & Outcome-Driven Development (ODD)**. La idea central es simple: no alcanza con generar código (*Output-Driven*); el agente debe declarar una **hipótesis de resultado** verificable y demostrarla con evidencia empírica (tests, builds, type-checks) antes de dar la tarea por cerrada.

El ciclo de vida se divide en tres carriles según el impacto y la reversibilidad del cambio:

- **Lane 1 — Answer**: preguntas, auditorías o revisiones. Exploración estrictamente de solo lectura, sin modificar archivos.
- **Lane 2 — Task**: features acotadas, refactors o bugfixes. Registra la hipótesis de resultado en `.grooveskills/memory/tasks/YY-MM-DD-<slug>.md` y solo marca ítems como completados tras adjuntar la salida real de verificación bajo `## Evidence`.
- **Lane 3 — Spec**: cambios arquitectónicos de alto impacto o multidominio. Redacta una especificación y alinea el diseño con el equipo antes de escribir código de implementación.

Además, cada tarea non-trivial registra entradas diarias en `.grooveskills/bitacora/YYYY-MM.md`, facilitando el seguimiento del trabajo sin ruido.

## CLI y auditoría de seguridad sin huella

El CLI (`npx @3lineas/grooveskills`) está construido en TypeScript con `@clack/prompts`, `commander`, `picocolors` y `valibot`, y ofrece comandos directos para operar sin fricción:

```bash
# Asistente interactivo para instalar o actualizar skills
npx @3lineas/grooveskills

# Actualizar reglas, bitácora y skills preservando la memoria del proyecto
npx @3lineas/grooveskills update

# Inspeccionar versión instalada y estado (soporta --json)
npx @3lineas/grooveskills status

# Re-escanear el stack y refrescar el contexto de onboarding
npx @3lineas/grooveskills init

# Auditoría de seguridad estática y adversarial sin instalar nada
npx @3lineas/grooveskills audit [path] --output ./audit-results
```

Un detalle destacable es el comando `audit` (alias `security-audit`), que ejecuta una auditoría de seguridad multidominio sin dejar archivos en el repositorio objetivo a menos que se especifique `-o` para exportar `coverage-ledger.json`, `findings.json` y `REPORT.md`.

## GrooveSkills frente a Engram

Si bien comparte con [Engram](https://github.com/Gentleman-Programming/engram) el objetivo de **estandarizar el contexto** y evitar que los agentes trabajen sin memoria entre sesiones, su enfoque es deliberadamente más simple. Al apoyarse en archivos planos dentro de `.grooveskills/`, enlaces simbólicos y reglas livianas sin requerir un servidor MCP ni una base de datos dedicada, GrooveSkills puede sumarse fácilmente a un *harness* personalizado junto con otras herramientas o flujos propios.

## Lo que aporta en la práctica

GrooveSkills no intenta reemplazar el criterio de ingeniería ni inventar un framework paralelo. Su valor está en **estandarizar el contexto** que ven los distintos agentes de IA, evitar que cada sesión re-descubra el repositorio desde cero y exigir evidencia verificable antes de cerrar una tarea. Para equipos que alternan entre Antigravity, Claude Code, Cursor o Gemini sobre un mismo codebase, centralizar skills y memoria en `.grooveskills/` resuelve un problema cotidiano real.

## Referencias

- [Repositorio oficial de GrooveSkills en GitHub](https://github.com/3-Lineas/GrooveSkills)
- [Paquete @3lineas/grooveskills en npm](https://www.npmjs.com/package/@3lineas/grooveskills)
- [Engram en GitHub](https://github.com/Gentleman-Programming/engram)
