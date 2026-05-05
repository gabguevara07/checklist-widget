# DXD Checklists — Figma Widget

A Figma widget for standardizing design and development review processes. The widget comes pre-loaded with three team checklists, organized into collapsible sections with progress tracking. Each widget instance on the canvas maintains its own state independently.

## Checklists

- **WCAG 2.1 AA — Designers** (67 items) — Accessibility requirements for UX designers, UI designers, and content writers. Covers content, design, typography, layout, focus, motion, forms, and annotations.
- **WCAG 2.1 AA — Developers** (64 items) — Accessibility requirements for front-end developers. Covers semantic HTML, ARIA, forms, keyboard navigation, focus management, responsive design, and media.
- **UX Design Checklist** (47 items) — End-to-end UX process checklist covering file setup, context documentation, wireframes, specs/annotations, prototypes, handoff preparation, and post-handoff steps.

## Features

- Select from 3 pre-built checklists on insert
- Collapsible sections to focus on one area at a time
- Item count per section (e.g. `2/6`) and total count in the header
- Check/uncheck individual items
- State persists across Figma sessions via synced state
- Multiple widget instances can be placed on the canvas, each tracking a different checklist independently
- Property menu actions: Change Checklist, Reset All Items, Expand All Sections, Collapse All Sections

## Development

### Prerequisites

- Node.js
- Figma desktop app

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

### Watch mode (auto-rebuild on save)

```bash
npm run watch
```

### Loading in Figma

1. Open the Figma desktop app
2. Go to **Plugins > Development > Import plugin from manifest**
3. Select the `manifest.json` file from this project
4. Right-click on the canvas and select the widget under **Widgets > Development**

To pick up code changes, right-click the widget on canvas and select **Reload widget**.

### Files

| File | Description |
|------|-------------|
| `main.js` | Widget source code (JSX, compiled by esbuild) |
| `esbuild.config.js` | Build configuration — compiles JSX and transpiles object spread for Figma's runtime |
| `manifest.json` | Widget manifest |
| `dist/code.js` | Compiled output loaded by Figma |
| `package.json` | Project metadata and build scripts |
