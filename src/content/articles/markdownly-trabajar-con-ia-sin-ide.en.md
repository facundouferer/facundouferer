---
title: 'Markdownly: the ideal companion for working with any AI without an IDE'
slug: 'markdownly-trabajar-con-ia-sin-ide'
date: 2026-12-08
author: 'Facundo Uferer'
category: 'AI Engineering'
tags:
  - AI
  - Markdown
  - Productivity
  - Rust
  - Tauri
excerpt: 'In the AI era, programming increasingly means structuring and reviewing context in Markdown. Markdownly is a lightweight native editor designed to work with any AI without relying on a heavy IDE.'
readingTime: 5
lang: 'en'
published: true
featured: false
---

![Markdownly in Design Mode: formatted document with tables, tasks, and folder tree](/img/articles/markdownly.png)

For decades, the center of gravity in software development was the IDE: heavy workspaces, nested panels, and layers of extensions built around typing code character by character. Today, that workflow is shifting fundamentally.

In the era of artificial intelligence, **a growing share of programming consists of passing clear context, specifications, plans, and architectural decisions through Markdown files**. Whether you use terminal agents, chat clients, or multi-agent pipelines, the real contract between humans and AI lives in `.md` files: `AGENTS.md`, specs, architecture plans, review checklists, and living documentation.

## Why an IDE gets in the way of Markdown-first AI workflows

When your daily work revolves around specs and documents authored or updated by AI agents, opening a full IDE just to read and refine a `.md` file adds unnecessary friction:

- **Visual and resource overhead**: IDEs are built for stepping through code trees, not for calmly reading a technical plan, a comparison table, or a Mermaid diagram.
- **Cluttered split previews**: constant side-by-side raw-and-preview panes cut your screen in half and break reading flow.
- **Vendor lock-in**: tying your workflow to a single editor coupled to one AI provider limits your freedom to mix models, CLIs, and agents based on the task.

## What Markdownly is

[Markdownly](/en/software/markdownly) is a native desktop Markdown viewer and editor for **macOS, Windows, and Linux**, built with **Rust and Tauri v2**. It was designed around a clear goal: fast, distraction-free reading and editing with zero visual noise.

Its design choices align directly with AI-assisted workflows:

- **WYSIWYG Design Mode by default**: edit directly on the formatted document with full support for tables, task lists, syntax-highlighted code blocks, **Mermaid** diagrams, math formulas (`$...$` and `$$...$$`), footnotes, and relative images. Type `/` to insert blocks immediately.
- **Code Mode on demand**: press `Ctrl/Cmd+E` to switch to raw Markdown in CodeMirror, with no permanent side-by-side split clutter.
- **Automatic live reload**: whenever an AI agent or terminal tool updates the file on disk, Markdownly reloads it automatically so you are always looking at the latest version.
- **Zero phantom rewrites**: an opened, unmodified file is never rewritten, keeping Git diffs clean and preserving exact text such as currency amounts (`$ 45.000`).
- **Full-folder navigation**: a sidebar with Files, document Outline, and folder-wide Search, ideal for documentation and spec repositories.
- **Clean export**: export to A4 PDF with configurable margins, standalone HTML, print, or copy as HTML.

![Mermaid diagram, KaTeX math formula, and syntax-highlighted code in Dark theme](/img/software/markdownly/02-diagramas.png)

Whenever you need to inspect exact syntax or tweak raw blocks, `Ctrl/Cmd+E` switches to **Code Mode** on the same document—no permanent split-screen clutter:

![The same document in Code Mode powered by CodeMirror in Nord theme](/img/software/markdownly/03-codigo.png)

And for large specs or full documentation folders, the **Outline** panel and folder-wide search let you jump across sections instantly:

![Document outline sidebar for navigating long Markdown files in Markdownly](/img/software/markdownly/04-esquema.png)

## Working without an IDE and with any AI

Combining **Markdown as the universal interface** with **Markdownly as your reading and editing surface** unlocks a remarkably clean workflow:

1. Draft or refine a specification, structured prompt, or architecture plan in Markdownly with the clarity of a real document.
2. Run any AI or agent from your terminal (Claude, Gemini, Codex, local models, or custom pipelines) directly against those same `.md` files.
3. As the AI updates plans, generates documentation, or produces reports with tables and Mermaid diagrams, Markdownly reloads them live—no heavy IDE required.
4. Iterate, edit, and approve directly in the document while keeping human ownership over architecture and decisions.

**AI does not require you to live inside an IDE to ship quality software; it requires precise, structured, auditable context.** Markdownly is built specifically for that space.

## Where to download it

Explore the full feature set on the [Markdownly product page](/en/software/markdownly) or download ready-to-use installers for macOS, Windows, and Linux from GitHub Releases:

- [Markdownly product page](/en/software/markdownly)
- [Official downloads on GitHub Releases](https://github.com/facundouferer/markdownly/releases)
- [Official GitHub repository](https://github.com/facundouferer/markdownly)
