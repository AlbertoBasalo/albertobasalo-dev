# Alberto Basalo — Agent instructions

> The site must help visitors find professional training and consulting in AI-driven development. You choose how, within these limits:

- Get approval from Alberto before you integrate into `master`, publish to `production`, change the brand, or go out of the [scope](#features).
- Do not publish draft course content or change course offers, legal text, or contact destinations without approval.
- Do not commit credentials, private customer data, or generated `dist/` files.
- Write the documents in English with ASD-STE100 principles. Write each fact in one place. Write public content in Spanish.
- Keep each document under 100 instructions: lines with text, without headings, table headers, comments, code, and diagrams. If this one exceeds the limit, move its largest section to `docs/`. Leave a summary and link. CHANGELOG and archives have no maximum.

## Product

### Users

- **Professional developer:** wants to find training for current work, because available courses differ in topic and level.
- **Company or training provider:** wants to find an instructor or consultant, because its teams need specific skills and support.
- **Visitor:** wants to know Alberto's experience and how to contact him.

### Features

- **[Professional services](docs/product/features/F0001.services.feature):** visitors find consulting and training offers and contact links.
- **[Course catalog](docs/product/features/F0002.courses.feature):** visitors find courses by group and open their details.
- **[Portfolio](docs/product/features/F0003.portfolio.feature):** visitors see Alberto's experience and training partners.
- **[Site navigation](docs/product/features/F0004.navigation.feature):** visitors navigate the site, select a theme, and read legal pages.
- **[Article publication](docs/product/features/F0005.articles.feature):** visitors browse and read blog articles at `/blog/`.
- **[Academy training content](docs/product/features/F0006.academy-formacion.feature):** visitors find the training messages moved from the former aicode.academy site inside `/formacion`.
- **Out of scope:** course enrollment, payment, user accounts, and training delivery. The site gives information and links to the services.
- **Planned:** see the [ROADMAP](ROADMAP.md). Do not implement plans without approval.

### Domain

- **Course:** published Markdown entry with a unique slug, title, description, and optional metadata.
- **Course group:** entrance, specialization, or advanced. The code uses `entrada`, `especializaciones`, and `avanzado`.
- **Course draft:** content outside the published collection. The draft for Ingeniería Inteligente is in `.product/cursos/`.
- **Article:** published Markdown entry with a unique slug, title, subtitle, description, category, and date. Optional `draft: true` keeps it out of public routes.
- **Article category:** `herramientas` or `procedimientos`. Category pages live at `/blog/{category}/`.
- **Service:** training or consulting described on a public page.
- **Release:** a verified commit promoted from `master` to `production`.

## Programming

### Stack

- **Site:** Astro with TypeScript and Blades CSS, because it generates a static site without a server.
- **Tools:** use Bun for packages and scripts. Use Node.js 26.10.0 and Bun 1.5.0 in the Cloudflare build.
- **Commands:** `bun install --frozen-lockfile` installs dependencies. `bun run dev` starts the site. `bun run build` verifies compilation. `bun run preview` serves the build.
- **Environment:** the project supports local Windows with PowerShell and Cloudflare's build environment.
- **Tests:** `bun run test` is a placeholder, not a verification result. No lint command exists.

### Architecture

- **Routes:** `src/pages/` maps paths to Astro pages. Do not change published paths without an approved redirect plan.
- **Content:** `src/content.config.ts` defines schemas. `src/content/cursos/`, `src/content/blog/`, and `src/content/legal/` contain published Markdown.
- **Courses:** `CursoList.astro` groups courses and sorts them by order. `src/pages/cursos/[slug].astro` renders each course and its structured data.
- **Articles:** `BlogList.astro` sorts articles by date. `src/pages/blog/[slug].astro` renders each article. Category pages filter by `herramientas` or `procedimientos`.
- **Layout:** `src/layouts/` defines the common header, footer, theme, and metadata. `src/components/` holds reusable UI.
- **Brand:** use [DESIGN.md](DESIGN.md) and the [identity source](https://github.com/AlbertoBasalo/albertobasalo), in `brand/`. Change the source first when Alberto approves a brand change.
- **Logo:** since 02/01/2027 the personal logo is `Ab_` (neutral A, blue b, green cursor). Its files are `src/assets/brand/ab-mark-dark.svg` and `ab-mark-light.svg`, copied from `brand/assets/mark/` of the identity repository.
- **Distribution:** the Cloudflare Pages project `albertobasalo-dev` builds from Git with `bun install --frozen-lockfile && bun run build` and serves `dist/`. `dist/` is not committed.
- **Branches:** `master` builds the preview. `production` is the live site, [albertobasalo.com](https://albertobasalo.com). `albertobasalo.dev` redirects with 301 to `albertobasalo.com` and keeps the path.
- **Agent skills:** `.agents/skills/` contains earlier guidance. This file replaces the old initialize template. The current DESIGN takes precedence over the old visual skills.

### Requirements

- `B1` The site SHALL retain published URLs or return an approved permanent redirect to an equivalent page. **Check:** HTTP status and destination for affected URLs.
- `B2` The site SHALL compile from the lockfile without a committed build output. **Check:** frozen install and build in Cloudflare preview.
- `B3` The UI SHALL follow the shared design system and support both themes, keyboard focus, and readable content on mobile. **Check:** affected pages at desktop and 375 px in both themes.
- `B4` Each public page SHALL have a title, description, and canonical URL on albertobasalo.com. **Check:** HTML metadata and sitemap.

## Process

### Lifecycle

- **Agree** on the change before the code.
  - If behavior changes, change its [Feature](docs/product/features/) first.
  - Write a Spec in `docs/programming/specs/` only if a change does not fit in the conversation or Alberto must approve it before the code. The next ID is `S0001`.
  - Do not write code for a Spec in `draft`. Only Alberto changes its status to `approved`.
- **Develop** in a branch `type/slug` from `master`. Keep source names consistent with Astro conventions.
- **Verify** each point of [Verification](#verification).
- **Deliver** after approval from Alberto, with Conventional Commits that give the reason and the evidence.
  - Archive the Spec. The Feature stays current.
  - Integrate only the approved commit into `master`. Cloudflare builds its preview.
  - Before release, fetch `origin` and verify that local `master` and the successful preview match the approved commit.
  - Run `bun run release` to promote `master` to `production` without force. Verify that Cloudflare publishes that commit.

### Verification

- **Code:** run the frozen install and `bun run build`, or verify the Cloudflare build of the exact commit.
- **Behavior:** check each changed Scenario and report its ID. Verify affected routes and redirects in preview and production.
- **Documents:** compare them with the source, check their links, and preserve existing IDs. Do not rewrite history.
- **Quality:** review the change as a reviewer who did not write it. Look for errors, risks, debt, and inconsistent terms. Change only what the task needs.
- **Findings:** correct what you find within scope. Otherwise write it in [FINDINGS](FINDINGS.md).
- **Report:** what changed, the evidence, what you did not check, and what Alberto must decide.

### Tracking

- **[ROADMAP](ROADMAP.md):** what we want. Only Alberto approves changes to goals and measures.
- **[STATUS](STATUS.md):** who does what now. Read it when you start. Update it when you finish a step, cannot continue, or need a decision.
- **Items of STATUS:** one line each, `@name`: task, and a maximum of 10 per section. Change only yours. Delegate in NEXT.
- **[FINDINGS](FINDINGS.md):** broken behavior, risk, or debt. Read it when you start. Before each release, review the project and select what to correct. Delete a finding when its correction passes verification.
- **[CHANGELOG](CHANGELOG.md):** what changed for visitors. Move a completed goal here from ROADMAP in the same commit.
