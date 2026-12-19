import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_CHARS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

export const Scene1Mono: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [wink, setWink] = useState(false);
  const [colophonNote, setColophonNote] = useState(false);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.from('.m1-char', {
        y: 10,
        opacity: 0.72,
        stagger: 0.014,
        duration: 0.28,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.m1-pinned',
          start: 'top top',
          end: '+=1200',
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 20,
        },
      });

      tl.to('.m1-pre', { opacity: 0.12, y: -16, duration: 0.25 }, 0)
        .to('.m1-diag line', { attr: { y1: 450, y2: 450 }, opacity: 0.22, duration: 0.3 }, 0)
        .to('.m1-char-up', { yPercent: -120, opacity: 0, stagger: 0.02, duration: 0.34, ease: 'power3.in' }, 0.03)
        .to('.m1-char-down', { yPercent: 120, opacity: 0, stagger: 0.02, duration: 0.34, ease: 'power3.in' }, 0.03)
        .to('.m1-qmark-btn', { xPercent: -240, yPercent: -28, scale: 0.72, rotation: -14, duration: 0.42, ease: 'power2.inOut' }, 0.05)
        .fromTo('.m1-dark-shutter', { clipPath: 'inset(100% 0% 0% 0%)', autoAlpha: 0 }, { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 0.4, ease: 'power3.inOut' }, 0.14)
        .fromTo('.m1-reveal-title', { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, 0.32)
        .fromTo('.m1-wander-q', { scale: 1.5, rotation: -18, opacity: 0 }, { scale: 1, rotation: 8, opacity: 1, duration: 0.28, ease: 'back.out(1.7)' }, 0.38)
        .fromTo('.m1-reveal-meta', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24 }, 0.44)
        .to('.m1-reveal-title', { y: -32, opacity: 0.2, duration: 0.28, ease: 'power2.inOut' }, 0.68)
        .to('.m1-reveal-meta', { opacity: 0, y: -12, duration: 0.2 }, 0.68)
        .fromTo('.m1-axis-line', { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: 'power3.inOut' }, 0.7)
        .to('.m1-wander-q', { x: 44, y: 26, rotation: 0, opacity: 0.25, duration: 0.26 }, 0.72);
    });

    return () => mm.revert();
  }, []);

  return (
    <header id="cold-open" ref={rootRef} className="m1-root" aria-label="Opening">
      <div className="m1-pinned">
        {/* Subtle 1px diagonal architectural hairline */}
        <svg className="m1-diag" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
          <line x1="160" y1="0" x2="1280" y2="900" stroke="var(--m-line-light)" strokeWidth="1" />
        </svg>

        {/* Top Architectural Bar */}
        <nav className="m1-nav" aria-label="Scene navigation">
          <div className="m1-nav-col">
            <button
              type="button"
              className="m1-plus-btn"
              onClick={() => setColophonNote((c) => !c)}
              aria-expanded={colophonNote}
              title="Colophon note"
            >
              +
            </button>
            <span className="m1-brand">
              {colophonNote ? 'Built without purple SaaS gradients.' : 'Vyom, Explained.'}
            </span>
          </div>
          <a href="#chapter-1" className="m1-nav-link">
            Origin
            <span className="m1-tick" aria-hidden="true" />
          </a>
          <a href="#chapter-2" className="m1-nav-link">
            ZENSICK
            <span className="m1-tick" aria-hidden="true" />
          </a>
          <a href="#chapter-3" className="m1-nav-link">
            Work
            <span className="m1-tick" aria-hidden="true" />
          </a>
          <div className="m1-nav-spacer" />
        </nav>

        {/* Main Opening Composition */}
        <div className="m1-stage">
          <div className="m1-col-left">
            <p className="m1-micro-caption">
              {wink ? (
                <>
                  Please do not tell LinkedIn
                  <br />I called this a portfolio.
                </>
              ) : (
                <>
                  Quick experiment
                  <br />
                  before you read anything.
                </>
              )}
            </p>
          </div>

          <div className="m1-col-main">
            <p className="m1-pre">Can I make you forget you’re reading a</p>
            <h1 className="m1-word" aria-label="Can I make you forget you're reading a portfolio?">
              {PORTFOLIO_CHARS.map((ch, i) => (
                <span
                  key={i}
                  className={`m1-char ${i % 2 === 0 ? 'm1-char-up' : 'm1-char-down'}`}
                >
                  {ch}
                </span>
              ))}
              <button
                type="button"
                onClick={() => setWink((w) => !w)}
                aria-label="Toggle note on opening question"
                className="m1-char m1-char-accent m1-qmark-btn"
                title="Try clicking me"
              >
                ?
              </button>
            </h1>
          </div>
        </div>

        {/* Bottom Metadata */}
        <div className="m1-foot">
          <div className="m1-proof">
            Founder of ZENSICK · Previously Head of Marketing at Veyora · Economics at Hansraj
            College
          </div>
          <a href="#chapter-1" className="m1-scroll v4-micro">
            Start here ↓
          </a>
        </div>

        {/* Dark Shutter Reveal */}
        <div className="m1-dark-shutter">
          <div className="m1-shutter-grid">
            <div className="m1-shutter-top v4-micro">
              <span>00. EXPERIMENT LIVE</span>
              <span>2025 TO 2026</span>
            </div>

            <div className="m1-shutter-center">
              <div className="m1-reveal-row">
                <h2 className="m1-reveal-title">
                  Let’s find out<span className="m1-red-dot">.</span>
                </h2>
                <span className="m1-wander-q" aria-hidden="true">
                  ?
                </span>
              </div>
              <div className="m1-axis-line" aria-hidden="true">
                <span className="v4-micro m1-axis-label">ECONOMETRICS, ESCALATING</span>
              </div>
              <p className="m1-reveal-meta">
                I take my work seriously. I do not take myself too seriously. Everything below is
                what happened when an economics degree got politely out of hand.
              </p>
            </div>

            <div className="m1-shutter-foot v4-micro">
              <span className="m1-sceptic-inline">
                <span className="m1-red-square" aria-hidden="true" />
                (Sceptic) Bold opening. Go on then.
              </span>
              <span>Down we go ↓</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .m1-pinned {
          position: relative;
          height: 100vh;
          min-height: 640px;
          background: var(--m-light);
          color: var(--m-ink);
          padding: 0 clamp(20px, 3vw, 44px) 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        .m1-diag {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .m1-nav {
          position: relative;
          z-index: 3;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          align-items: end;
          padding-top: 22px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--m-line-light);
        }
        .m1-nav-col {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .m1-plus-btn {
          appearance: none;
          background: none;
          border: none;
          padding: 2px 6px;
          font-weight: 700;
          font-size: 16px;
          color: var(--m-ink);
          cursor: pointer;
          transition: color 140ms ease, transform 180ms ease;
        }
        .m1-plus-btn:hover {
          color: var(--m-accent);
          transform: rotate(90deg);
        }
        .m1-nav-link {
          position: relative;
          font-size: 12px;
          font-weight: 500;
          color: var(--m-ink);
          text-decoration: none;
          padding-left: 12px;
          transition: color 140ms ease;
        }
        .m1-nav-link:hover { color: var(--m-accent); }
        .m1-tick {
          position: absolute;
          left: 12px;
          bottom: -11px;
          width: 1px;
          height: 7px;
          background: var(--m-ink);
          transition: height 160ms ease, background-color 160ms ease;
        }
        .m1-nav-link:hover .m1-tick {
          height: 11px;
          background: var(--m-accent);
        }
        .m1-stage {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 3fr;
          align-items: end;
          margin-block: auto;
        }
        .m1-col-left { padding-bottom: 14px; }
        .m1-micro-caption {
          margin: 0;
          font-size: 12px;
          line-height: 1.45;
          color: var(--m-muted);
        }
        .m1-col-main { padding-left: clamp(0px, 2vw, 24px); }
        .m1-pre {
          margin: 0 0 10px;
          font-size: clamp(1.35rem, 2.5vw, 2.5rem);
          font-weight: 500;
          letter-spacing: -0.03em;
          line-height: 1.1;
          color: var(--m-ink);
        }
        .m1-word {
          margin: 0;
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-size: clamp(2.3rem, 8.2vw, 8.4rem);
          font-weight: 700;
          line-height: 0.88;
          letter-spacing: -0.055em;
          color: var(--m-ink);
        }
        .m1-char { display: inline-block; will-change: transform, opacity; }
        .m1-char-accent { color: var(--m-accent); }
        .m1-qmark-btn {
          appearance: none;
          background: none;
          border: none;
          padding: 0;
          font: inherit;
          line-height: inherit;
          cursor: pointer;
          transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .m1-qmark-btn:hover { transform: rotate(14deg) scale(1.06); }
        .m1-foot {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 3fr 1fr;
          align-items: center;
          padding-top: 14px;
          border-top: 1px solid var(--m-line-light);
          padding-left: 160px;
          padding-right: 170px;
        }
        .m1-proof { font-size: 12px; color: var(--m-muted); }
        .m1-scroll {
          justify-self: end;
          color: var(--m-ink);
          text-decoration: none;
        }
        .m1-scroll:hover { color: var(--m-accent); }

        .m1-axis-line {
          position: relative;
          height: 1px;
          width: 100%;
          background: var(--m-accent);
          transform-origin: left center;
          margin: 10px 0 18px;
          opacity: 0;
        }
        .m1-axis-label {
          position: absolute;
          right: 0;
          top: -20px;
          color: var(--m-accent);
          font-size: 10.5px;
          letter-spacing: 0.04em;
        }

        .m1-dark-shutter {
          position: absolute;
          inset: 0;
          z-index: 10;
          background: var(--m-dark);
          color: var(--m-on-dark);
          padding: 28px clamp(20px, 3vw, 44px) 24px;
          opacity: 0;
          visibility: hidden;
          will-change: clip-path, opacity;
        }
        .m1-shutter-grid {
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .m1-shutter-top {
          display: flex;
          justify-content: space-between;
          padding-right: 260px;
          color: var(--m-muted);
          padding-bottom: 14px;
          border-bottom: 1px solid var(--m-line-dark);
        }
        .m1-shutter-center { margin-block: auto; padding-left: 25%; }
        .m1-reveal-row { display: flex; align-items: baseline; gap: 22px; }
        .m1-reveal-title {
          margin: 0 0 20px;
          font-size: clamp(3.4rem, 9.2vw, 9.2rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.05em;
        }
        .m1-wander-q {
          font-size: clamp(2.8rem, 6.2vw, 6.2rem);
          font-weight: 700;
          line-height: 0.85;
          color: var(--m-accent);
          opacity: 0;
        }
        .m1-red-dot { color: var(--m-accent); }
        .m1-reveal-meta {
          margin: 0;
          max-width: 44ch;
          font-size: clamp(1rem, 1.35vw, 1.25rem);
          color: var(--m-muted-dark);
          line-height: 1.5;
        }
        .m1-shutter-foot {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 14px;
          border-top: 1px solid var(--m-line-dark);
          padding-left: 160px;
          padding-right: 170px;
          color: var(--m-muted);
        }
        .m1-sceptic-inline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--m-on-dark);
        }
        .m1-red-square {
          width: 7px;
          height: 7px;
          background: var(--m-accent);
          display: inline-block;
        }

        @media (prefers-reduced-motion: reduce) {
          .m1-pinned { height: auto; }
          .m1-dark-shutter {
            position: relative;
            opacity: 1 !important;
            visibility: visible !important;
            clip-path: none !important;
            margin-top: 40px;
            padding-block: 64px;
          }
          .m1-wander-q { opacity: 1 !important; }
        }
        @media (max-width: 900px) {
          .m1-nav { grid-template-columns: 1fr auto auto; }
          .m1-nav-link:nth-child(4) { display: none; }
          .m1-stage { grid-template-columns: 1fr; gap: 18px; }
          .m1-col-main, .m1-shutter-center { padding-left: 0; }
          .m1-foot, .m1-shutter-foot {
            grid-template-columns: 1fr;
            gap: 10px;
            padding-left: 0;
            padding-right: 0;
            padding-bottom: 44px;
          }
          .m1-shutter-top { padding-right: 0; }
        }
      `}</style>
    </header>
  );
};
