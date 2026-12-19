import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Scene6MonoProps {
  onInteract: (id: string) => void;
}

export const Scene6Mono: React.FC<Scene6MonoProps> = ({ onInteract }) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [adBlockerOn, setAdBlockerOn] = useState(false);
  const [pipeSealed, setPipeSealed] = useState(true);
  const [qotnDay, setQotnDay] = useState(0);
  const [xrayGeneric, setXrayGeneric] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [adBlockerOn, pipeSealed, qotnDay, xrayGeneric]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.m6-band-item',
        { y: 28, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.m6-grid-wrap',
            start: 'top 84%',
            end: 'top 30%',
            scrub: 0.55,
            refreshPriority: 6,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="chapter-6" ref={rootRef} className="m6-root" aria-labelledby="m6-heading">
      <div className="m6-wrap">
        <div className="m6-head">
          <span className="v4-micro m6-idx">06. THE WORK NOBODY SEES</span>
          <div>
            <h2 id="m6-heading" className="m6-headline">
              What is the work nobody sees?
            </h2>
            <p className="m6-quip">
              Nobody claps for a deduplicated Conversion API event on LinkedIn. Right up until
              tracking silently dies in October and everybody starts blaming Meta.
            </p>
          </div>
        </div>

        {/* Open Architectural Composition on Bare 4-Column Hairline Grid (No heavy box chrome) */}
        <div className="m6-grid-wrap">
          {/* 01 VYRE: Bare Signal Trace Schematic */}
          <article className="m6-band-item">
            <div className="m6-row-top">
              <div>
                <span className="v4-micro m6-tag">01 · VYRE (D2C FASHION STOREFRONT + TRACKING)</span>
                <p className="m6-brief">
                  Led Shopify storefront build and wired GA4, Meta Pixel, Conversion API and reporting.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAdBlockerOn((v) => !v);
                  onInteract('v4_vyre_adblocker_sim');
                }}
                aria-pressed={adBlockerOn}
                className={`m6-pill-btn v4-micro ${adBlockerOn ? 'is-active' : ''}`}
              >
                {adBlockerOn ? 'Ad blocker active: server CAPI caught it' : 'Test ad blocker drop'}
              </button>
            </div>

            <div className="m6-trace-rail">
              <div className="m6-trace-node">
                <span className="v4-micro">01 SHOPIFY</span>
                <strong>Checkout</strong>
              </div>
              <div className={`m6-wire ${adBlockerOn ? 'is-dead' : 'is-flowing'}`} aria-hidden="true" />
              <div className={`m6-trace-node ${adBlockerOn ? 'is-dropped' : ''}`}>
                <span className="v4-micro">02 BROWSER</span>
                <strong>GA4 + Pixel</strong>
                <small className="v4-micro">{adBlockerOn ? 'BLOCKED' : 'LIVE'}</small>
              </div>
              <div className="m6-wire is-flowing-red" aria-hidden="true" />
              <div className={`m6-trace-node ${adBlockerOn ? 'is-saved' : ''}`}>
                <span className="v4-micro">03 SERVER</span>
                <strong>Conversion API</strong>
                <small className="v4-micro">{adBlockerOn ? 'CAUGHT' : 'DEDUPED'}</small>
              </div>
              <div className="m6-wire is-flowing" aria-hidden="true" />
              <div className="m6-trace-node">
                <span className="v4-micro">04 DASHBOARD</span>
                <strong>Clean Data</strong>
              </div>
            </div>
          </article>

          {/* 02 & 03: StarrVault Flow vs QOTN Horizon Ruler */}
          <div className="m6-split-two">
            <article className="m6-band-item">
              <div className="m6-row-top">
                <div>
                  <span className="v4-micro m6-tag">02 · STARRVAULT (SAAS GROWTH)</span>
                  <p className="m6-brief">Positioning, customer journeys, funnels and retention.</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPipeSealed((v) => !v);
                    onInteract('v4_starrvault_pipe');
                  }}
                  aria-pressed={!pipeSealed}
                  className={`m6-pill-btn v4-micro ${!pipeSealed ? 'is-active' : ''}`}
                >
                  {pipeSealed ? 'Show before system' : 'Show sealed funnel'}
                </button>
              </div>

              <div className="m6-pipe-line">
                {['Positioning', 'First Visit', 'Activation', 'Retention'].map((step, i) => (
                  <div key={step} className={`m6-pipe-step ${!pipeSealed && i >= 1 ? 'is-leaking' : ''}`}>
                    <span className="v4-micro">0{i + 1}</span>
                    <strong>{step}</strong>
                    {!pipeSealed && i >= 1 && (
                      <span className="v4-micro m6-leak-drop">↓ leak</span>
                    )}
                  </div>
                ))}
              </div>
            </article>

            <article className="m6-band-item">
              <span className="v4-micro m6-tag">03 · QOTN (D2C APPAREL · 90 DAYS)</span>
              <p className="m6-brief">Moved brand output from random posting into structured proof formats.</p>

              <div className="m6-ruler">
                <div className="m6-ruler-track">
                  <div className="m6-ruler-needle" style={{ left: `${qotnDay * 33.3}%` }} />
                </div>
                <div className="m6-ruler-stops">
                  {[
                    { label: 'DAYS 01 TO 30', note: 'Typography, positioning & baseline grammar.' },
                    { label: 'DAYS 31 TO 60', note: 'Proof-driven reels replacing random trends.' },
                    { label: 'DAYS 61 TO 90', note: 'Prune weak hooks weekly; scale winners.' },
                  ].map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => {
                        setQotnDay(idx);
                        onInteract(`v4_qotn_${idx + 1}`);
                      }}
                      className={`m6-stop-btn ${qotnDay === idx ? 'is-active' : ''}`}
                    >
                      <span className="v4-micro">{s.label}</span>
                      {qotnDay === idx && <p>{s.note}</p>}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          </div>

          {/* 04: 37 D2C Brands Outbound Foldout */}
          <article className="m6-band-item m6-xray">
            <div className="m6-xray-left">
              <div className="m6-big-stat">37</div>
              <div>
                <span className="v4-micro m6-tag">04 · ZENSICK OUTBOUND (37 D2C BRANDS)</span>
                <p className="m6-brief">
                  Inspected each brand’s Meta ads before writing one line. Personalised openers only,
                  zero inflated reply stats claimed.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setXrayGeneric((v) => !v);
                  onInteract('v4_outbound_xray');
                }}
                aria-pressed={xrayGeneric}
                className={`m6-pill-btn v4-micro ${xrayGeneric ? 'is-active' : ''}`}
              >
                {xrayGeneric ? 'Show my actual opener' : 'Compare generic spam'}
              </button>
            </div>

            <div className={`m6-xray-letter ${xrayGeneric ? 'is-spam' : ''}`}>
              <div className="m6-xray-top v4-micro">
                <span>
                  {xrayGeneric ? 'ARCHIVED IMMEDIATELY' : 'TO: [REDACTED FOUNDER · #19 OF 37]'}
                </span>
                <span>{xrayGeneric ? 'TEMPLATE NOISE' : 'HAND-WRITTEN NOTE'}</span>
              </div>
              {xrayGeneric ? (
                <p className="m6-spam-copy">
                  “Hey! Hope you’re well!! Can we hop on a 15-min call to scale your brand with
                  AI? Best time?”
                </p>
              ) : (
                <p>
                  “Hi <mark className="m6-redact">Founder</mark>, inspected your active Meta ads
                  and <mark className="m6-redact">Category</mark> mobile flow this morning. Your
                  video hooks on one skin objection, then drops traffic onto a banner answering a
                  totally different question.”
                </p>
              )}
            </div>
          </article>
        </div>

        <div className="m6-sceptic-foot v4-micro">
          <span>
            <span className="m6-red-sq" aria-hidden="true" />
            (Sceptic) Alright. What happens when nobody hires you and nobody gives you a brief?
          </span>
          <a href="#chapter-7" className="m6-link">
            Enter Chapter 7: the Big Four rabbit hole ↓
          </a>
        </div>
      </div>

      <style>{`
        .m6-root {
          background: var(--m-dark);
          color: var(--m-on-dark);
          border-top: 1px solid var(--m-line-dark);
        }
        .m6-wrap { padding: clamp(64px, 8vw, 108px) clamp(20px, 3vw, 44px); }
        .m6-head {
          display: grid;
          grid-template-columns: 1fr 3fr;
          gap: 16px;
          margin-bottom: clamp(36px, 5vw, 58px);
          align-items: start;
        }
        .m6-idx { color: var(--m-muted); padding-top: 6px; }
        .m6-headline {
          margin: 0;
          padding-left: clamp(8px, 1.5vw, 22px);
          font-size: clamp(2.1rem, 4.1vw, 4rem);
          font-weight: 700;
          line-height: 0.96;
          letter-spacing: -0.045em;
        }
        .m6-quip {
          margin: 10px 0 0;
          padding-left: clamp(8px, 1.5vw, 22px);
          max-width: 58ch;
          color: var(--m-muted-dark);
          font-size: 0.95rem;
        }

        /* Bare Hairline Architecture instead of Card Crates */
        .m6-grid-wrap { display: grid; }
        .m6-band-item {
          border-top: 1px solid var(--m-line-dark);
          padding-block: clamp(28px, 3.6vw, 42px);
          display: grid;
          gap: 20px;
        }
        .m6-row-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .m6-tag { display: block; color: var(--m-accent); font-size: 10.5px; margin-bottom: 4px; }
        .m6-brief { margin: 0; color: var(--m-muted-dark); font-size: 0.92rem; max-width: 54ch; }
        .m6-pill-btn {
          appearance: none;
          background: transparent;
          color: var(--m-on-dark);
          border: 1px solid var(--m-line-dark);
          padding: 7px 11px;
          font-size: 10.5px;
          cursor: pointer;
          transition: all 140ms ease;
        }
        .m6-pill-btn:hover,
        .m6-pill-btn.is-active { border-color: var(--m-accent); background: var(--m-accent); color: #FFFFFF; }

        /* Trace Schematic */
        .m6-trace-rail { display: grid; grid-template-columns: 1fr 48px 1fr 48px 1fr 48px 1fr; align-items: center; gap: 4px; }
        .m6-trace-node {
          border-left: 2px solid var(--m-line-dark);
          padding: 8px 14px;
          display: grid;
          gap: 2px;
        }
        .m6-trace-node span { color: var(--m-muted); font-size: 10px; }
        .m6-trace-node strong { font-size: 0.94rem; }
        .m6-trace-node small { color: var(--m-muted); font-size: 9.5px; }
        .m6-trace-node.is-dropped { opacity: 0.4; border-left-color: var(--m-accent); }
        .m6-trace-node.is-dropped small,
        .m6-trace-node.is-saved small { color: var(--m-accent); }
        .m6-trace-node.is-saved { border-left-color: var(--m-accent); }

        .m6-wire {
          height: 2px;
          background-image: repeating-linear-gradient(90deg, rgba(255,255,255,0.75) 0 6px, transparent 6px 12px);
          background-size: 24px 2px;
          animation: packetRun 0.9s linear infinite;
        }
        .m6-wire.is-flowing-red { background-image: repeating-linear-gradient(90deg, #E12D1E 0 6px, transparent 6px 12px); }
        .m6-wire.is-dead { animation: none; background-image: none; background: var(--m-accent); opacity: 0.35; }
        @keyframes packetRun {
          from { background-position-x: 0; }
          to { background-position-x: 24px; }
        }

        /* Split 2 */
        .m6-split-two { display: grid; grid-template-columns: 1fr 1fr; gap: 36px; }
        .m6-pipe-line { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
        .m6-pipe-step { border-top: 2px solid var(--m-line-dark); padding-top: 10px; display: grid; gap: 3px; }
        .m6-pipe-step span:first-child { color: var(--m-muted); font-size: 10px; }
        .m6-pipe-step strong { font-size: 0.88rem; }
        .m6-pipe-step.is-leaking { border-top-color: var(--m-accent); }
        .m6-leak-drop { color: var(--m-accent); font-size: 10px; }

        .m6-ruler { display: grid; gap: 14px; }
        .m6-ruler-track { position: relative; height: 2px; background: var(--m-line-dark); }
        .m6-ruler-needle {
          position: absolute;
          top: -4px;
          width: 33.3%;
          height: 10px;
          background: var(--m-accent);
          transition: left 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .m6-ruler-stops { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .m6-stop-btn {
          appearance: none;
          text-align: left;
          background: transparent;
          border: none;
          border-left: 1px solid var(--m-line-dark);
          color: var(--m-on-dark);
          padding: 4px 10px;
          cursor: pointer;
          display: grid;
          gap: 4px;
        }
        .m6-stop-btn.is-active { border-left-color: var(--m-accent); }
        .m6-stop-btn span { font-size: 10px; color: var(--m-muted); }
        .m6-stop-btn.is-active span { color: var(--m-accent); }
        .m6-stop-btn p { margin: 0; font-size: 0.82rem; color: var(--m-muted-dark); }

        .m6-xray { display: grid; grid-template-columns: 1fr 1.15fr; gap: 28px; align-items: center; border-bottom: 1px solid var(--m-line-dark); }
        .m6-xray-left { display: grid; gap: 12px; justify-items: start; }
        .m6-big-stat { font-size: clamp(2.8rem, 4.5vw, 4rem); font-weight: 700; letter-spacing: -0.05em; line-height: 0.88; }
        .m6-xray-letter {
          border-left: 3px solid var(--m-on-dark);
          padding: 10px 20px;
          display: grid;
          gap: 10px;
        }
        .m6-xray-letter.is-spam { border-left-color: var(--m-accent); }
        .m6-xray-top { display: flex; justify-content: space-between; font-size: 10px; color: var(--m-muted); }
        .m6-xray-letter p { margin: 0; font-size: 0.94rem; }
        .m6-spam-copy { text-decoration: line-through; text-decoration-color: var(--m-accent); color: var(--m-muted) !important; }
        .m6-redact { background: var(--m-on-dark); color: var(--m-dark); padding: 0 5px; font-family: 'IBM Plex Mono', monospace; font-size: 0.82em; }

        .m6-sceptic-foot {
          margin-top: 38px;
          padding-left: 25%;
          padding-right: 190px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 14px;
        }
        .m6-sceptic-foot > span { display: inline-flex; align-items: center; gap: 10px; }
        .m6-red-sq { width: 7px; height: 7px; background: var(--m-accent); }
        .m6-link { color: var(--m-on-dark); text-decoration: underline; text-underline-offset: 4px; }
        .m6-link:hover { color: var(--m-accent); }

        @media (prefers-reduced-motion: reduce) { .m6-wire { animation: none; } }
        @media (max-width: 960px) {
          .m6-head, .m6-split-two, .m6-xray { grid-template-columns: 1fr; }
          .m6-trace-rail, .m6-pipe-line, .m6-ruler-stops { grid-template-columns: 1fr; }
          .m6-wire { display: none; }
          .m6-headline, .m6-quip, .m6-sceptic-foot { padding-left: 0; padding-right: 0; }
        }
      `}</style>
    </section>
  );
};
