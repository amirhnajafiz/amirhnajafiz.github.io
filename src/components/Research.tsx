import { motion } from "framer-motion";
import { research } from "../content";
import { CompassIcon } from "../lib/icons";
import { PillarArt } from "./PillarIcon";
import { Section, SectionHeading } from "./Section";

export function Research() {
  return (
    <Section id="research">
      <SectionHeading icon={<CompassIcon />} path="~/research">
        Research Focus
      </SectionHeading>
      <p className="section-lead">{research.intro}</p>

      <div className="pillars">
        {research.pillars.map((p, i) => (
          <motion.article
            key={p.id}
            className={`pillar pillar-${p.id}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pillar-visual">
              <PillarArt id={p.id} />
            </div>
            <span className="pillar-index">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.summary}</p>
            <ul className="pillar-tags">
              {p.keywords.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </Section>
  );
}
