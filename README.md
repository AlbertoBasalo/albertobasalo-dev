# albertobasalo-dev
# Alberto Basalo web site

Astro project for [Alberto Basalo](https://albertobasalo.dev)

Identidad visual 2027 copiada desde [AlbertoBasalo/albertobasalo](https://github.com/AlbertoBasalo/albertobasalo). Los cambios de marca se hacen solo en ese repositorio.

[Repository](https://github.com/AlbertoBasalo/albertobasalo-dev)

## Desarrollo y publicación

- Instala las dependencias con `bun install --frozen-lockfile`.
- Compila en local, si lo necesitas, con `bun run build`.
- Sube cambios a `master`. Cloudflare Pages compila y genera una vista previa.
- Comprueba que la vista previa corresponde al commit de `master` que quieres publicar.
- Ejecuta `git fetch origin` y comprueba que tu `master` local coincide con el commit aprobado. Ejecuta `bun run release` para promoverlo a `production` sin forzar.
- Cloudflare Pages compila en producción al subir cambios a `production`. Usa `bun install --frozen-lockfile && bun run build` y publica `dist/`.
- No guardes `dist/` en Git.

---

**Author** · [X-Twitter](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/)  
**Courses in Spanish** · [A.I. Code Academy](https://aicode.academy)
**Repository** · [GitHub / AIDDbot](https://github.com/AIDDbot/AIDDbot)
