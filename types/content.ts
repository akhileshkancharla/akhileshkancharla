export type ProjectStatus = "active" | "complete" | "in-progress";

export type LinkItem = { label: string; href: string };

export type CaseStudySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  status: ProjectStatus;
  summary: string;
  thesis: string;
  categories: string[];
  technologies: string[];
  role: string[];
  repository?: string;
  links?: LinkItem[];
  sections: CaseStudySection[];
  relatedProjectSlugs?: string[];
};

export type ResearchItem = {
  slug: string;
  title: string;
  topic: string;
  status: string;
  summary: string;
  collaborators?: string[];
  link?: string;
  paperPdf?: string;
  projectSlug?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  detail: string;
  verificationUrl?: string;
  learning?: string;
};

export type Achievement = {
  slug: string;
  title: string;
  description: string;
  projectSlug?: string;
};

export type TimelineItem = {
  organization: string;
  role: string;
  period?: string;
  description: string;
  highlights?: string[];
};
