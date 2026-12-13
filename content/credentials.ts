import type { Achievement, Certification } from "@/types/content";

export const certifications: Certification[] = [
  {
    name: "Fabric Data Engineer Associate",
    issuer: "Microsoft",
    detail: "October 2026",
    verificationUrl: "https://learn.microsoft.com/en-us/users/akhileshkancharla/credentials/2e01636acb7e0671",
  },
  {
    name: "GitHub Foundations",
    issuer: "GitHub",
    detail: "October 2026",
    verificationUrl: "https://learn.microsoft.com/en-us/users/akhileshkancharla/credentials/77dce91aec0703fb",
  },
  {
    name: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    detail: "2026",
    verificationUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=DCAC63A44BFA5D1FBA519B6AE80D95820F35B99E5DE1AC7033D55BFB4D08C857",
  },
  {
    name: "Fusion AI Agent Studio Certified Foundations Associate – Rel 1",
    issuer: "Oracle",
    detail: "2026",
    verificationUrl: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D0D999DEE6593BD012E6F8B4612DC643279199CFB24C535D42A1375BB2602129",
  },
  { name: "Java Programming", issuer: "NPTEL · IIT Kharagpur", detail: "Elite + Silver Medal · Top 1%" },
];

export const achievements: Achievement[] = [
  {
    slug: "bharat-techfusion",
    title: "Second Prize, Bharat Techfusion 2K26",
    description: "AI & Software category for SemiRestore, co-developed with Likhitha Yepalagunta.",
    projectSlug: "semirestore",
  },
  {
    slug: "iit-madras-edd",
    title: "10th place, IIT Madras EDD 2026",
    description: "Represented MGIT through the Idea Incubator.",
  },
];

export const technicalSkills = [
  { label: "Programming & data", items: ["Python", "SQL", "PostgreSQL", "pandas", "NumPy", "C"] },
  { label: "Machine learning", items: ["PyTorch", "computer vision", "model evaluation", "LLM benchmarking"] },
  { label: "Engineering", items: ["FastAPI", "Flask", "Docker", "Git", "pytest", "Linux"] },
];
