import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Scene2OriginZensick: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [papaOpen, setPapaOpen] = useState(false);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Pinned Sequence: Economics Curve -> Breaks Out -> ZENSICK Creative Collage
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.s2-pinned',
          start: 'top top',
          end: '+=1500',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        '.s2-curve-calm',
        { strokeDashoffset: 1100 },
        { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.s2-curve-wild',
          { strokeDashoffset: 1300 },
          { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' },
          0.18
        )
        .fromTo(
          '.s2-escalate-word',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32 },
          0.22
        )
        .fromTo(
          '.s2-zensick-mark',
          { scale: 0.85, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' },
          0.28
        )
        .fromTo(
          '.s2-cutout-arch',
          { y: 120, rotation: -6, opacity: 0 },
          { y: 0, rotation: -2, opacity: 1, duration: 0.45 },
          0.32
        )
        .fromTo(
          '.s2-cutout-circle',
          { scale: 0.65, y: 100, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.45 },
          0.42
        )
        .fromTo(
          '.s2-cutout-notebook',
          { x: 90, rotation: 9, opacity: 0 },
          { x: 0, rotation: 3.5, opacity: 1, duration: 0.42 },
          0.52
        )
        .fromTo(
          '.s2-headache-copy',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.35 },
          0.42
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene-2" ref={rootRef} className="s2-root" aria-labelledby="s2-heading">
      {/* PART A: Pinned Economics -> Marketing Escalation */}
      <div className="s2-pinned">
        {/* Expressive Economics-to-Chaos SVG Backdrop */}
        <svg
          className="s2-econ-svg"
          viewBox="0 0 1440 860"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {/* Quiet axis */}
          <line x1="90" y1="740" x2="1350" y2="740" stroke="rgba(25,25,25,0.14)" strokeWidth="1.5" />
          <line x1="90" y1="120" x2="90" y2="740" stroke="rgba(25,25,25,0.14)" strokeWidth="1.5" />

          {/* Calm econometric trend line */}
          <path
            className="s2-curve-calm"
            d="M 90 660 C 320 620, 480 510, 720 420"
            fill="none"
            stroke="#191919"
            strokeWidth="2.5"
            strokeDasharray="1100"
            strokeDashoffset="1100"
          />

          {/* The curve breaks free in Vermilion */}
          <path
            className="s2-curve-wild"
            d="M 720 420 C 860 360, 880 180, 1020 260 C 1140 330, 1090 560, 1260 340 C 1340 240, 1380 120, 1430 80"
            fill="none"
            stroke="#FF542E"
            strokeWidth="4.5"
            strokeDasharray="1300"
            strokeDashoffset="1300"
          />
        </svg>

        <div className="v3-container s2-stage">
          <div className="s2-header">
            <h2 id="s2-heading" className="s2-question v3-display">
              What happens when an economics student gets a little too interested in marketing?
            </h2>
            <p className="s2-escalate-word">Things escalate.</p>
          </div>

          <div className="s2-zensick-mark" aria-hidden="true">
            ZENSICK
          </div>

          {/* Creative Photo Cutouts (Arch + Circle Lens + Angled Notebook Fragment) */}
          <div className="s2-collage">
            <figure className="s2-cutout-arch">
              <img src="/assets/zensick-cafe.jpg" alt="Working on ZENSICK at a cafe" loading="lazy" />
            </figure>

            <figure className="s2-cutout-circle">
              <img src="/assets/zensick-os-desk.jpg" alt="ZENSICK Notion workspace" loading="lazy" />
            </figure>

            <figure className="s2-cutout-notebook">
              <img
                src="/assets/notebook-zensick-skit.jpg"
                alt="Handwritten Sarojini skit draft in orange notebook"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="s2-headache-copy">
            <h3>
              Meet my beautiful little headache. <span>ZENSICK.</span>
            </h3>
            <p>
              During CUET prep I stumbled on econometrics—using old data to predict what happens
              next. I wondered if that worked on marketing. So in May 2025, instead of applying for
              an internship like a normal Hansraj student, I started a marketing company.
            </p>
          </div>
        </div>
      </div>

      {/* PART B: Quiet Human Beat — Parents, Reality & Life Outside the Laptop */}
      <div className="s2-human-band">
        <div className="v3-container s2-human-grid">
          <div className="s2-parents">
            <h3 className="v3-display s2-subq">So, what exactly do you do?</h3>
            <p className="s2-parents-line">
              My parents have been trying to figure that out for a while too.
            </p>

            <div className="s2-papa-wrap">
              <blockquote>“Kya karta rehta hai pura din laptop pe?”</blockquote>
              <button
                type="button"
                onClick={() => setPapaOpen((v) => !v)}
                aria-expanded={papaOpen}
                className="v3-btn"
                style={{ padding: '7px 15px', fontSize: '0.82rem' }}
              >
                {papaOpen ? 'Hide translation' : 'Translate Papa'}
              </button>
              {papaOpen && (
                <p className="s2-papa-trans">
                  “What do you keep doing on that laptop all day?” — Mostly growth strategy,
                  acquisition, creative direction and tracking across B2B, D2C and SaaS clients
                  (incubated under MHCIIE at Hansraj).
                </p>
              )}
            </div>

            <p className="s2-clients-line">
              <strong>
                I thought getting clients would be the hardest part of running a business. Then I
                got clients.
              </strong>{' '}
              Turns out deadlines, hiring and turning a decent strategy into real output are where
              the comedy happens.
            </p>
          </div>

          {/* Natural Personality Integration (NOT a robotic separated box!) */}
          <aside className="s2-life-aside">
            <p className="s2-life-quote">
              When I close the laptop, I write songs, play guitar, release instrumental tracks on{' '}
              <a
                href="https://open.spotify.com/track/7hDczNGoFLu2ymBYUcHnmV"
                target="_blank"
                rel="noopener noreferrer"
              >
                Spotify
              </a>
              , and I’m partway through writing a fantasy novel called{' '}
              <em>Andrew Spears and The Blade Phantom</em>. None of that lowers customer acquisition
              cost. It’s just who you’d be hiring.
            </p>

            <div className="v3-sceptic-slip" style={{ marginTop: '28px' }}>
              <strong>The sceptic</strong>
              <span>“Charming. Has anyone actually paid you?”</span>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .s2-root {
          background: var(--v3-chalk);
        }
        .s2-pinned {
          position: relative;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
          display: flex;
          align-items: stretch;
        }
        .s2-econ-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .s2-stage {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: clamp(28px, 4vw, 48px);
          padding-bottom: clamp(28px, 4vw, 48px);
        }
        .s2-header {
          max-width: 820px;
        }
        .s2-question {
          margin: 0;
          font-size: clamp(2.1rem, 4.3vw, 4.1rem);
          font-weight: 700;
        }
        .s2-escalate-word {
          margin: 12px 0 0;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(1.5rem, 2.5vw, 2.2rem);
          color: var(--v3-vermilion);
        }
        .s2-zensick-mark {
          position: absolute;
          right: 4%;
          top: 32%;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(4.5rem, 13vw, 13.5rem);
          letter-spacing: -0.05em;
          color: rgba(25, 25, 25, 0.06);
          pointer-events: none;
          user-select: none;
        }
        .s2-collage {
          position: relative;
          height: 290px;
          margin-block: auto;
        }
        .s2-collage figure {
          margin: 0;
          position: absolute;
          overflow: hidden;
          box-shadow: 0 20px 44px rgba(25, 25, 25, 0.16);
        }
        .s2-collage img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .s2-cutout-arch {
          width: clamp(190px, 21vw, 275px);
          height: clamp(230px, 25vw, 310px);
          border-radius: 999px 999px 18px 18px;
          right: 24%;
          top: -10px;
        }
        .s2-cutout-circle {
          width: clamp(150px, 16vw, 215px);
          height: clamp(150px, 16vw, 215px);
          border-radius: 50%;
          right: 7%;
          top: 56px;
          border: 4px solid var(--v3-chalk);
        }
        .s2-cutout-notebook {
          width: clamp(130px, 13vw, 175px);
          height: clamp(160px, 17vw, 210px);
          right: 2%;
          bottom: -24px;
          border: 3px solid var(--v3-vermilion);
        }
        .s2-cutout-notebook img {
          object-position: top;
        }
        .s2-headache-copy {
          max-width: 560px;
          background: rgba(248, 246, 241, 0.9);
          backdrop-filter: blur(8px);
          padding: 18px 22px;
          border-left: 4px solid var(--v3-vermilion);
        }
        .s2-headache-copy h3 {
          margin: 0 0 8px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(1.35rem, 2.1vw, 1.85rem);
          line-height: 1.1;
        }
        .s2-headache-copy h3 span {
          color: var(--v3-vermilion);
        }
        .s2-headache-copy p {
          margin: 0;
          color: var(--v3-ink-soft);
          font-size: 0.98rem;
        }

        /* Part B: Warm Stone Human Transition */
        .s2-human-band {
          background: var(--v3-stone);
          padding-block: clamp(64px, 8vw, 108px);
        }
        .s2-human-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(28px, 5vw, 72px);
          align-items: start;
        }
        .s2-subq {
          margin: 0 0 10px;
          font-size: clamp(2rem, 3.8vw, 3.5rem);
          font-weight: 700;
        }
        .s2-parents-line {
          margin: 0 0 24px;
          font-size: 1.12rem;
          color: var(--v3-ink-soft);
        }
        .s2-papa-wrap {
          padding: 20px 0;
          border-top: 1px solid rgba(25, 25, 25, 0.2);
          border-bottom: 1px solid rgba(25, 25, 25, 0.2);
          margin-bottom: 24px;
        }
        .s2-papa-wrap blockquote {
          margin: 0 0 14px;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(1.5rem, 2.3vw, 2.05rem);
          line-height: 1.15;
        }
        .s2-papa-trans {
          margin: 14px 0 0;
          font-size: 0.96rem;
          color: var(--v3-ink-soft);
        }
        .s2-clients-line {
          margin: 0;
          max-width: 54ch;
        }
        .s2-life-aside {
          padding-top: 8px;
        }
        .s2-life-quote {
          margin: 0;
          font-size: 1.05rem;
          color: var(--v3-ink);
          line-height: 1.65;
        }
        .s2-life-quote a {
          color: var(--v3-vermilion);
          font-weight: 600;
        }

        @media (prefers-reduced-motion: reduce) {
          .s2-pinned { height: auto; }
          .s2-curve-calm, .s2-curve-wild { stroke-dashoffset: 0 !important; }
        }
        @media (max-width: 900px) {
          .s2-collage { height: 220px; }
          .s2-cutout-circle, .s2-cutout-notebook { display: none; }
          .s2-cutout-arch { right: auto; left: 0; }
          .s2-human-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
