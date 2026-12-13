import Link from "next/link";
import { ExternalLink } from "@/components/external-link";
import type { ResearchItem } from "@/types/content";

export function ResearchEntry({ item, id }: { item: ResearchItem; id?: string }) {
  return (
    <article className="research-entry" id={id}>
      <div className="research-meta"><span>{item.topic}</span><span>{item.status}</span></div>
      <h3>{item.title}</h3>
      <p>{item.summary}</p>
      {item.collaborators?.length ? <p className="small-copy">With {item.collaborators.join(", ")}</p> : null}
      {(item.paperPdf || item.link || item.projectSlug) && (
        <div className="research-actions">
          {item.paperPdf && <a className="text-link" href={item.paperPdf}>Read the camera-ready paper (PDF)</a>}
          {item.link && <ExternalLink className="text-link" href={item.link}>Research repository</ExternalLink>}
          {item.projectSlug && <Link className="text-link" href={`/projects/${item.projectSlug}/`}>Related case study</Link>}
        </div>
      )}
    </article>
  );
}
