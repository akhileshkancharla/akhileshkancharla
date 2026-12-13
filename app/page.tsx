import Link from "next/link";
import { ProjectList } from "@/components/project-list";
import { ResearchEntry } from "@/components/research-entry";
import { SectionHeading } from "@/components/section-heading";
import { Timeline } from "@/components/timeline";
import { achievements, technicalSkills } from "@/content/credentials";
import { education } from "@/content/experience";
import { currentActivities, featured, researchHighlightSlugs, selectedProjectSlugs } from "@/content/home";
import { profile, siteConfig } from "@/content/profile";
import { research } from "@/content/research";
import { getProject } from "@/lib/content/projects";

function getResearch(slug: string) {
  const item = research.find((entry) => entry.slug === slug);
  if (!item) throw new Error(`Unknown research item: ${slug}`);
  return item;
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: siteConfig.url,
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    url: siteConfig.url,
    email: profile.email,
    sameAs: [profile.social.github, profile.social.linkedin],
    knowsAbout: technicalSkills.flatMap((group) => group.items),
  },
};

export default function Home() {
  return (
    <main id="main">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-kicker"><span>Portfolio / 2026</span><span>{profile.location}</span></div>
        <div className="hero-grid">
          <h1 id="hero-title">{profile.name}</h1>
          <div className="hero-copy"><p className="positioning">{profile.positioning}</p><p>{profile.introduction}</p><div className="hero-links"><Link className="button-link" href="/projects/">View selected work <span aria-hidden="true">→</span></Link><Link className="text-link" href="/resume/">Résumé</Link><a className="text-link" href={profile.social.email}>Email</a></div></div>
        </div>
        <div className="focus-line" aria-label="Current focus"><span>Current focus</span><p>Model evaluation · reliable data pipelines · applied AI</p></div>
      </section>

      <section className="section shell" aria-labelledby="featured-title">
        <SectionHeading id="featured-title" index="01" title="Featured" />
        <div className="single-column-offset">
          {featured.map(({ kind, slug }) => {
            if (kind === "research") {
              const item = getResearch(slug);
              return (
                <article className="research-entry" key={slug}>
                  <div className="research-meta"><span>{item.topic}</span><span>{item.status}</span></div>
                  <h3><Link href={`/research/#${slug}`}>{item.title}</Link></h3>
                  {item.paperPdf && <p><a className="text-link" href={item.paperPdf}>Read the camera-ready paper (PDF)</a></p>}
                </article>
              );
            }
            if (kind === "project") {
              const project = getProject(slug);
              return <article className="research-entry" key={slug}><div className="research-meta"><span>{project.eyebrow}</span></div><h3><Link href={`/projects/${slug}/`}>{project.name}</Link></h3><p>{project.summary}</p></article>;
            }
            const item = achievements.find((achievement) => achievement.slug === slug);
            if (!item) throw new Error(`Unknown achievement: ${slug}`);
            return <article className="research-entry" key={slug}><h3><Link href={`/about/#${slug}`}>{item.title}</Link></h3><p>{item.description}</p></article>;
          })}
        </div>
      </section>

      <section className="section shell compact-section" aria-labelledby="current-work-title">
        <SectionHeading id="current-work-title" index="02" title="Now" />
        {currentActivities.map(({ researchSlug, description }) => (
          <div className="now-strip" key={researchSlug}><span className="pulse-dot" aria-hidden="true" /><div><h3>{getResearch(researchSlug).title}</h3><p>{description}</p></div><Link className="text-link" href={`/research/#${researchSlug}`}>Read update →</Link></div>
        ))}
      </section>

      <section className="section shell" aria-labelledby="selected-work-title"><SectionHeading id="selected-work-title" index="03" title="Selected work" action={<Link className="text-link" href="/projects/">All projects →</Link>} /><ProjectList items={selectedProjectSlugs.map(getProject)} /></section>

      <section className="section shell" aria-labelledby="research-title"><SectionHeading id="research-title" index="04" title="Research highlights" action={<Link className="text-link" href="/research/">All research →</Link>} /><div className="single-column-offset">{researchHighlightSlugs.map((slug) => <ResearchEntry item={getResearch(slug)} key={slug} />)}</div></section>

      <section className="section shell" aria-labelledby="education-title"><SectionHeading id="education-title" index="05" title="Education" /><Timeline items={education} /></section>

      <section className="closing shell"><h2>Get in touch</h2><p>{profile.availability}</p><a className="button-link" href={profile.social.email}>Email me <span aria-hidden="true">→</span></a></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, "\\u003c") }} />
    </main>
  );
}
