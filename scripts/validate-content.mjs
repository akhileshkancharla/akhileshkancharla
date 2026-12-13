import { readFileSync } from "node:fs";
import { loadContent, loadProjects, validateProjectRecords } from "./content-validator.mjs";

const projects = validateProjectRecords(loadProjects());
const projectSlugs = new Set(projects.map((item) => item.slug));
const { achievements, certifications } = loadContent(new URL("../content/credentials.ts", import.meta.url));
const { research } = loadContent(new URL("../content/research.ts", import.meta.url));
const { currentActivities, featured, researchHighlightSlugs, selectedProjectSlugs } = loadContent(new URL("../content/home.ts", import.meta.url));
const researchSlugs = new Set(research.map((item) => item.slug));
const achievementSlugs = new Set(achievements.map((item) => item.slug));

function validateReferences(label, slugs, available) {
  const seen = new Set();
  for (const slug of slugs) {
    if (!available.has(slug) || seen.has(slug)) throw new Error(`Invalid ${label} reference: ${slug}`);
    seen.add(slug);
  }
}

if (researchSlugs.size !== research.length || achievementSlugs.size !== achievements.length) {
  throw new Error("Research and achievement IDs must be unique");
}

const featuredTargets = { project: projectSlugs, research: researchSlugs, achievement: achievementSlugs };
for (const [kind, available] of Object.entries(featuredTargets)) {
  validateReferences(`featured ${kind}`, featured.filter((item) => item.kind === kind).map((item) => item.slug), available);
}
for (const item of featured) {
  if (!Object.hasOwn(featuredTargets, item.kind)) throw new Error(`Unknown featured item kind: ${item.kind}`);
}
validateReferences("Now", currentActivities.map((item) => item.researchSlug), researchSlugs);
validateReferences("selected project", selectedProjectSlugs, projectSlugs);
validateReferences("research highlight", researchHighlightSlugs, researchSlugs);

const projectOnlySlugs = new Set(["intelligent-dead-reckoning", "dam-break-inundation", "intelligent-autoscaling-of-microservices"]);
for (const item of [...research, ...achievements]) {
  if (item.projectSlug && !projectSlugs.has(item.projectSlug)) throw new Error(`Unknown project for ${item.slug}`);
}
for (const item of research) {
  if (projectOnlySlugs.has(item.slug) || projectOnlySlugs.has(item.projectSlug)) throw new Error(`Project-only item in research: ${item.slug}`);
}

const externalLinks = [
  ...projects.flatMap((item) => [item.repository, ...((item.links ?? []).map((link) => link.href))]),
  ...research.map((item) => item.link),
  ...certifications.map((item) => item.verificationUrl),
].filter((href) => href !== undefined);
for (const href of externalLinks) {
  if (new URL(href).protocol !== "https:") throw new Error("Portfolio evidence links must use HTTPS");
}

const pdfPaths = ["/akhilesh-kancharla-resume.pdf", ...research.flatMap((item) => item.paperPdf ? [item.paperPdf] : [])];
for (const path of pdfPaths) {
  if (!/^\/[a-z0-9-]+\.pdf$/.test(path)) throw new Error(`Invalid public PDF path: ${path}`);
  const pdf = readFileSync(new URL(`../public${path}`, import.meta.url));
  if (pdf.subarray(0, 5).toString() !== "%PDF-") throw new Error(`Invalid PDF: ${path}`);
}
const preview = readFileSync(new URL("../public/akhilesh-kancharla-resume.png", import.meta.url));
if (preview.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
  throw new Error("Résumé preview must be a valid PNG file");
}

console.log(`Validated ${projects.length} projects, ${research.length} research items, portfolio references, and résumé assets.`);
