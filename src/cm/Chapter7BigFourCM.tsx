import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AI_DISAGREEMENTS,
  REDACTED_LIMITS,
  REPORT_FINDINGS,
} from '../data/bigFourData';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

type RoleTrack = 'CEO / Owner' | 'CFO / Risk' | 'CIO / Digital';

const DECISION_BY_ROLE: Record<RoleTrack, { prompt: string; nextStep: string }> = {
  'CEO / Owner': {
    prompt: 'Which of the nine growth domains touches your existing customers first, and what would you stop funding to back it?',
    nextStep: 'Pair the Value in Motion domain map with your 2026 capital allocation priorities.',
  },
  'CFO / Risk': {
    prompt: 'If a domain requires restructuring, what margin and governance thresholds must hold before scaling?',
    nextStep: 'Combine the macro estimate with unit-level payback guardrails.',
  },
  'CIO / Digital': {
    prompt: 'Which data, AI workflow, or compliance bottleneck is currently blocking scale in that domain?',
    nextStep: 'Audit data access and controls before commissioning another pilot.',
  },
};

interface Chapter7CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter7BigFourCM: React.FC<Chapter7CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [openRedactions, setOpenRedactions] = useState<string[]>([]);
  const [track, setTrack] = useState<RoleTrack>('CEO / Owner');

  // Spatial Rabbit Hole Fan-Out on Scroll
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cm7-fan-card',
        { y: 50, rotation: 0, opacity: 0.4 },
        {
          y: 0,
          rotation: (i) => (i - 1.5) * 2.2,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cm7-fan-strip',
            start: 'top 80%',
            end: 'top 40%',
            scrub: 0.5,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const toggleVerified = () => {
    setVerifiedOnly((v) => !v);
    onInteract('cm7_verified_filter');
  };

  const toggleRedaction = (id: string) => {
    setOpenRedactions((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    onInteract(`cm7_redaction_${id}`);
  };

  return (
    <section id="chapter-7" ref={rootRef} className="cm-band cm7-root" aria-labelledby="cm7-heading">
      <div className="cm-container">
        <div className="cm7-head">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag" style={{ color: 'var(--cm-cobalt-light)' }}>
                07 // THE RESEARCH RABBIT HOLE
              </span>
              <span className="cm-asked">Asked by: the sceptic</span>
            </div>
            <h2 id="cm7-heading" className="cm-q">
              Did anyone ask you to do this?
            </h2>
            <p className="cm7-lead">
              Nobody asked me to do this. No client, no brief.
            </p>
          </div>

          <div className="cm7-stamp">
            <strong>INDEPENDENT SPECULATIVE READING · 19 OCT 2026</strong>
            <span>
              Not commissioned, approved or endorsed by Deloitte, PwC, EY or KPMG. Built from public
              information. No results claimed.
            </span>
          </div>
        </div>

        <p style={{ maxWidth: '68ch', color: '#DFDBD2', marginBottom: '26px' }}>
          <HighlightableSentence
            id="cm7-thesis"
            chapter="Chapter 7: Nobody asked me to do this"
            plainText="The Big Four sell judgement, which you cannot demo or photograph, so their public marketing has to prove it before a buying committee exists. I merged two AI research passes with direct inspection of all four India sites into a 30-page reading—and built a testable concept out of it for ZENSICK."
            isHighlighted={isHighlighted('cm7-thesis')}
            highlighterMode={highlighterMode}
            onToggle={onToggleHighlight}
          >
            The Big Four sell judgement, which you cannot demo or photograph, so their public
            marketing has to prove it before a buying committee exists. I merged two AI research
            passes with direct inspection of all four India sites into a 30-page reading—and built
            a testable concept out of it for ZENSICK.
          </HighlightableSentence>
        </p>

        {/* Spatial 4-Firm Fan-Out Strip */}
        <div className="cm7-fan-strip" aria-label="Four firms inspected">
          <div className="cm7-fan-card">
            <span>DELOITTE INDIA</span>
            <strong>CEO podcast + modular reads</strong>
            <p>Footer routes LinkedIn globally [V].</p>
          </div>
          <div className="cm7-fan-card">
            <span>PwC INDIA</span>
            <strong>Ownable frameworks + Digital Trust</strong>
            <p>USD 9.82T Value in Motion; LinkedIn unverified [V].</p>
          </div>
          <div className="cm7-fan-card">
            <span>EY INDIA</span>
            <strong>~50 dated newsroom releases</strong>
            <p>Industrial cadence with CII/FICCI [V].</p>
          </div>
          <div className="cm7-fan-card">
            <span>KPMG INDIA</span>
            <strong>32 “Make the Difference” tiles</strong>
            <p>Six dated footnotes on Davos page [V].</p>
          </div>
        </div>

        {/* Exhibit 1: Evidence Filter Switch */}
        <div className="cm7-box">
          <div className="cm7-box-head">
            <div>
              <span className="cm-tag" style={{ color: 'var(--cm-acid)' }}>
                EXHIBIT 01 // EVIDENCE FILTER
              </span>
              <h3>Flip the switch to drop unverified claims</h3>
            </div>
            <button
              type="button"
              onClick={toggleVerified}
              aria-pressed={verifiedOnly}
              className={`cm7-switch ${verifiedOnly ? 'is-on' : ''}`}
            >
              Show only directly verified observations [V]
            </button>
          </div>

          <div className="cm7-findings">
            {REPORT_FINDINGS.map((f) => (
              <div
                key={f.id}
                className={`cm7-finding ${verifiedOnly && !f.isDirectlyVerified ? 'is-dimmed' : ''}`}
              >
                <div className="cm7-finding-firm">
                  <strong>{f.firm}</strong>
                  <span>{f.tags.map((t) => `[${t}]`).join(' ')}</span>
                </div>
                <p>{f.statement}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exhibit 2 & 3: AI Disagreement + Redactions Side by Side */}
        <div className="cm7-two-col">
          <div className="cm7-box" style={{ marginBottom: 0 }}>
            <span className="cm-tag" style={{ color: 'var(--cm-cobalt-light)' }}>
              EXHIBIT 02 // WHERE THE AIs DISAGREED
            </span>
            <h3 style={{ margin: '6px 0 16px' }}>Directing AI without trusting it</h3>
            <div className="cm7-disagree-list">
              {AI_DISAGREEMENTS.slice(0, 2).map((d) => (
                <div key={d.question} className="cm7-disagree-item">
                  <strong>{d.question}</strong>
                  <div className="cm7-streams">
                    <span>[R1] {d.stream1}</span>
                    <span>[R2] {d.stream2}</span>
                    <span className="cm7-res">[V] {d.resolution}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="cm7-box" style={{ marginBottom: 0 }}>
            <span className="cm-tag" style={{ color: 'var(--cm-tangerine)' }}>
              EXHIBIT 03 // WHAT WAS BLOCKED
            </span>
            <h3 style={{ margin: '6px 0 16px' }}>Tap any redaction bar</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              {REDACTED_LIMITS.map((r) => {
                const isOpen = openRedactions.includes(r.id);
                return (
                  <div key={r.id}>
                    <button
                      type="button"
                      onClick={() => toggleRedaction(r.id)}
                      aria-expanded={isOpen}
                      className={`cm7-redact-btn ${isOpen ? 'is-open' : ''}`}
                    >
                      <span className="cm7-redact-left">
                        {!isOpen && <span className="cm7-hatch" aria-hidden="true" />}
                        <span>{r.label}</span>
                      </span>
                      <span>{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && <p className="cm7-redact-body">{r.reason}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Exhibit 4: Speculative Concept — Decision Notes, with Receipts */}
        <div className="cm7-box cm7-platform">
          <div className="cm7-box-head">
            <div>
              <span className="cm-tag" style={{ color: 'var(--cm-acid)' }}>
                EXHIBIT 04 // PROPOSED PLATFORM
              </span>
              <h3>Decision Notes, with Receipts.</h3>
              <p style={{ margin: '4px 0 0', color: 'var(--cm-muted)', fontSize: '0.94rem' }}>
                One signal. One decision. Every source shown.
              </p>
            </div>
            <div className="cm7-role-tabs" role="tablist" aria-label="Decision track">
              {(Object.keys(DECISION_BY_ROLE) as RoleTrack[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={track === r}
                  onClick={() => {
                    setTrack(r);
                    onInteract('cm7_role_track');
                  }}
                  className={`cm7-role-tab ${track === r ? 'is-active' : ''}`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="cm7-sample">
            <div className="cm7-sample-bar">
              SPECULATIVE MOCKUP · SUGGESTED COPY · NOT A PwC QUOTATION · NO PwC LOGO
            </div>
            <div className="cm7-sample-grid">
              <div>
                <span>01 / SIGNAL</span>
                <p>
                  PwC India estimates Indian businesses could unlock{' '}
                  <strong style={{ color: 'var(--cm-acid)' }}>USD 9.82 trillion</strong> in gross
                  value added by 2035 across nine growth domains.
                </p>
              </div>
              <div>
                <span>02 / IMPLICATION ({track})</span>
                <p>{DECISION_BY_ROLE[track].nextStep}</p>
              </div>
              <div>
                <span>03 / DECISION</span>
                <p><strong>{DECISION_BY_ROLE[track].prompt}</strong></p>
              </div>
              <div className="cm7-sample-receipt">
                <span>04 / RECEIPT</span>
                <p>
                  Source: PwC India, Value in Motion (pwc.in, 19 Oct 2026 [V]). National-level
                  macro estimate, not a company forecast. 30-day pilot, baseline first.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="cm-sceptic-bar">
          <div>
            <span className="cm-sceptic-label">The sceptic, finally getting personal</span>
            <p className="cm-sceptic-line">“So why would a founder want a job?”</p>
          </div>
          <a href="#chapter-8" className="cm-btn cm-btn--acid">
            Answer the obvious question ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm7-root {
          background: #0D0F14;
        }
        .cm7-head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          margin-bottom: 24px;
        }
        .cm7-lead {
          margin: 12px 0 0;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(1.35rem, 2.2vw, 1.9rem);
          color: var(--cm-bone);
        }
        .cm7-stamp {
          max-width: 390px;
          border: 1px solid rgba(125, 152, 255, 0.45);
          background: rgba(41, 82, 255, 0.08);
          padding: 14px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          display: grid;
          gap: 5px;
        }
        .cm7-stamp strong { color: var(--cm-cobalt-light); }
        .cm7-fan-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 32px;
        }
        .cm7-fan-card {
          border: 1px solid var(--cm-rule-strong);
          background: #141720;
          padding: 18px;
          display: grid;
          gap: 6px;
        }
        .cm7-fan-card span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--cm-cobalt-light);
        }
        .cm7-fan-card strong {
          font-family: 'Syne', sans-serif;
          font-size: 1.05rem;
        }
        .cm7-fan-card p {
          margin: 0;
          font-size: 0.86rem;
          color: var(--cm-muted);
        }
        .cm7-box {
          border: 1px solid var(--cm-rule-strong);
          background: #111318;
          padding: clamp(18px, 2.8vw, 28px);
          margin-bottom: 24px;
        }
        .cm7-box h3 {
          margin: 4px 0 0;
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.25rem, 2vw, 1.65rem);
        }
        .cm7-box-head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 18px;
        }
        .cm7-switch {
          appearance: none;
          background: #181B22;
          border: 1.5px solid var(--cm-acid);
          color: var(--cm-acid);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          padding: 9px 14px;
          cursor: pointer;
        }
        .cm7-switch.is-on {
          background: var(--cm-acid);
          color: #09090C;
          font-weight: 700;
        }
        .cm7-findings {
          display: grid;
        }
        .cm7-finding {
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 16px;
          padding-block: 12px;
          border-top: 1px solid var(--cm-rule);
          transition: opacity 200ms ease;
        }
        .cm7-finding.is-dimmed { opacity: 0.22; }
        .cm7-finding-firm {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          display: grid;
          gap: 3px;
          align-content: start;
        }
        .cm7-finding-firm span { color: var(--cm-cobalt-light); }
        .cm7-finding p { margin: 0; font-size: 0.94rem; color: #DCD7CC; }
        .cm7-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 24px;
        }
        .cm7-disagree-list {
          display: grid;
          gap: 14px;
        }
        .cm7-disagree-item {
          border-top: 1px solid var(--cm-rule);
          padding-top: 12px;
        }
        .cm7-streams {
          margin-top: 6px;
          display: grid;
          gap: 4px;
          font-size: 0.88rem;
          color: var(--cm-muted);
        }
        .cm7-res { color: var(--cm-bone); }
        .cm7-redact-btn {
          width: 100%;
          text-align: left;
          appearance: none;
          background: #09090C;
          color: var(--cm-bone);
          border: 1px solid var(--cm-rule-strong);
          padding: 10px 14px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
        }
        .cm7-redact-btn.is-open {
          background: #1B1F29;
          border-color: var(--cm-tangerine);
        }
        .cm7-redact-left {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .cm7-hatch {
          width: 58px;
          height: 10px;
          background: repeating-linear-gradient(
            -45deg,
            rgba(245, 242, 235, 0.85),
            rgba(245, 242, 235, 0.85) 3px,
            rgba(245, 242, 235, 0.25) 3px,
            rgba(245, 242, 235, 0.25) 6px
          );
          flex-shrink: 0;
        }
        .cm7-redact-body {
          margin: 0;
          padding: 10px 14px;
          border-left: 2px solid var(--cm-tangerine);
          background: #09090C;
          font-size: 0.88rem;
          color: var(--cm-muted);
        }
        .cm7-role-tabs {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
        .cm7-role-tab {
          appearance: none;
          background: transparent;
          border: 1px solid var(--cm-rule-strong);
          color: var(--cm-bone);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          padding: 7px 12px;
          cursor: pointer;
        }
        .cm7-role-tab.is-active {
          background: var(--cm-acid);
          border-color: var(--cm-acid);
          color: #09090C;
          font-weight: 700;
        }
        .cm7-sample {
          border: 1px solid var(--cm-rule-strong);
          background: #09090C;
        }
        .cm7-sample-bar {
          background: var(--cm-cobalt);
          color: var(--cm-bone);
          padding: 6px 14px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.66rem;
          letter-spacing: 0.08em;
        }
        .cm7-sample-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .cm7-sample-grid > div {
          padding: 16px 18px;
          border-bottom: 1px solid var(--cm-rule);
          border-right: 1px solid var(--cm-rule);
        }
        .cm7-sample-grid > div:nth-child(2n) { border-right: none; }
        .cm7-sample-grid > div:nth-last-child(-n+2) { border-bottom: none; }
        .cm7-sample-grid span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.66rem;
          color: var(--cm-tangerine);
          margin-bottom: 6px;
        }
        .cm7-sample-grid p { margin: 0; font-size: 0.94rem; }
        .cm7-sample-receipt { background: #141720; }
        @media (max-width: 900px) {
          .cm7-fan-strip,
          .cm7-two-col,
          .cm7-sample-grid,
          .cm7-finding {
            grid-template-columns: 1fr;
          }
          .cm7-sample-grid > div { border-right: none; }
        }
      `}</style>
    </section>
  );
};
