import { useEffect, useRef, useState } from "react";
import { copy, SAMPLE, SAMPLE_DATE_INDEX } from "./copy.js";

/* global __APP_URL__ */
const APP_URL = __APP_URL__;

function initialLang() {
  try {
    return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
  } catch {
    return "en";
  }
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(q.matches);
    const on = (e) => setReduced(e.matches);
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return reduced;
}

function CtaLink({ children, className = "btn primary", ...rest }) {
  return (
    <a className={className} href={APP_URL} {...rest}>
      {children}
    </a>
  );
}

/* ---------- Hero demo: the one animated moment on the page ---------- */
function Demo({ t }) {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState("listen");
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const rootRef = useRef(null);
  const touched = useRef(false);
  const last = SAMPLE.length - 1;

  // Advance one sentence at a time while "playing".
  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => {
      if (idx >= last) setPlaying(false);
      else setIdx(idx + 1);
    }, 1900);
    return () => clearTimeout(id);
  }, [playing, idx, last]);

  // Sweep through the sample once when it scrolls into view (skipped for reduced motion).
  useEffect(() => {
    if (reduced || !rootRef.current || !("IntersectionObserver" in window)) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !touched.current) {
          touched.current = true;
          setPlaying(true);
          obs.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    obs.observe(rootRef.current);
    return () => obs.disconnect();
  }, [reduced]);

  const interact = () => {
    touched.current = true;
  };
  const go = (i) => {
    interact();
    setIdx(Math.max(0, Math.min(last, i)));
  };
  const togglePlay = () => {
    interact();
    if (playing) setPlaying(false);
    else {
      if (idx >= last) setIdx(0);
      setPlaying(true);
    }
  };

  const d = t.demo;
  const pct = ((idx + 1) / SAMPLE.length) * 100;

  return (
    <section className="demo" ref={rootRef} aria-labelledby="demo-title">
      <div className="demo-head">
        <h2 id="demo-title">{d.title}</h2>
        <div className="seg" role="group" aria-label={d.modeLabel}>
          {["listen", "recall"].map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => {
                interact();
                setPlaying(false);
                setMode(m);
              }}
            >
              {d[m]}
            </button>
          ))}
        </div>
      </div>

      {mode === "listen" ? (
        <div className="demo-body">
          <p className="reading" lang="en" role="group" aria-label={d.sentencesLabel}>
            {SAMPLE.map((s, i) => (
              <span key={s}>
                <button
                  type="button"
                  className={"sent" + (i === idx ? " current" : "")}
                  aria-current={i === idx ? "true" : undefined}
                  onClick={() => go(i)}
                >
                  {s}
                </button>{" "}
              </span>
            ))}
          </p>
          <div className="player">
            <button type="button" className="icon" aria-label={d.previous} onClick={() => go(idx - 1)} disabled={idx === 0}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-8 7 8 7" /></svg>
            </button>
            <button type="button" className="btn primary play" onClick={togglePlay}>
              {playing ? d.pause : d.play}
            </button>
            <button type="button" className="icon" aria-label={d.next} onClick={() => go(idx + 1)} disabled={idx === last}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l8 7-8 7" /></svg>
            </button>
            <div className="bar" aria-hidden="true"><span style={{ width: pct + "%" }} /></div>
            <span className="pos">{d.position(idx + 1, SAMPLE.length)}</span>
          </div>
          <p className="fine">{d.noSound}</p>
        </div>
      ) : (
        <div className="demo-body">
          <div className="card">
            <p className="card-label">{d.recallLabel}</p>
            <p className="card-q">{d.question(d.date)}</p>
            <button
              type="button"
              className="btn"
              aria-expanded={revealed}
              aria-controls="demo-answer"
              onClick={() => {
                interact();
                setRevealed(!revealed);
              }}
            >
              {revealed ? d.hide : d.reveal}
            </button>
            <div id="demo-answer" className="answer" hidden={!revealed}>
              <span className="card-label">{d.fromText}</span>
              <span lang="en">{SAMPLE[SAMPLE_DATE_INDEX]}</span>
            </div>
          </div>
        </div>
      )}
      <p className="fine demo-note">{d.note}</p>
    </section>
  );
}

/* ---------- Page ---------- */
export default function App() {
  const [lang, setLang] = useState(initialLang);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);

  return (
    <>
      <a className="skip" href="#main">{t.skip}</a>

      <header className="topbar">
        <div className="wrap bar-inner">
          <a className="brand" href="#top">{t.brand}</a>
          <nav className="nav" aria-label="Sections">
            <a href="#how">{t.nav.how}</a>
            <a href="#privacy">{t.nav.privacy}</a>
            <a href="#faq">{t.nav.faq}</a>
          </nav>
          <div className="seg small" role="group" aria-label={t.langLabel}>
            <button type="button" lang="en" aria-pressed={lang === "en"} onClick={() => setLang("en")}>English</button>
            <button type="button" lang="fr" aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>Français</button>
          </div>
          <CtaLink className="btn primary top-cta">{t.openApp}</CtaLink>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" id="top">
          <div className="hero-copy">
            <h1>{t.hero.title}</h1>
            <p className="lead">{t.hero.lead}</p>
            <div className="cta-row">
              <CtaLink className="btn primary big">{t.openApp}</CtaLink>
              <a className="btn big" href="#how">{t.hero.secondary}</a>
            </div>
            <p className="avail"><span className="dot" aria-hidden="true" />{t.hero.status}</p>
            <p className="caution">{t.hero.caution}</p>
          </div>
          <Demo t={t} />
        </section>

        <section className="features wrap" aria-labelledby="features-title">
          <h2 id="features-title">{t.features.title}</h2>
          <ul className="rows">
            {t.features.items.map((f) => (
              <li key={f.h}>
                <h3>{f.h}</h3>
                <p>{f.p}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="how wrap" id="how" aria-labelledby="how-title">
          <h2 id="how-title">{t.how.title}</h2>
          <ol className="steps">
            {t.how.steps.map((s) => (
              <li key={s.h}>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </li>
            ))}
          </ol>
          <CtaLink className="btn primary big">{t.how.cta}</CtaLink>
        </section>

        <section className="privacy" id="privacy" aria-labelledby="privacy-title">
          <div className="wrap privacy-grid">
            <div>
              <h2 id="privacy-title">{t.privacy.title}</h2>
              <p className="lead">{t.privacy.lead}</p>
            </div>
            <div>
              <ul className="checks">
                {t.privacy.points.map((p) => (
                  <li key={p}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="honest">{t.privacy.honest}</p>
            </div>
          </div>
        </section>

        <section className="limits wrap" aria-labelledby="limits-title">
          <h2 id="limits-title">{t.limits.title}</h2>
          <div className="limits-body">
            <ul>
              {t.limits.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
            <p className="limits-note">{t.limits.note}</p>
          </div>
        </section>

        <section className="faq wrap" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{t.faq.title}</h2>
          <div className="faq-list">
            {t.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final" aria-labelledby="final-title">
          <div className="wrap final-inner">
            <h2 id="final-title">{t.final.title}</h2>
            <p className="lead">{t.final.lead}</p>
            <CtaLink className="btn primary big on-deep">{t.openApp}</CtaLink>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="wrap">
          <p>{t.footer}</p>
        </div>
      </footer>
    </>
  );
}
