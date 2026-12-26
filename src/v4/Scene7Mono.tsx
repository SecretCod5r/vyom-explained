import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { REDACTED_LIMITS, REPORT_FINDINGS } from '../data/bigFourData';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

type RoleTrack = 'CEO / Owner' | 'CFO / Risk' | 'CIO / Digital';
type ConsoleTab = 'prototype' | 'observations' | 'scope';

const DECISION_BY_ROLE: Record<RoleTrack, { prompt: string; nextStep: string }> = {
  'CEO / Owner': {
    prompt:
      'Which of the nine growth domains touches your existing customers first, and what would you stop funding to back it?',
    nextStep: 'Pair the Value in Motion map with your 2026 capital allocation priorities.',
  },
  'CFO / Risk': {
    prompt:
      'If a domain requires restructuring, what margin and governance thresholds must hold before scaling?',
    nextStep: 'Combine the macro estimate with unit-level payback guardrails.',
  },
  'CIO / Digital': {
    prompt:
      'Which data, workflow, or compliance bottleneck is currently blocking scale in that domain?',
    nextStep: 'Audit data access and controls before commissioning another pilot.',
  },
};

const FRAGMENTS = [
  { tag: 'PWC INDIA', val: '$9.82T GVA Thesis', x: -34, y: -15, r: -6 },
  { tag: 'EY INDIA', val: '~50 Dated Releases', x: 32, y: -16, r: 5 },
  { tag: 'KPMG INDIA', val: '32 Consistent Tiles', x: -34, y: 12, r: 4 },
  { tag: 'DELOITTE', val: 'Global Footer Link', x: 33, y: 12, r: -5 },
  { tag: 'DECISION NOTES', val: '1 Signal · 1 Decision', x: -16, y: -18, r: 3 },
  { tag: 'AUDIT DATE', val: '19 October 2026', x: 16, y: 16, r: -3 },
];

const STRATEGIC_CALLS = [
  {
    q: 'Why KPMG stands out structurally',
    verdict:
      'Instead of fragmented campaign slogans, KPMG India holds one line (“Make the Difference”) across 32 outcome-led tiles paired with dated source footnotes.',
  },
  {
    q: 'Why PwC India was picked for the creative prototype',
    verdict:
      'Its August 2026 digital trust report literally argues that content should prove its origin. “Decision Notes, with Receipts” extends its own thesis.',
  },
  {
    q: 'How India social routing differs across firms',
    verdict:
      'KPMG India points straight to kpmgindia, while peer India footers route to global company pages, concentrating local visibility around executive voices.',
  },
];

interface Scene7MonoProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Scene7Mono: React.FC<Scene7MonoProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [tab, setTab] = useState<ConsoleTab>('prototype');
  const [coreOnly, setCoreOnly] = useState(false);
  const [openScope, setOpenScope] = useState<string[]>([]);
  const [track, setTrack] = useState<RoleTrack>('CEO / Owner');

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [tab, coreOnly, openScope]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const proxy = { boom: 0 };
      gsap.to(proxy, {
        boom: 1,
        ease: 'none',
        onUpdate: () => {
          if (stageRef.current) {
            stageRef.current.style.setProperty('--boom', proxy.boom.toFixed(4));
          }
        },
        scrollTrigger: {
          trigger: '.m7-pinned-boom',
          start: 'top top',
          end: '+=1050',
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 5,
        },
      });
    });

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      if (stageRef.current) stageRef.current.style.setProperty('--boom', '1');
    });

    return () => mm.revert();
  }, []);

  const switchTab = (t: ConsoleTab) => {
    setTab(t);
    onInteract(`v4_big4_tab_${t}`);
  };

  return (
    <section id="chapter-7" ref={rootRef} className="m7-root" aria-labelledby="m7-heading">
      {/* ACT 1: Pinned 30-Page Audit Explosion */}
      <div ref={stageRef} className="m7-pinned-boom">
        <div className="m7-boom-head">
          <span className="v4-micro m7-idx">07. INDEPENDENT STRATEGY AUDIT · 19 OCT 2026</span>
          <h2 id="m7-heading" className="m7-headline">
            Did anyone ask you to do this?
          </h2>
          <p className="m7-quip">
            <HighlightableSentence
              id="v4-ch7-quip"
              chapter="Chapter 7: Nobody asked me to do this"
              plainText="Some people watch Netflix in their free time. Apparently, I write a 30-page marketing audit comparing Deloitte, PwC, EY and KPMG."
              isHighlighted={isHighlighted('v4-ch7-quip')}
              highlighterMode={highlighterMode}
              onToggle={onToggleHighlight}
            >
              Some people watch Netflix in their free time. Apparently, I write a 30-page
              marketing audit comparing Deloitte, PwC, EY and KPMG.
            </HighlightableSentence>
          </p>
        </div>

        <div className="m7-explosion-arena">
          <div className="m7-leaf m7-leaf-1" aria-hidden="true" />
          <div className="m7-leaf m7-leaf-2" aria-hidden="true" />

          <div className="m7-monograph">
            <span className="v4-micro m7-mono-tag">MY OWN INITIATIVE · ZERO BRIEF</span>
            <strong>30 PAGES</strong>
            <span className="v4-micro">9 OPPORTUNITIES · 6 CRITERIA</span>
            <p className="v4-micro m7-mono-sub">PUBLIC ECOSYSTEM + CONTENT AUDIT</p>
          </div>

          {FRAGMENTS.map((f) => (
            <div
              key={f.tag}
              className="m7-shard"
              style={
                {
                  '--fx': `${f.x}vw`,
                  '--fy': `${f.y}vh`,
                  '--fr': `${f.r}deg`,
                } as React.CSSProperties
              }
            >
              <span className="v4-micro m7-shard-tag">{f.tag}</span>
              <strong>{f.val}</strong>
            </div>
          ))}
        </div>

        <div className="m7-boom-foot v4-micro">
          <span>DELOITTE · PWC · EY · KPMG IN INDIA</span>
          <span>HOW DO YOU MARKET EXPERTISE WHEN EXPERTISE IS THE PRODUCT? ↓</span>
        </div>
      </div>

      {/* ACT 2: Compact Dossier Console Written in Vyom's Voice */}
      <div className="m7-console-band">
        <div className="m7-console-bar">
          <div>
            <span className="v4-micro m7-spec-badge">
              SPECULATIVE INDEPENDENT WORK · NOT COMMISSIONED BY ANY BIG FOUR FIRM
            </span>
            <h3 className="m7-console-title">Decision Notes, with Receipts</h3>
          </div>

          <div className="m7-tabs" role="tablist" aria-label="Dossier views">
            {(
              [
                ['prototype', 'Creative prototype'],
                ['observations', 'Firm findings'],
                ['scope', 'Judgment calls & scope'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={tab === k}
                onClick={() => switchTab(k)}
                className={`m7-tab-btn v4-micro ${tab === k ? 'is-active' : ''}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {tab === 'prototype' && (
          <div className="m7-panel m7-tear-sheet">
            <div className="m7-panel-top">
              <div>
                <span className="v4-micro m7-tear-kicker">
                  SPECULATIVE PWC INDIA CONCEPT · CREATED BY VYOM
                </span>
                <h4>One signal. One decision. Every source pinned underneath.</h4>
                <p>
                  Instead of hiding insights inside a 40-page corporate report, serve each buyer the
                  exact strategic question their role owns, with receipts right below it.
                </p>
              </div>
              <div className="m7-role-group" role="tablist" aria-label="Executive lens">
                {(['CEO / Owner', 'CFO / Risk', 'CIO / Digital'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    role="tab"
                    aria-selected={track === r}
                    onClick={() => {
                      setTrack(r);
                      onInteract(`v4_big4_role_${r}`);
                    }}
                    className={`m7-sub-btn v4-micro ${track === r ? 'is-active' : ''}`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="m7-note-cards">
              <div className="m7-note-card">
                <span className="v4-micro">01 · SIGNAL</span>
                <strong>USD 9.82T GVA growth estimate across 9 Indian domains</strong>
                <p>From PwC India Value in Motion paired with its August 2026 Digital Trust origin thesis.</p>
              </div>
              <div className="m7-note-card">
                <span className="v4-micro">02 · DECISION ({track})</span>
                <strong>{DECISION_BY_ROLE[track].prompt}</strong>
                <p>{DECISION_BY_ROLE[track].nextStep}</p>
              </div>
              <div className="m7-note-card">
                <span className="v4-micro">03 · RECEIPT</span>
                <strong>Public benchmark audit (19 Oct 2026) · Speculative mockup</strong>
                <p>Uncommissioned strategy exercise. No PwC affiliation or client endorsement implied.</p>
              </div>
            </div>
          </div>
        )}

        {tab === 'observations' && (
          <div className="m7-panel">
            <div className="m7-panel-top">
              <div>
                <h4>What stood out across all four firms</h4>
                <p>Public newsrooms, thought leadership formats and India distribution mechanics.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCoreOnly((v) => !v);
                  onInteract('v4_big4_core_filter');
                }}
                aria-pressed={coreOnly}
                className={`m7-sub-btn v4-micro ${coreOnly ? 'is-active' : ''}`}
              >
                {coreOnly ? 'Showing direct observations only' : 'Filter out pilot hypotheses'}
              </button>
            </div>

            <div className="m7-compact-list">
              {REPORT_FINDINGS.map((row) => (
                <div
                  key={row.id}
                  className={`m7-compact-row ${coreOnly && !row.isDirectlyVerified ? 'is-dim' : ''}`}
                >
                  <div className="v4-micro">
                    <strong>{row.firm}</strong>
                  </div>
                  <p>{row.statement}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'scope' && (
          <div className="m7-panel">
            <div className="m7-conflicts">
              {STRATEGIC_CALLS.map((d) => (
                <div key={d.q} className="m7-conf-row">
                  <strong>{d.q}</strong>
                  <span className="m7-conf-cell">{d.verdict}</span>
                </div>
              ))}
            </div>

            <div className="m7-red-grid">
              {REDACTED_LIMITS.map((r) => {
                const isOpen = openScope.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setOpenScope((p) =>
                        p.includes(r.id) ? p.filter((x) => x !== r.id) : [...p, r.id]
                      );
                      onInteract(`v4_big4_scope_${r.id}`);
                    }}
                    className="m7-seal-btn"
                  >
                    <span className="v4-micro">{r.label} · {isOpen ? 'Hide' : 'Scope note'}</span>
                    {isOpen ? <p>{r.reason}</p> : <div className="m7-black-bar" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="m7-sceptic-foot v4-micro">
          <span>
            <span className="m7-red-sq" aria-hidden="true" />
            (Sceptic) Obsessive research noted. Now why on earth would a company hire a founder?
          </span>
          <a href="#fourth-wall" className="m7-link">
            Final chapter ↓
          </a>
        </div>
      </div>

      <style>{`
        .m7-root { background: var(--m-light); color: var(--m-ink); border-top: 1px solid var(--m-line-light); }
        .m7-pinned-boom {
          --boom: 0;
          position: relative;
          height: 100vh;
          padding: 28px clamp(20px, 3vw, 44px) 68px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        .m7-idx { color: var(--m-muted); display: block; margin-bottom: 8px; }
        .m7-headline { margin: 0; font-size: clamp(2rem, 4vw, 3.8rem); font-weight: 700; line-height: 0.96; letter-spacing: -0.045em; }
        .m7-quip { margin: 10px 0 0; max-width: 58ch; font-size: 0.98rem; color: var(--m-muted); }

        .m7-explosion-arena {
          position: relative;
          height: clamp(260px, 42vh, 360px);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .m7-leaf {
          position: absolute;
          width: 240px;
          height: 148px;
          background: var(--m-surface);
          border: 1px solid var(--m-line-light);
          pointer-events: none;
          z-index: 1;
        }
        .m7-leaf-1 { transform: translate(calc(var(--boom) * -14px), calc(var(--boom) * -10px)) rotate(calc(var(--boom) * -5deg)); }
        .m7-leaf-2 { transform: translate(calc(var(--boom) * 16px), calc(var(--boom) * 8px)) rotate(calc(var(--boom) * 6deg)); }
        .m7-monograph {
          position: relative;
          z-index: 4;
          background: var(--m-ink);
          color: var(--m-surface);
          border-bottom: 4px solid var(--m-accent);
          padding: 22px 28px;
          display: grid;
          gap: 6px;
          text-align: center;
          transform: scale(calc(1 - var(--boom) * 0.12));
        }
        .m7-mono-tag { color: var(--m-accent); font-size: 10px; }
        .m7-monograph strong { font-size: clamp(2rem, 3.6vw, 3.1rem); letter-spacing: -0.04em; line-height: 0.95; }
        .m7-mono-sub { margin: 6px 0 0; color: rgba(255,255,255,0.68); font-size: 10px; }

        .m7-shard {
          position: absolute;
          z-index: 3;
          background: var(--m-surface);
          border: 1px solid var(--m-line-light);
          padding: 10px 14px;
          display: grid;
          gap: 2px;
          opacity: calc(0.15 + var(--boom) * 0.85);
          transform: translate3d(calc(var(--fx) * var(--boom)), calc(var(--fy) * var(--boom)), 0)
            rotate(calc(var(--fr) * var(--boom)));
          pointer-events: none;
        }
        .m7-shard-tag { color: var(--m-accent); font-size: 9.5px; }
        .m7-shard strong { font-size: 0.85rem; }

        .m7-boom-foot {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          color: var(--m-muted);
          font-size: 10.5px;
          padding-top: 12px;
          border-top: 1px solid var(--m-line-light);
        }

        .m7-console-band { border-top: 1px solid var(--m-line-light); padding: 48px clamp(20px, 3vw, 44px) 72px; display: grid; gap: 22px; }
        .m7-console-bar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; }
        .m7-spec-badge { display: block; color: var(--m-accent); font-size: 10px; margin-bottom: 6px; }
        .m7-console-title { margin: 0; font-size: clamp(1.45rem, 2.3vw, 2rem); letter-spacing: -0.03em; }
        .m7-tabs, .m7-role-group { display: flex; flex-wrap: wrap; gap: 6px; }
        .m7-tab-btn, .m7-sub-btn {
          appearance: none;
          background: transparent;
          border: 1px solid var(--m-line-light);
          color: var(--m-ink);
          padding: 8px 12px;
          font-size: 11px;
          cursor: pointer;
        }
        .m7-tab-btn.is-active, .m7-sub-btn.is-active { background: var(--m-ink); border-color: var(--m-ink); color: var(--m-surface); }

        .m7-panel { border: 1px solid var(--m-ink); background: var(--m-surface); padding: clamp(18px, 2.8vw, 30px); display: grid; gap: 20px; }
        .m7-tear-sheet { border-top: 4px solid var(--m-accent); }
        .m7-tear-kicker { display: block; color: var(--m-accent); font-size: 10px; margin-bottom: 6px; }
        .m7-panel-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 14px; }
        .m7-panel-top h4 { margin: 0 0 4px; font-size: 1.25rem; }
        .m7-panel-top p { margin: 0; font-size: 0.9rem; color: var(--m-muted); max-width: 56ch; }

        .m7-note-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .m7-note-card { border-top: 2px solid var(--m-ink); padding-top: 10px; display: grid; gap: 5px; }
        .m7-note-card span { color: var(--m-accent); font-size: 10px; }
        .m7-note-card strong { font-size: 0.95rem; }
        .m7-note-card p { margin: 0; font-size: 0.84rem; color: var(--m-muted); }

        .m7-compact-list { display: grid; }
        .m7-compact-row {
          display: grid;
          grid-template-columns: 1fr 2.4fr;
          gap: 12px;
          padding-block: 10px;
          border-top: 1px solid var(--m-line-light);
          transition: opacity 180ms ease;
        }
        .m7-compact-row.is-dim { opacity: 0.2; }
        .m7-compact-row p { margin: 0; font-size: 0.88rem; }

        .m7-conflicts { display: grid; gap: 12px; }
        .m7-conf-row { display: grid; grid-template-columns: 1fr 2fr; gap: 14px; border-top: 1px solid var(--m-line-light); padding-top: 12px; font-size: 0.9rem; }
        .m7-conf-cell { color: var(--m-muted); }

        .m7-red-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
        .m7-seal-btn {
          appearance: none;
          text-align: left;
          background: var(--m-light);
          border: 1px solid var(--m-line-light);
          padding: 12px;
          cursor: pointer;
          display: grid;
          gap: 8px;
          color: var(--m-ink);
        }
        .m7-black-bar { height: 18px; background: var(--m-ink); }
        .m7-seal-btn p { margin: 0; font-size: 0.8rem; color: var(--m-muted); }

        .m7-sceptic-foot {
          padding-left: 25%;
          padding-right: 190px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 14px;
        }
        .m7-sceptic-foot > span { display: inline-flex; align-items: center; gap: 10px; font-weight: 500; }
        .m7-red-sq { width: 7px; height: 7px; background: var(--m-accent); display: inline-block; flex-shrink: 0; }
        .m7-link { color: var(--m-ink); text-decoration: underline; text-underline-offset: 4px; }
        .m7-link:hover { color: var(--m-accent); }

        @media (prefers-reduced-motion: reduce) {
          .m7-pinned-boom { height: auto; }
          .m7-shard { position: static; transform: none !important; opacity: 1 !important; }
          .m7-leaf { display: none; }
        }
        @media (max-width: 900px) {
          .m7-pinned-boom { height: auto; padding-block: 52px; gap: 24px; }
          .m7-explosion-arena { height: auto; display: grid; gap: 10px; }
          .m7-leaf { display: none; }
          .m7-shard { position: static; transform: none !important; opacity: 1 !important; }
          .m7-note-cards, .m7-compact-row, .m7-conf-row, .m7-red-grid { grid-template-columns: 1fr; }
          .m7-sceptic-foot { padding-left: 0; padding-right: 0; }
        }
      `}</style>
    </section>
  );
};
