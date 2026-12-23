import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { about } from "../content";
import { ExternalIcon, UserIcon } from "../lib/icons";
import { Section, SectionHeading } from "./Section";

const ease = [0.22, 1, 0.36, 1] as const;

const citations = about.citations ?? [];
const MARKER = /\[\^([\w-]+)\]/g;

/** Footnote numbers follow the order citations are first used in the text. */
const order: string[] = [];
for (const p of about.paragraphs)
  for (const m of p.matchAll(MARKER))
    if (!order.includes(m[1]) && citations.some((c) => c.id === m[1])) order.push(m[1]);
const used = order.map((id) => citations.find((c) => c.id === id)!);

/** Replace `[^id]` markers with superscript links to the reference list. */
function withCitations(text: string): ReactNode[] {
  return text.split(MARKER).map((part, i) => {
    if (i % 2 === 0) return part;
    const n = order.indexOf(part) + 1;
    if (n === 0) return null; // unknown id: drop the marker
    return (
      <sup key={i} className="cite-ref" id={`cite-ref-${part}`}>
        <a href={`#cite-${part}`} aria-label={`Citation ${n}`}>
          {n}
        </a>
      </sup>
    );
  });
}

export function About() {
  const { quote, paragraphs } = about;

  return (
    <Section id="about">
      <SectionHeading icon={<UserIcon />} path="~/about">
        About Me
      </SectionHeading>

      <div className={`about-layout ${quote ? "" : "no-quote"}`.trim()}>
        {quote && (
          <motion.figure
            className="about-quote"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease }}
          >
            <span className="quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote cite={quote.url}>
              <p>{quote.text}</p>
            </blockquote>
            <figcaption>
              <span className="quote-author">{quote.author}</span>
              <cite className="quote-source">
                {quote.url ? (
                  <a href={quote.url} target="_blank" rel="noopener noreferrer">
                    {quote.source}
                    <ExternalIcon />
                  </a>
                ) : (
                  quote.source
                )}
              </cite>
            </figcaption>
          </motion.figure>
        )}

        <motion.article
          className="about-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
        >
          <div className="about-card-bar" aria-hidden="true">
            <span />
            <span />
            <span />
            <code>about.md</code>
          </div>
          <div className="prose">
            {paragraphs.map((p, i) => (
              <p key={i}>{withCitations(p)}</p>
            ))}
          </div>

          {used.length > 0 && (
            <footer className="about-refs">
              <h3>References</h3>
              <ol>
                {used.map((c) => (
                  <li key={c.id} id={`cite-${c.id}`}>
                    <a className="ref-back" href={`#cite-ref-${c.id}`} aria-label="Back to text">
                      ↑
                    </a>
                    <span>
                      {c.url ? (
                        <a href={c.url} target="_blank" rel="noopener noreferrer" className="ref-source">
                          {c.source}
                          <ExternalIcon />
                        </a>
                      ) : (
                        <span className="ref-source">{c.source}</span>
                      )}
                      {c.note && <span className="ref-note"> {c.note}</span>}
                    </span>
                  </li>
                ))}
              </ol>
            </footer>
          )}
        </motion.article>
      </div>
    </Section>
  );
}
