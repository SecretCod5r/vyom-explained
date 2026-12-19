import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

type Mode = 'auto' | 'reels' | 'filtered';

const FEED_ITEMS = [
  { id: 't1', text: '“2 kurtis ka rate?”', type: 'retail' as const },
  { id: 't2', text: 'FirstCry India', type: 'bulk' as const },
  { id: 't3', text: '“Cash on delivery available?”', type: 'retail' as const },
  { id: 't4', text: '“Send catalogue pls”', type: 'retail' as const },
  { id: 't5', text: 'Apparel Manufacturer', type: 'bulk' as const },
  { id: 't6', text: '“4 metres georgette?”', type: 'retail' as const },
  { id: 't7', text: 'Bulk Export Unit', type: 'bulk' as const },
  { id: 't8', text: '“Boutique trial piece?”', type: 'retail' as const },
];

export const Scene3Mono: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);
  const sieveRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<Mode>('auto');
  const [activeRow, setActiveRow] = useState<number | null>(null);
  const [kurtisEgg, setKurtisEgg] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [activeRow]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: '.m3-root',
            start: 'top 95%',
            end: 'top 42%',
            scrub: 0.45,
            refreshPriority: 15,
            onLeave: () => gsap.set('.m3-warp-seam', { autoAlpha: 0 }),
            onEnterBack: () => gsap.set('.m3-warp-seam', { autoAlpha: 1 }),
          },
        })
        .fromTo('.m3-warp-a', { yPercent: 0 }, { yPercent: -105, stagger: 0.06, ease: 'power2.inOut', duration: 0.7 }, 0)
        .fromTo('.m3-warp-b', { yPercent: 0 }, { yPercent: -105, stagger: 0.08, ease: 'power3.inOut', duration: 0.85 }, 0.1)
        .fromTo('.m3-shuttle-bar', { scaleX: 0 }, { scaleX: 1, ease: 'power2.inOut', duration: 0.65 }, 0.05);

      const proxy = { p: 0 };
      gsap.to(proxy, {
        p: 1,
        ease: 'none',
        onUpdate: () => {
          if (sieveRef.current) {
            sieveRef.current.style.setProperty('--p', proxy.p.toFixed(4));
          }
        },
        scrollTrigger: {
          trigger: '.m3-pinned',
          start: 'top top',
          end: '+=1100',
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 14,
        },
      });
    });

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      if (sieveRef.current) sieveRef.current.style.setProperty('--p', '1');
      gsap.set('.m3-warp-seam', { autoAlpha: 0 });
    });

    return () => mm.revert();
  }, []);

  const stateClass =
    mode === 'reels' ? 'is-mode-reels' : mode === 'filtered' ? 'is-mode-filtered' : '';

  return (
    <section
      id="chapter-3"
      ref={rootRef}
      className={`m3-root ${stateClass}`}
      aria-labelledby="m3-heading"
    >
      <div className="m3-warp-seam" aria-hidden="true">
        <div className="m3-warp m3-warp-a" />
        <div className="m3-warp m3-warp-b" />
        <div className="m3-warp m3-warp-a" />
        <div className="m3-warp m3-warp-b" />
        <div className="m3-shuttle-bar" />
      </div>

      <div className="m3-pinned">
        <div className="m3-head">
          <div className="m3-meta-col">
            <span className="v4-micro m3-idx">03. TANISH CREATION · WHOLESALE TEXTILES</span>
            <div className="m3-mode-group" role="group" aria-label="Filter simulation">
              {(
                [
                  ['auto', 'Auto'],
                  ['reels', 'Pretty reels'],
                  ['filtered', 'Wholesale filter'],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setMode(k)}
                  aria-pressed={mode === k}
                  className={`m3-mode-btn v4-micro ${mode === k ? 'is-active' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 id="m3-heading" className="m3-headline">
              People don’t buy fabric because your Instagram looks pretty.
            </h2>
            <p className="m3-sub-quip">
              Nobody opens Instagram at 11 PM hoping to adopt a new wholesale textile mill.
            </p>
          </div>
        </div>

        <div ref={sieveRef} className="m3-sieve">
          <div className="m3-feed-top v4-micro">
            <span>
              3 MONTHS · ₹12,000/MO AD SPEND · 0 TO 1,300+ FOLLOWERS · ILLUSTRATIVE ENQUIRY EXAMPLES
            </span>
            <span className="m3-inbox-status">
              <span className="m3-status-reels">
                ILLUSTRATIVE INBOX: 14 PEOPLE WANT A KURTI STITCHED BY FRIDAY
              </span>
              <span className="m3-status-bulk">
                RESULT: QUIET ALL WEEK, THEN SERIOUS WHOLESALE BUYERS
              </span>
            </span>
          </div>

          <div className="m3-feed-grid">
            {FEED_ITEMS.map((item) => (
              <div key={item.id} className={`m3-chip v4-micro m3-chip--${item.type}`}>
                {item.type === 'bulk' && <span className="m3-sig-sq" aria-hidden="true" />}
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          <div className="m3-blade-wrap" aria-hidden="true">
            <div className="m3-blade-track" />
            <div className="m3-blade-fill" />
          </div>

          {/* Verified Static Result (No Fake Animated Count-up) */}
          <div className="m3-split">
            <div className="m3-retail-col">
              <div className="m3-retail-head">
                <span className="v4-micro">ILLUSTRATIVE RETAIL NOISE</span>
                <span className="m3-red-strike" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={() => setKurtisEgg((k) => !k)}
                className="m3-swatch-box v4-micro"
                title="Tiny status check"
              >
                {kurtisEgg ? 'STILL DID NOT BUY WHOLESALE' : '“PRICE FOR 2 KURTIS?”'}
              </button>
              <p>Looks like busy DMs on a slide. Wastes a factory manager’s afternoon.</p>
            </div>

            <div className="m3-bolt-col">
              <div className="m3-bolt-unroll">
                <div className="m3-bolt-hero">
                  <div className="m3-thirty-wrap">
                    <span className="m3-thirty-num">₹30L*</span>
                    <div className="m3-thirty-meta">
                      <strong className="v4-micro">CLIENT-REPORTED BULK ORDER · ₹30 LAKH</strong>
                      <span className="v4-micro m3-firstcry-line">
                        WHOLESALE BUYERS ACQUIRED INCLUDING FIRSTCRY INDIA
                      </span>
                    </div>
                  </div>
                  <span className="v4-micro m3-caveat-chip">
                    ONLINE INBOUND · CLIENT-REPORTED
                  </span>
                </div>
              </div>
              <div className="m3-bolt-rulers v4-micro" aria-hidden="true">
                <span>00M</span>
                <span>SAMPLING</span>
                <span>MANUFACTURING FIT</span>
                <span>₹30 LAKH ORDER</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Crisp Footer Rows */}
      <div className="m3-facts-band">
        {[
          {
            k: 'THE SHIFT',
            v: 'Same textile mill, opposite buyer: filtering small boutique chatter out so manufacturers like FirstCry India found us.',
            d: 'When creative attracts retail shoppers by accident, high lead volume slows actual closing down.',
          },
          {
            k: 'ATTRIBUTION',
            v: 'We took Tanish online from scratch, and the client reported a ₹30 lakh bulk sale through that new online channel. I still will not divide it by ₹12k and claim fake solo ad ROAS.',
            d: 'Our online build created the inbound buyer channel; the factory sales team handled sampling, negotiation and offline closing.',
          },
        ].map((row, idx) => (
          <div
            key={row.k}
            className={`m3-fact-row ${activeRow === idx ? 'is-open' : ''}`}
            onClick={() => setActiveRow((r) => (r === idx ? null : idx))}
          >
            <span className="v4-micro m3-fact-k">
              <span className="m3-row-sq" aria-hidden="true" />
              {row.k}
            </span>
            <div>
              <p className="m3-fact-main">{row.v}</p>
              {activeRow === idx && <p className="m3-fact-sub">{row.d}</p>}
            </div>
            <span className="v4-micro m3-fact-plus">{activeRow === idx ? '−' : '+'}</span>
          </div>
        ))}

        <div className="m3-next-sceptic">
          <span>
            <span className="m3-red-sq" aria-hidden="true" />
            (Sceptic) B2B textiles take weeks of calls. What happens when someone has four seconds on a phone?
          </span>
          <a href="#chapter-4" className="v4-micro m3-next-link">
            Enter Chapter 4 ↓
          </a>
        </div>
      </div>

      <style>{`
        .m3-root {
          position: relative;
          background: var(--m-light);
          color: var(--m-ink);
          border-top: 1px solid var(--m-line-light);
        }
        .m3-warp-seam {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 100vh;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding-inline: clamp(20px, 3vw, 44px);
          pointer-events: none;
          z-index: 24;
          overflow: hidden;
        }
        .m3-warp { background: var(--m-dark); height: 100%; border-left: 1px solid var(--m-line-dark); }
        .m3-shuttle-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--m-accent);
          transform-origin: left center;
        }
        .m3-pinned {
          position: relative;
          height: 100vh;
          padding: 24px clamp(20px, 3vw, 44px) 66px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        .m3-head { display: grid; grid-template-columns: 1fr 3fr; align-items: start; gap: 16px; }
        .m3-meta-col { display: grid; gap: 10px; padding-top: 6px; }
        .m3-idx { color: var(--m-muted); }
        .m3-mode-group { display: flex; flex-wrap: wrap; gap: 4px; }
        .m3-mode-btn {
          appearance: none;
          background: transparent;
          color: var(--m-muted);
          border: 1px solid var(--m-line-light);
          padding: 5px 9px;
          font-size: 10.5px;
          cursor: pointer;
          transition: all 140ms ease;
        }
        .m3-mode-btn:hover { border-color: var(--m-ink); color: var(--m-ink); }
        .m3-mode-btn.is-active { background: var(--m-ink); border-color: var(--m-ink); color: var(--m-surface); }
        .m3-headline {
          margin: 0;
          padding-left: clamp(8px, 1.5vw, 22px);
          font-size: clamp(1.85rem, 3.6vw, 3.5rem);
          font-weight: 700;
          line-height: 0.96;
          letter-spacing: -0.045em;
          max-width: 22ch;
        }
        .m3-sub-quip {
          margin: 8px 0 0;
          padding-left: clamp(8px, 1.5vw, 22px);
          font-size: 0.92rem;
          color: var(--m-muted);
        }

        .m3-sieve { --p: 0; display: grid; gap: 12px; }
        .m3-root.is-mode-reels .m3-sieve { --p: 0 !important; }
        .m3-root.is-mode-filtered .m3-sieve { --p: 1 !important; }

        .m3-feed-top { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; color: var(--m-muted); font-size: 10px; }
        .m3-inbox-status { position: relative; }
        .m3-status-reels { opacity: max(0, calc(1 - var(--p) * 2.6)); color: var(--m-accent); }
        .m3-status-bulk {
          position: absolute;
          right: 0;
          top: 0;
          opacity: max(0, calc((var(--p) - 0.48) * 2.2));
          color: var(--m-ink);
          white-space: nowrap;
        }

        .m3-feed-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .m3-chip {
          border: 1px solid var(--m-line-light);
          background: var(--m-surface);
          color: var(--m-ink);
          padding: 7px 10px;
          font-size: 10.5px;
          display: inline-flex;
          align-items: center;
          gap: 7px;
        }
        /* Tangible sorting: retail chips slide slightly left & fade; bulk chips drop firmly toward corridor */
        .m3-chip--retail {
          opacity: calc(1 - var(--p) * 0.8);
          transform: translate(calc(var(--p) * -10px), calc(var(--p) * 4px)) scale(calc(1 - var(--p) * 0.04));
          text-decoration: line-through;
          text-decoration-color: rgba(225, 45, 30, var(--p));
        }
        .m3-chip--bulk {
          border-color: rgba(225, 45, 30, calc(0.18 + var(--p) * 0.82));
          transform: translateY(calc(var(--p) * 14px));
        }
        .m3-sig-sq { width: 6px; height: 6px; background: var(--m-accent); opacity: calc(0.2 + var(--p) * 0.8); flex-shrink: 0; }

        .m3-blade-wrap { position: relative; padding-block: 4px; }
        .m3-blade-track { height: 1px; background: var(--m-line-light); }
        .m3-blade-fill {
          position: absolute;
          top: 4px;
          left: 0;
          width: 100%;
          height: 2px;
          background: var(--m-accent);
          transform-origin: left center;
          transform: scaleX(var(--p));
        }

        .m3-split { display: grid; grid-template-columns: 1fr 3fr; align-items: start; }
        .m3-retail-col { padding-right: 22px; display: grid; gap: 8px; opacity: calc(1 - var(--p) * 0.62); }
        .m3-retail-head { position: relative; display: inline-block; color: var(--m-muted); }
        .m3-red-strike {
          position: absolute;
          left: 0;
          top: 52%;
          width: 100%;
          height: 1.5px;
          background: var(--m-accent);
          transform-origin: left center;
          transform: scaleX(var(--p));
        }
        .m3-swatch-box {
          display: inline-block;
          width: fit-content;
          padding: 6px 10px;
          background: var(--m-surface);
          border: 1px solid var(--m-line-light);
          color: var(--m-ink);
          cursor: pointer;
          text-align: left;
        }
        .m3-swatch-box:hover { border-color: var(--m-accent); }
        .m3-retail-col p { margin: 0; font-size: 12px; color: var(--m-muted); line-height: 1.4; }

        .m3-bolt-col { padding-left: clamp(8px, 1.5vw, 22px); display: grid; gap: 6px; }
        .m3-bolt-unroll {
          background: var(--m-ink);
          color: var(--m-surface);
          border-bottom: 3px solid var(--m-accent);
          clip-path: inset(0% calc((1 - var(--p)) * 96%) 0% 0%);
          transition: clip-path 80ms linear;
        }
        .m3-root.is-mode-reels .m3-bolt-unroll,
        .m3-root.is-mode-filtered .m3-bolt-unroll {
          transition: clip-path 320ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .m3-root.is-mode-reels .m3-bolt-hero { opacity: 0; }
        .m3-bolt-hero {
          padding: 20px 24px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .m3-thirty-wrap { display: flex; flex-wrap: wrap; align-items: baseline; gap: 20px; }
        .m3-thirty-num {
          font-size: clamp(3rem, 6.2vw, 5.8rem);
          font-weight: 700;
          letter-spacing: -0.055em;
          line-height: 0.88;
          color: var(--m-surface);
        }
        .m3-thirty-meta { display: grid; gap: 4px; }
        .m3-thirty-meta strong { font-size: 11px; letter-spacing: 0.04em; }
        .m3-firstcry-line { color: var(--m-accent); font-size: 11px; }
        .m3-caveat-chip { border: 1px solid rgba(255, 255, 255, 0.22); padding: 5px 9px; font-size: 10px; color: rgba(255, 255, 255, 0.78); }
        .m3-bolt-rulers {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          font-size: 9.5px;
          color: var(--m-muted);
          opacity: calc(0.25 + var(--p) * 0.75);
        }

        .m3-facts-band { border-top: 1px solid var(--m-line-light); padding: 40px clamp(20px, 3vw, 44px) 72px; }
        .m3-fact-row {
          display: grid;
          grid-template-columns: 1fr 2.75fr 0.25fr;
          padding-block: 16px;
          border-bottom: 1px solid var(--m-line-light);
          align-items: start;
          cursor: pointer;
          gap: 12px;
        }
        .m3-fact-row:first-child { border-top: 1px solid var(--m-line-light); }
        .m3-fact-k { display: inline-flex; align-items: center; gap: 9px; color: var(--m-muted); }
        .m3-row-sq { width: 6px; height: 6px; background: var(--m-ink); transition: background-color 140ms ease; }
        .m3-fact-row:hover .m3-row-sq,
        .m3-fact-row.is-open .m3-row-sq { background: var(--m-accent); }
        .m3-fact-main { margin: 0; font-size: 0.94rem; }
        .m3-fact-sub { margin: 8px 0 0; color: var(--m-muted); font-size: 0.88rem; }
        .m3-fact-plus { justify-self: end; color: var(--m-muted); }

        .m3-next-sceptic {
          margin-top: 32px;
          padding-left: 25%;
          padding-right: 190px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
        }
        .m3-next-sceptic > span { display: inline-flex; align-items: center; gap: 10px; font-weight: 500; }
        .m3-red-sq { width: 7px; height: 7px; background: var(--m-accent); display: inline-block; flex-shrink: 0; }
        .m3-next-link { color: var(--m-ink); text-decoration: underline; text-underline-offset: 4px; }
        .m3-next-link:hover { color: var(--m-accent); }

        @media (prefers-reduced-motion: reduce) {
          .m3-warp-seam { display: none; }
          .m3-pinned { height: auto; }
          .m3-sieve { --p: 1; }
        }
        @media (max-width: 900px) {
          .m3-warp-seam { display: none; }
          .m3-pinned { height: auto; min-height: auto; padding-block: 52px 64px; gap: 22px; }
          .m3-sieve { --p: 1; }
          .m3-head, .m3-split { grid-template-columns: 1fr; gap: 16px; }
          .m3-feed-grid { grid-template-columns: 1fr 1fr; }
          .m3-headline, .m3-sub-quip, .m3-bolt-col, .m3-next-sceptic { padding-left: 0; padding-right: 0; }
          .m3-status-bulk { position: static; white-space: normal; }
          .m3-fact-row { grid-template-columns: 1fr auto; }
          .m3-fact-k { grid-column: 1 / -1; }
        }
      `}</style>
    </section>
  );
};
