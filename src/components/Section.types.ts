export type Cta = {
  text: string;
  link: string;
};

export type CardAccent = "primary" | "accent" | "warning";

export type CardIcon =
  | "file-code"
  | "boxes"
  | "bot"
  | "sparkles"
  | "shield-check"
  | "sliders-horizontal"
  | "calendar-days";

export type Card = {
  title: string;
  description: string;
  cta?: Cta;
  icon?: CardIcon;
  accent?: CardAccent;
};

export type SectionProps = {
  title: string;
  subtitle: string;
  cards: Card[];
  cta?: Cta;
};
