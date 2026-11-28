export type ProgramSlug =
  | "education"
  | "health"
  | "environment"
  | "community"
  | "employment";

export type ActivityStat = {
  label: string;
  value: string;
};

export type ActivityPerson = {
  name: string;
  role: string;
};

export type Activity = {
  slug: string;
  title: string;
  program: ProgramSlug;
  date: string;
  endDate?: string;
  location: string;
  summary: string;
  body: string[];
  quote?: string;
  coverImage: string;
  gallery?: string[];
  stats?: ActivityStat[];
  people?: ActivityPerson[];
  featured?: boolean;
  tags?: string[];
};

export type Program = {
  slug: ProgramSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  focus: string[];
};

export type SiteStat = {
  label: string;
  value: string;
  hint?: string;
};

export type ObjectiveGroup = {
  slug: string;
  title: string;
  summary: string;
  items: string[];
};

export type Member = {
  slug: string;
  name: string;
  role: string;
  organization?: string;
  business?: string;
  photo: string;
};
