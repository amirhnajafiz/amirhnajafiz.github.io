import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { about, research } from "../content";
import type { PillarId } from "../types/content";
import { ChevronDownIcon, CpuIcon, DatabaseIcon, DetailGlyph, MailIcon, ShieldIcon } from "../lib/icons";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const PILLAR_ICON: Record<PillarId, typeof CpuIcon> = {
  os: CpuIcon,
  storage: DatabaseIcon,
  security: ShieldIcon,
};

/* ---- Background: a memory-block grid where a few blocks softly light up ---- */
const CELL = 48;
const COLORS = ["os", "storage", "security"] as const;

// Deterministic pseudo-random so the pattern is stable between renders.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}
const rand = seeded(42);
const BLOCKS = Array.from({ length: 34 }, (_, i) => ({
  col: Math.floor(rand() * 40),
  row: Math.floor(rand() * 22),
  color: COLORS[i % 3],
  delay: (rand() * 9).toFixed(2),
  duration: (6 + rand() * 5).toFixed(2),
}));

function BlockGrid() {
  return (
    <div className="hero-grid" aria-hidden="true">
      {BLOCKS.map((b, i) => (
        <span
          key={i}
          className={`hero-block block-${b.color}`}
          style={{
            left: b.col * CELL,
            top: b.row * CELL,
            width: CELL,
            height: CELL,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

/* ---- Terminal line that types each research pillar in turn ---- */
function TypedFocus() {
  const reduce = useReducedMotion();
  const words = research.pillars;
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(reduce ? words[0].title.length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index].title;
    let delay = deleting ? 35 : 70;
    if (!deleting && length === word.length) delay = 2200;
    if (deleting && length === 0) delay = 350;

    const t = setTimeout(() => {
      if (!deleting && length === word.length) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else setLength(length + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(t);
  }, [reduce, words, index, length, deleting]);

  const current = words[index];
  return (
    <p className="hero-terminal" aria-label={`Research focus: ${words.map((w) => w.title).join(", ")}`}>
      <span className="prompt" aria-hidden="true">~$</span>
      <span className="cmd" aria-hidden="true">focus --on</span>
      <span className={`typed typed-${current.id}`} aria-hidden="true">
        {current.title.slice(0, length)}
      </span>
      <span className="caret" aria-hidden="true" />
    </p>
  );
}

export function Hero() {
  return (
    <header id="top" className="hero">
      <BlockGrid />

      <motion.div className="hero-inner" variants={container} initial="hidden" animate="show">
        <div className="hero-text">
          <motion.span className="hero-eyebrow" variants={item}>
            {about.details[0]?.value}
          </motion.span>
          <motion.h1 variants={item}>{about.name}</motion.h1>

          <motion.ul className="hero-pillars" variants={item} aria-label="Research areas">
            {research.pillars.map((p) => {
              const Icon = PILLAR_ICON[p.id];
              return (
                <li key={p.id} className={`chip chip-${p.id}`}>
                  <a href="#research">
                    <Icon />
                    {p.title}
                  </a>
                </li>
              );
            })}
          </motion.ul>

          <motion.div variants={item}>
            <TypedFocus />
          </motion.div>

          <motion.ul className="hero-details" variants={item}>
            {about.details.slice(1).map((d) => (
              <li key={d.label}>
                <span className="detail-icon" aria-hidden="true">
                  <DetailGlyph name={d.icon} />
                </span>
                <span className="detail-text">
                  <span className="label">{d.label}</span>
                  {d.value}
                </span>
              </li>
            ))}
          </motion.ul>

          <motion.a
            className="hero-email"
            href={`mailto:${about.email}`}
            variants={item}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
          >
            <MailIcon />
            {about.email}
          </motion.a>
        </div>

        <motion.div className="hero-photo" variants={item}>
          <div className="orbit" aria-hidden="true">
            <span className="orbit-dot dot-os" />
            <span className="orbit-dot dot-storage" />
            <span className="orbit-dot dot-security" />
          </div>
          <img src={about.photo} alt={about.name} />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero-scroll"
        aria-label="Scroll to content"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDownIcon />
      </motion.a>
    </header>
  );
}
