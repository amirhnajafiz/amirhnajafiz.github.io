import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { cv, site } from "../content";
import { CloseIcon, DownloadIcon, MenuIcon } from "../lib/icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  // Highlight the nav link of the section currently in the middle of the viewport.
  useEffect(() => {
    const sections = site.nav
      .map((n) => document.querySelector<HTMLElement>(n.href))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((el) => observer.observe(el));
    const onTop = () => window.scrollY < 200 && setActive("");
    window.addEventListener("scroll", onTop, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onTop);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`.trim()}>
      <div className="container">
        <a href="#top" className="brand">
          <img src={site.logo} alt={`${site.siteTitle} logo`} />
          <span>{site.siteTitle}</span>
        </a>

        <ul className="nav-links" style={{ display: open ? "flex" : undefined }}>
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className={active === item.href ? "active" : undefined}
                aria-current={active === item.href ? "location" : undefined}
              >
                {active === item.href && (
                  <motion.span
                    className="nav-active-pill"
                    layoutId="nav-active"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-label">{item.label}</span>
              </a>
            </li>
          ))}
          <li className="nav-cv-mobile">
            <a
              href={cv.link}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={() => setOpen(false)}
            >
              <DownloadIcon />
              Download CV
            </a>
          </li>
        </ul>

        <motion.a
          className="nav-cv"
          href={cv.link}
          target="_blank"
          rel="noopener noreferrer"
          download
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <DownloadIcon />
          CV
        </motion.a>

        <button
          className="nav-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
              style={{ display: "grid" }}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
    </nav>
  );
}
