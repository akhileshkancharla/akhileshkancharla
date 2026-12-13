import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { ProjectList } from "@/components/project-list";
import { Timeline } from "@/components/timeline";
import { experience } from "@/content/experience";
import { leadership } from "@/content/leadership";
import { getProject } from "@/lib/content/projects";

const description = "AI research at AxplusB Technologies, institutional engineering at MGIT, and student leadership by Akhilesh Kancharla.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience/" },
  openGraph: { title: "Experience — Akhilesh Kancharla", description, url: "/experience/" },
  twitter: { card: "summary", title: "Experience — Akhilesh Kancharla", description },
};

export default function ExperiencePage() {
  return (
    <main id="main" className="shell page">
      <PageIntro eyebrow="Experience" title="Engineering and leadership" description={description} />
      {experience.length > 0 && <section className="subpage-section"><h2>Professional experience</h2><Timeline items={experience} /></section>}
      <section className="subpage-section">
        <h2>Institutional engineering</h2>
        <ProjectList items={[getProject("vantage")]} />
      </section>
      <section className="subpage-section">
        <h2>Leadership & community</h2>
        <Timeline items={leadership} />
      </section>
      <nav className="case-end" aria-label="Experience navigation">
        <Link href="/about/">Education and achievements</Link>
        <Link href="/resume/">View résumé</Link>
      </nav>
    </main>
  );
}
