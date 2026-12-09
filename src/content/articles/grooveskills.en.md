---
title: 'GrooveSkills: Architectural Standards and Persistent Memory for AI Agents'
slug: 'grooveskills'
date: 2026-12-09
author: 'Facundo Uferer'
category: 'AI Development'
tags:
  - GrooveSkills
  - AI Agents
  - Clean Code
  - Developer Tools
excerpt: 'GrooveSkills (@3lineas/grooveskills) equips any repository with a unified control plane for Antigravity, Claude Code, Cursor, and Gemini through persistent memory, symlinked skills, and outcome-driven development.'
readingTime: 6
lang: 'en'
published: true
featured: false
---
![Default article image](/img/articles/imagenotfound.png)

AI coding assistants usually start every session from scratch: they do not remember which package manager you use, which architectural decisions were already made, or what your typing and structure standards look like. **GrooveSkills** (`@3lineas/grooveskills`, currently at version `1.30.1`), created by **Diego Nelson**—a developer with many years in the industry—tackles that exact problem by installing a unified control plane in your repository for **Antigravity**, **Claude Code**, **Cursor**, and **Gemini**.

Instead of duplicating configuration files for each tool, GrooveSkills centralizes project knowledge inside `.grooveskills/` and exposes capabilities to every agent through relative symbolic links or tool-specific rules.

## A Three-Layer Architecture

The repository is structured around three complementary layers that work together from the very first prompt:

1. **Core Project Harness (`.grooveskills/`)**: installed automatically as the foundation of the project. It scans the real stack (`package.json`, `tsconfig.json`, scripts, and `src/` modules), generates concise `AGENTS.md` and `CLAUDE.md` pointers, and maintains persistent memory in `.grooveskills/memory/` (`context.md`, `decisions.md` for ADRs, and `tasks/` for outcome hypotheses).
2. **Curated Architectural Skills (`skills/`)**: ready-to-use standards covering Clean Code, TypeScript 5.5+, Rust, Python, Valibot, Hono RPC, React 19, Vitest, Flutter, and UX Writing. They live in `.grooveskills/skills/<skill>/` as a single source of truth and are symlinked into `.agents/skills/`, `.claude/skills/`, and `.gemini/skills/` (plus `.mdc` rules in `.cursor/rules/`).
3. **Specialized Agent Profiles (`agents/`)**: preconfigured personas (such as `CF-Turbo-Hono-Next`, `CF-Turbo-Hono-React`, `CF-Nextjs`, `React-Native`, and `Flutter`) with read/write/terminal permissions, Golden Rules, and a mandatory `.grooveskills/` + bitacora workflow.

## ODD Methodology and the Three-Lane Workflow

Through its built-in `odd-ai` and `groove-harness` skills, GrooveSkills enforces an **Organic & Outcome-Driven Development (ODD)** methodology. The core idea is straightforward: generating code (*Output-Driven*) is not enough; the agent must declare a testable **Outcome Hypothesis** and prove it with empirical evidence (tests, builds, type-checks) before marking work as done.

The lifecycle routes every request into one of three execution lanes based on architectural impact and reversibility:

- **Lane 1 — Answer**: questions, audits, or code reviews. Strictly read-only exploration with zero files modified.
- **Lane 2 — Task**: well-defined features, refactors, or bugfixes. Records an Outcome Hypothesis in `.grooveskills/memory/tasks/YY-MM-DD-<slug>.md` and checks off items only after logging real verification output under `## Evidence`.
- **Lane 3 — Spec**: high-impact or multi-domain architectural changes. Drafts a specification and aligns on the design with you before writing implementation code.

In addition, non-trivial tasks log daily bullets in `.grooveskills/bitacora/YYYY-MM.md`, keeping progress easy to track without noise.

## CLI and Zero-Footprint Security Audit

The CLI (`npx @3lineas/grooveskills`) is built in TypeScript with `@clack/prompts`, `commander`, `picocolors`, and `valibot`, offering direct commands for day-to-day workflows:

```bash
# Interactive wizard to install or update skills
npx @3lineas/grooveskills

# In-place update of rules, bitacora, and skills while preserving project memory
npx @3lineas/grooveskills update

# Inspect installed version and health status (supports --json)
npx @3lineas/grooveskills status

# Re-scan the stack and refresh onboarding context
npx @3lineas/grooveskills init

# Zero-footprint static and adversarial security audit
npx @3lineas/grooveskills audit [path] --output ./audit-results
```

A notable addition is the `audit` command (alias `security-audit`), which runs a multi-domain security audit without leaving files in the target repository unless `-o` is passed to export `coverage-ledger.json`, `findings.json`, and `REPORT.md`.

## GrooveSkills vs. Engram

While it shares with [Engram](https://github.com/Gentleman-Programming/engram) the goal of **standardizing context** and keeping agents from working without memory across sessions, its approach is deliberately simpler. By relying on plain files inside `.grooveskills/`, symbolic links, and lightweight rules without requiring an MCP server or a dedicated database, GrooveSkills can easily be added to a custom harness alongside other tools and workflows.

## Practical Value

GrooveSkills does not try to replace engineering judgment or invent a parallel framework. Its value lies in **standardizing the context** shared across AI agents, preventing every session from rediscovering the repository from scratch, and requiring verifiable evidence before closing a task. For teams switching between Antigravity, Claude Code, Cursor, or Gemini on the same codebase, centralizing skills and memory in `.grooveskills/` solves a real everyday problem.

## References

- [GrooveSkills official GitHub repository](https://github.com/3-Lineas/GrooveSkills)
- [@3lineas/grooveskills package on npm](https://www.npmjs.com/package/@3lineas/grooveskills)
- [Engram on GitHub](https://github.com/Gentleman-Programming/engram)
