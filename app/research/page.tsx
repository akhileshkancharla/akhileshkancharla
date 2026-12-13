import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ResearchEntry } from "@/components/research-entry";
import { research } from "@/content/research";

const description = "Research in structured extraction, adaptive spiking neural networks, materials machine learning, and related experiments.";

export const metadata: Metadata = {
  title: "Research",
  description,
  alternates: { canonical: "/research/" },
  openGraph: { title: "Research — Akhilesh Kancharla", description, url: "/research/", images: [] },
  twitter: { card: "summary", title: "Research — Akhilesh Kancharla", description, images: [] },
};

export default function ResearchPage() {
  return (
    <main id="main" className="shell page">
      <PageIntro eyebrow="Research / Experiments" title="Research and experiments" description={description} />
      <div className="research-index">{research.map((item) => <ResearchEntry item={item} id={item.slug} key={item.slug} />)}</div>
    </main>
  );
}
