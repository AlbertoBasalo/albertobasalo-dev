import type { APIRoute } from "astro";
import { getCollection } from "astro:content";

const SITE = "https://albertobasalo.com";

export const GET: APIRoute = async () => {
  const [cursos, posts] = await Promise.all([
    getCollection("cursos"),
    getCollection("blog"),
  ]);

  const publishedPosts = posts
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));

  const sortedCursos = [...cursos].sort((a, b) =>
    a.data.title.localeCompare(b.data.title, "es"),
  );

  const lines: string[] = [
    "# Alberto Basalo",
    "",
    "> Consultoría y formación para desarrollar con IA. Slogan: Inteligencia aplicada. Enfoque: AI-Driven Development y Spec Driven Development.",
    "",
    "## Formación",
    "",
    `- [Formación](${SITE}/formacion/): Oferta de formación práctica en IA para desarrolladores y equipos.`,
    `- [Catálogo de cursos](${SITE}/cursos/): Lista de cursos publicados.`,
    "",
  ];

  for (const curso of sortedCursos) {
    const slug = curso.data.slug;
    lines.push(
      `- [${curso.data.title}](${SITE}/cursos/${slug}/): ${curso.data.description}`,
    );
  }

  lines.push(
    "",
    "## Blog",
    "",
    `- [Blog](${SITE}/blog/): Artículos sobre programación con IA.`,
    `- [Herramientas](${SITE}/blog/herramientas/): Categoría de herramientas.`,
    `- [Procedimientos](${SITE}/blog/procedimientos/): Categoría de procedimientos.`,
    "",
  );

  for (const post of publishedPosts) {
    const slug = post.data.slug;
    lines.push(
      `- [${post.data.title}](${SITE}/blog/${slug}/): ${post.data.description}`,
    );
  }

  lines.push(
    "",
    "## Portfolio",
    "",
    `- [Portfolio](${SITE}/portfolio/): Experiencia y partners de formación.`,
    "",
    "## Enlaces externos",
    "",
    `- [Spec-Driven Development Inteligente en Udemy](https://www.udemy.com/course/spec-driven-development-inteligente/?referralCode=D67B0EB2BD294D29A5B7): Curso corto de SDD.`,
    `- [AIDDbot](https://aiddbot.com/): Agente para AI-Driven Development.`,
    `- [GitHub AlbertoBasalo](https://github.com/AlbertoBasalo): Código y proyectos públicos.`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
