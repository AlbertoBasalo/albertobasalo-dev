export type CtaIcon =
  | "file-code"
  | "boxes"
  | "bot"
  | "sparkles"
  | "shield-check"
  | "sliders-horizontal"
  | "calendar-days"
  | "arrow-right"
  | "book-open"
  | "graduation-cap"
  | "external-link"
  | "mail"
  | "linkedin";

/** @deprecated Prefer CtaIcon; kept as alias for card icons. */
export type CardIcon = CtaIcon;

export type Cta = {
  text: string;
  link: string;
  icon?: CtaIcon;
  /** Default: before for leading icons, after for arrow/external. */
  iconPosition?: "before" | "after";
};

export type Card = {
  title: string;
  description: string;
  cta?: Cta;
  icon?: CardIcon;
};

export type SectionProps = {
  title: string;
  subtitle: string;
  cards: Card[];
  cta?: Cta;
};
