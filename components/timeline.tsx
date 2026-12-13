import type { TimelineItem } from "@/types/content";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article key={`${item.organization}-${item.role}`}>
          <div><h3>{item.organization}</h3><p>{item.role}</p></div>
          {item.period && <time>{item.period}</time>}
          {item.highlights?.length ? (
            <div className="timeline-contributions">
              <p>{item.description}</p>
              <ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
            </div>
          ) : <p>{item.description}</p>}
        </article>
      ))}
    </div>
  );
}
