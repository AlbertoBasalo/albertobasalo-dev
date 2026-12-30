# Alberto Basalo findings

> Open findings. Remove each one after its correction passes verification.

## Risk

> [!WARNING]
> It works now, but it can fail.

### Old agent guidance contradicts the current rules

- **Found by:** review of `.agents/skills/initialize/`, `.agents/skills/futuristic/`, and `.agents/skills/cosmic/`.
- **Effect:** an agent can recreate the old AGENTS template or apply obsolete fonts and colors. AGENTS and DESIGN now define the precedence. Decide which skills to retire before deleting them.

## Debt

> [!NOTE]
> It works, but each change costs more.

- `bun run test` only prints a message. The project has no automated regression tests. **Found by:** review of `package.json`.
- Generated files under `.astro/` are tracked in Git. **Found by:** repository tree review.
- Two migrated articles linked to course slugs that do not exist on this site (`ai-native-engineers`, `vs-code-copilot`). Those links now point to `/cursos/`. **Found by:** blog migration link audit.
