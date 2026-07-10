# PractiseReady Docs — Design

**Date:** 2026-07-10
**Status:** Approved (design), pending implementation plan
**Author:** Jamie (with Claude)

## Summary

A standalone, static, public documentation site for PractiseReady (the
CompetencySystem app), built with **Astro Starlight**. Content is authored as
Markdown/MDX files in a dedicated git repository. There is no runtime server and
no database — the site builds to static HTML/CSS/JS and is served behind nginx
on the existing VPS.

The "ingest via API" requirement is satisfied by the **filesystem + git**: Claude
and Jamie write `.md` files directly, giving reliable programmatic authoring,
full version history, and review via normal git workflows. No CMS is built in
this iteration, but the content layout is kept deliberately CMS-friendly so a
Git-based web editor can be added later with zero content migration.

## Goals

- Public documentation portal at `docs.practiseready.com`.
- Modern, engaging visual design that reuses the PractiseReady "assured record"
  design language (not default/generic docs styling).
- Markdown-first authoring, primarily by Jamie and Claude editing files directly.
- Self-hostable on the existing VPS; cheap to run (static output).
- WCAG 2.2 AA accessibility, consistent with the app's standard.
- A clean seam so an optional web-editor CMS can be added later without rework.

## Non-Goals (YAGNI)

- No authentication / login — the site is fully public.
- No multi-version documentation sets (single "current" version only).
- No internationalisation (English only for now).
- No CMS bolt-on in this iteration (design keeps the door open — see below).
- No machine-generated content pulled programmatically from the app.

## Decision: Why Astro Starlight

Chosen over a headless CMS (Payload/Directus) and a self-hosted wiki
(Wiki.js/Outline) because it is the only option where all of the following line
up simultaneously:

1. **Programmatic authoring by AI/Jamie** — content is plain Markdown/MDX files,
   so Claude edits them natively with no API glue or CMS round-trip, and git
   provides history and review for free.
2. **Cheap self-hosting** — static output, no runtime service or database to run
   and secure on the VPS.
3. **Reuses the existing Astro design system** — same stack as the marketing
   site (`~/PractiseReady-Site`), so the "assured record" look can be inherited
   rather than rebuilt.
4. **Modern & accessible by default** — responsive sidebar/TOC, light/dark mode,
   client-side search, and strong baseline accessibility.

A database-backed CMS (option B) wins only if *web* authoring becomes the primary
path; a self-hosted wiki (option C) is weakest exactly where this project is
strongest — a polished, public, on-brand portal.

## Architecture

- **Project:** new repository at `~/PractiseReady-Docs`, sibling to
  `~/PractiseReady-Site`.
- **Framework:** Astro + Starlight.
- **Content:** Markdown/MDX under `src/content/docs/`.
- **Output:** static site via `astro build` (no server-side runtime).
- **Serving:** static files behind nginx on the VPS at `docs.practiseready.com`.
- **Search:** Pagefind (built into Starlight) — fully static, client-side,
  no server component.

### Content model

- Pages are Markdown/MDX files in `src/content/docs/`.
- Frontmatter uses Starlight's built-in schema (`title`, `description`,
  `sidebar` order/badge, etc.), extended with a small number of custom Zod
  fields only if a real need appears.
- Folder structure maps to the sidebar, configured in `astro.config.mjs`.

### Proposed sidebar / top-level sections

1. **Getting Started**
2. **Administrators**
3. **Using PractiseReady** — Competencies, Assessments, CQC preparedness,
   Org structure
4. **FAQ**
5. **Release notes**

(Structure is a starting point and can evolve as content is written.)

### Look & feel

- Theme Starlight to the "assured record" design language via `customCss` and
  CSS custom properties, pulling palette, typography, and logo from
  `~/PractiseReady-Site`.
- Custom landing/hero page rather than a bare docs index.
- A small set of MDX components for engaging pages: callouts, step blocks, and
  screenshot frames.
- Light/dark mode retained from Starlight defaults.

### Accessibility

- Target WCAG 2.2 AA, consistent with the app.
- Add a lightweight **pa11y-ci** check to CI to catch regressions — mirroring
  the app's axe-core discipline without importing its heavier test harness.

### Deployment (deferred)

- **This iteration is local-only.** Run and preview with `npm run dev` /
  `npm run build && npm run preview`; nothing is published.
- The repo may still be pushed to a GitHub remote, where a **CI workflow builds
  the site and runs the accessibility gate** (no deploy step).
- Production deployment to the VPS (nginx server block + DNS record for
  `docs.practiseready.com`, TLS via certbot, and a CI rsync of `dist/`) is
  **captured as a runbook in the README for a later iteration**. No QEMU/native
  cross-build concerns when that happens — it's a plain static build.

## Future-proofing the CMS seam (deferred, not built)

To keep the option of a web editor open without any later migration:

- Content remains **flat Markdown with conventional frontmatter** and a
  predictable folder layout.
- A Git-based CMS (**Sveltia** — lightweight, or **TinaCMS** — inline visual
  editing) can later be layered on to edit the *same* files and commit back to
  the repo, preserving a single source of truth.

## Open questions / to confirm at planning time

- Exact CI deploy mechanism to the VPS (reuse an existing deploy key/pattern vs.
  new workflow) — to be settled when writing the implementation plan.
- Whether any custom frontmatter fields are needed beyond Starlight's schema.
