import type { CtaIcon, SectionProps } from "../components/Section.types";

export type FormacionContent = {
  layout: {
    title: string;
    description: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta?: {
      text: string;
      link: string;
    };
  };
  featured: {
    title: string;
    subtitle: string;
    courses: Array<{
      title: string;
      description: string;
      cta: {
        text: string;
        link: string;
        external?: boolean;
        icon?: CtaIcon;
      };
    }>;
    catalog: { text: string; link: string; icon?: CtaIcon };
  };
  why: SectionProps;
  services: SectionProps;
  custom: SectionProps;
};

export const FORMACION: FormacionContent = {
  layout: {
    title: "Formación",
    description:
      "Formación práctica en IA para desarrolladores: cursos publicados y programas a medida para empresas y academias.",
  },
  hero: {
    title: "Formación",
    subtitle:
      "Formación práctica en IA para desarrolladores: cursos publicados y programas a medida.",
    cta: {
      text: "La IA no te quitará el trabajo, pero lo cambiará para siempre.",
      link: "",
    },
  },
  featured: {
    title: "Cursos destacados",
    subtitle: "Empieza por el curso completo o por el foco en especificaciones.",
    courses: [
      {
        title: "Programación Inteligente",
        description:
          "Curso completo sobre el desarrollo de software con IA.",
        cta: {
          text: "Curso estrella en TrainingIT",
          link: "https://www.trainingit.es/producto/programacion-inteligente-ia/",
          external: true,
          icon: "external-link",
        },
      },
      {
        title: "Spec-Driven Development Inteligente",
        description:
          "Curso corto focalizado en el desarrollo de software con IA.",
        cta: {
          text: "Novedad en Udemy",
          link: "https://www.udemy.com/course/spec-driven-development-inteligente/?referralCode=D67B0EB2BD294D29A5B7",
          external: true,
          icon: "graduation-cap",
        },
      },
    ],
    catalog: {
      text: "Ver catálogo completo",
      link: "/cursos/",
      icon: "book-open",
    },
  },
  why: {
    title: "¿Le sacas partido a la IA?",
    subtitle:
      "Aprende a subir el rendimiento sin renunciar a un código que se pueda mantener.",
    cards: [
      {
        title: "Spec Driven Development",
        description:
          "Pasa del Vibe Coding al desarrollo mantenible y de calidad. Especificaciones claras y reglas para alinear agentes, programadores y negocio.",
        icon: "file-code",
      },
      {
        title: "Real World",
        description:
          "Ejemplos con aplicaciones no triviales listas para producción con documentación y pruebas. No sólo greenfield, también software legacy.",
        icon: "boxes",
      },
    ],
    cta: {
      text: "Ver cursos de IA para desarrolladores",
      link: "/cursos/",
      icon: "book-open",
    },
  },
  services: {
    title: "¿En qué te puedo formar?",
    subtitle:
      "Formación freelance para academias y consultoras del sector TI.",
    cards: [
      {
        title: "AI-DD",
        description:
          "Metodología AI-Driven Development para subir la productividad sin perder calidad.",
        icon: "bot",
      },
      {
        title: "Clean Code",
        description:
          "Software más mantenible y escalable, listo para evolucionar con IA.",
        icon: "sparkles",
      },
      {
        title: "Testing",
        description:
          "Pruebas útiles para ganar tranquilidad y desplegar con confianza.",
        icon: "shield-check",
      },
    ],
  },
  custom: {
    title: "Cursos a medida para tu empresa/academia",
    subtitle: "El contenido y el formato se adaptan a tu equipo.",
    cards: [
      {
        title: "Tu contenido",
        description:
          "Escoge editor (VsCode, Cursor, etc.) y agente (Claude, Gemini, Copilot, Codex, etc.).",
        icon: "sliders-horizontal",
      },
      {
        title: "Tu formato",
        description:
          "En directo o en video, con tu calendario, tu bonificación o tus requisitos.",
        icon: "calendar-days",
      },
    ],
    cta: {
      text: "Contacta conmigo en LinkedIn",
      link: "https://www.linkedin.com/in/albertobasalo/",
      icon: "mail",
    },
  },
};
