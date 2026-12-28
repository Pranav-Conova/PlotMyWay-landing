import type { Faq } from "../site/content";

interface Props {
  faqs: Faq[];
  /** The heading level each question takes. */
  level?: "h2" | "h3";
}

export default function FaqList({ faqs, level: Level = "h3" }: Props) {
  return (
    <div className="faq-list">
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0}>
          <summary>
            <Level>{f.q}</Level>
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
