import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { Timeline } from "@/components/timeline";
import { technicalSkills } from "@/content/credentials";
import { education } from "@/content/experience";
import { profile } from "@/content/profile";
import { getProject } from "@/lib/content/projects";

const description = "Download or preview the résumé of Akhilesh Kancharla, with AI engineering projects, research, education, and technical skills.";
const resumePdf = "/akhilesh-kancharla-resume.pdf";
const resumeProjectSlugs = ["semirestore", "sfr-void-swelling-ml", "vantage"];

export const metadata: Metadata = {
  title: "Résumé",
  description,
  alternates: { canonical: "/resume/" },
  openGraph: { title: "Résumé — Akhilesh Kancharla", description, url: "/resume/", images: [] },
  twitter: { card: "summary", title: "Résumé — Akhilesh Kancharla", description, images: [] },
};

export default function ResumePage() {
  return (
    <main id="main" className="shell page resume-page">
      <PageIntro eyebrow="Résumé" title={profile.name} description={profile.introduction} aside={<div className="resume-actions"><a className="button-link" href={resumePdf} download>Download PDF</a><a className="text-link" href={resumePdf} target="_blank" rel="noopener noreferrer">Open PDF</a></div>} />
      <section className="resume-section">
        <h2>PDF preview</h2>
        <a href={resumePdf} target="_blank" rel="noopener noreferrer">
          <Image className="resume-preview" src="/akhilesh-kancharla-resume.png" alt="Open the full, selectable-text PDF résumé" width={1191} height={1684} />
        </a>
      </section>
      <section className="resume-section"><h2>Selected work</h2><div className="resume-projects">{resumeProjectSlugs.map(getProject).map((project) => <article key={project.slug}><h3><Link href={`/projects/${project.slug}/`}>{project.name}</Link></h3><p>{project.summary}</p></article>)}</div></section>
      <section className="resume-section"><h2>Education</h2><Timeline items={education} /></section>
      <section className="resume-section"><h2>Technical toolkit</h2><div>{technicalSkills.map((group) => <p className="toolkit" key={group.label}><strong>{group.label}</strong> · {group.items.join(" · ")}</p>)}</div></section>
    </main>
  );
}
