import React, { useState } from 'react';
import {
  AI_DISAGREEMENTS,
  EVIDENCE_LEGEND,
  REDACTED_LIMITS,
  REPORT_FINDINGS,
} from '../data/bigFourData';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { ScepticMargin } from '../components/ScepticMargin';

interface Chapter7Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

type RoleTrack = 'CEO / Owner' | 'CFO / Risk' | 'CIO / Digital';

const DECISION_BY_ROLE: Record<RoleTrack, { prompt: string; nextStep: string }> = {
  'CEO / Owner': {
    prompt: 'Which of the nine growth domains touches your existing customers first, and what would you stop funding to back it?',
    nextStep: 'Review the Value in Motion domain map alongside your 2026 capital allocation priorities.',
  },
  'CFO / Risk': {
    prompt: 'If a domain requires cross-border or JV restructuring, what margin and governance thresholds must hold before scaling?',
    nextStep: 'Pair the macro estimate with unit-level payback guardrails rather than headline market sizing.',
  },
  'CIO / Digital': {
    prompt: 'Which data, AI workflow, or compliance control is currently blocking commercial scale in that domain?',
    nextStep: 'Audit readiness across data access and governance before commissioning another pilot.',
  },
};

export const Chapter7BigFour: React.FC<Chapter7Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [openRedactions, setOpenRedactions] = useState<string[]>([]);
  const [activeTrack, setActiveTrack] = useState<RoleTrack>('CEO / Owner');

  const handleToggleVerified = () => {
    setVerifiedOnly((v) => !v);
    onInteract('ch7_verified_filter');
  };

  const toggleRedaction = (id: string) => {
    setOpenRedactions((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    onInteract(`ch7_redaction_${id}`);
  };

  const handleTrackChange = (track: RoleTrack) => {
    setActiveTrack(track);
    onInteract('ch7_decision_note_role');
  };

  return (
    <section
      id="chapter-7"
      className="chapter-band chapter-band--dossier ch7-section"
      aria-labelledby="ch7-heading"
    >
      <div className="editorial-container">
        {/* Header & Speculative Stamp */}
        <div className="grid-12" style={{ marginBottom: '36px' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 9' }}>
            <span className="eyebrow" style={{ color: 'var(--stamp-blue)' }}>
              07 // Independent Research Reading · Asked by: the sceptic
            </span>
            <h2 id="ch7-heading" className="chapter-question" style={{ marginTop: '10px' }}>
              Did anyone ask you to do this?
            </h2>
            <p className="font-display ch7-answer-lead">
              Nobody asked me to do this.
            </p>
          </div>

          <div
            className="col-span-full-mobile"
            style={{ gridColumn: '9 / 13', alignSelf: 'end' }}
          >
            <div className="ch7-disclaimer-box font-mono">
              <strong>INDEPENDENT, SPECULATIVE STRATEGY PROJECT</strong>
              <span>
                Dated 19 October 2026 · Not commissioned, approved or endorsed by Deloitte, PwC, EY
                or KPMG · Public information only · No results claimed.
              </span>
            </div>
          </div>
        </div>

        {/* Intro & AI-vs-Human Attribution */}
        <div className="grid-12" style={{ marginBottom: '48px' }}>
          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '1 / 7' }}>
            <p>
              I got curious about how the Big Four market themselves in India. They sell judgement,
              which you cannot demo or photograph, so their public marketing has to prove it before
              a buying committee ever forms.
            </p>
            <p>
              <HighlightableSentence
                id="ch7-curiosity-and-zensick"
                chapter="Chapter 7: Big Four Reading"
                plainText="The curiosity came first, and then the marketer in me asked what ZENSICK could build from the method. The resulting 30-page document assesses nine strategic opportunities across six criteria."
                isHighlighted={isHighlighted('ch7-curiosity-and-zensick')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                The curiosity came first, and then the marketer in me asked what ZENSICK could build
                from the method. The resulting 30-page document assesses nine strategic opportunities
                across six criteria.
              </HighlightableSentence>
            </p>
          </div>

          <div className="col-span-full-mobile ch7-method-card" style={{ gridColumn: '7 / 13' }}>
            <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
              Who did what (AI vs. direct review)
            </span>
            <p style={{ margin: '8px 0 12px', fontSize: '0.98rem' }}>
              This reading combined two earlier AI-assisted research passes (<strong>[R1]</strong>{' '}
              and <strong>[R2]</strong>, 18 Oct 2026) with a direct inspection pass (<strong>[V]</strong>{' '}
              on 19 Oct 2026). My job was setting the strategic question, checking claims against
              live India pages, resolving conflicts where the AI passes disagreed, and designing the
              speculative pilot.
            </p>
            <div className="ch7-legend-strip">
              {EVIDENCE_LEGEND.map((tag) => (
                <div key={tag.code} className="ch7-legend-item font-mono" title={tag.meaning}>
                  <span className="ch7-tag-pill">[{tag.code}]</span>
                  <span>{tag.label.replace(` [${tag.code}]`, '')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* EXHIBIT 1: Interactive Evidence Filter */}
        <div className="ch7-exhibit" aria-labelledby="exhibit-1-title">
          <div className="ch7-exhibit-top">
            <div>
              <span className="font-mono ch7-exhibit-num">EXHIBIT 01</span>
              <h3 id="exhibit-1-title" className="font-display ch7-exhibit-title">
                What the report recorded, and what fades when you demand direct verification
              </h3>
              <p className="font-mono ch7-exhibit-sub">
                “Verified [V]” reflects the evidence status logged on 19 Oct 2026 when official
                India pages were opened, not unverified third-party claims.
              </p>
            </div>

            <button
              type="button"
              onClick={handleToggleVerified}
              aria-pressed={verifiedOnly}
              className={`ch7-filter-btn font-mono ${verifiedOnly ? 'is-active' : ''}`}
            >
              <span className="ch7-switch-indicator" aria-hidden="true" />
              Show only directly verified observations [V]
            </button>
          </div>

          <div className="ch7-findings-list">
            {REPORT_FINDINGS.map((item) => {
              const dimmed = verifiedOnly && !item.isDirectlyVerified;
              return (
                <div
                  key={item.id}
                  className={`ch7-finding-row ${dimmed ? 'is-dimmed' : ''}`}
                >
                  <div className="ch7-finding-meta font-mono">
                    <span className="ch7-firm-name">{item.firm}</span>
                    <div className="ch7-tag-row">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className={`ch7-tag-pill ${t === 'V' ? 'is-v' : ''}`}
                        >
                          [{t}]
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="ch7-finding-body">
                    <p style={{ margin: 0 }}>{item.statement}</p>
                    {item.caveat && (
                      <p className="font-mono ch7-caveat">Caveat: {item.caveat}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* EXHIBIT 2: Three-Column AI Disagreement Strip */}
        <div className="ch7-exhibit" aria-labelledby="exhibit-2-title">
          <div className="ch7-exhibit-head-simple">
            <span className="font-mono ch7-exhibit-num">EXHIBIT 02</span>
            <h3 id="exhibit-2-title" className="font-display ch7-exhibit-title">
              Where the AI streams disagreed (and what settled it)
            </h3>
          </div>

          <div className="ch7-disagree-grid">
            {AI_DISAGREEMENTS.map((row) => (
              <article key={row.question} className="ch7-disagree-row">
                <h4 className="font-display ch7-disagree-q">{row.question}</h4>
                <div className="ch7-three-cols">
                  <div className="ch7-col-box">
                    <span className="font-mono ch7-col-head">AI STREAM 1 [R1]</span>
                    <p>{row.stream1}</p>
                  </div>
                  <div className="ch7-col-box">
                    <span className="font-mono ch7-col-head">AI STREAM 2 [R2]</span>
                    <p>{row.stream2}</p>
                  </div>
                  <div className="ch7-col-box ch7-col-box--resolved">
                    <span className="font-mono ch7-col-head">
                      RESOLUTION [{row.verifiedTag}]
                    </span>
                    <p>{row.resolution}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* EXHIBIT 3: Interactive Redaction Wall */}
        <div className="ch7-exhibit" aria-labelledby="exhibit-3-title">
          <div className="ch7-exhibit-head-simple">
            <span className="font-mono ch7-exhibit-num">EXHIBIT 03</span>
            <h3 id="exhibit-3-title" className="font-display ch7-exhibit-title">
              What could not be established (tap any redaction to inspect the limit)
            </h3>
          </div>

          <div className="ch7-redaction-grid">
            {REDACTED_LIMITS.map((r) => {
              const isOpen = openRedactions.includes(r.id);
              return (
                <div key={r.id} className="ch7-redaction-item">
                  <button
                    type="button"
                    onClick={() => toggleRedaction(r.id)}
                    aria-expanded={isOpen}
                    className={`ch7-redaction-bar font-mono ${isOpen ? 'is-open' : ''}`}
                  >
                    <span className="ch7-redaction-mask">
                      {!isOpen && <span className="ch7-redact-block" aria-hidden="true" />}
                      <span>{r.label}</span>
                    </span>
                    <span>{isOpen ? 'Hide −' : 'Inspect limit +'}</span>
                  </button>
                  {isOpen && (
                    <p className="ch7-redaction-reason">{r.reason}</p>
                  )}
                </div>
              );
            })}
          </div>
          <p className="font-mono ch7-limit-note">
            Conclusion on scope: This is a reading of public content and ecosystem routing, not a
            completed social performance audit. Missing access is never treated as proof that a firm’s
            marketing is failing.
          </p>
        </div>

        {/* EXHIBIT 4: Speculative Creative Mockup — Decision Notes, with Receipts */}
        <div className="ch7-exhibit ch7-exhibit--platform" aria-labelledby="exhibit-4-title">
          <div className="ch7-platform-header">
            <div>
              <span className="font-mono ch7-exhibit-num">
                EXHIBIT 04 // SPECULATIVE CREATIVE PLATFORM
              </span>
              <h3 id="exhibit-4-title" className="font-display ch7-exhibit-title">
                Decision Notes, with Receipts.
              </h3>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-secondary)' }}>
                One signal. One decision. Every source shown.
              </p>
            </div>
            <span className="editorial-stamp">
              SPECULATIVE CONCEPT · NOT APPROVED BY PwC
            </span>
          </div>

          <p style={{ maxWidth: '68ch', marginBottom: '22px' }}>
            PwC India’s own August 2026 digital trust report argues that proving where content came
            from matters more than detecting fakes after release. This speculative format applies
            PwC’s thesis to its own research distribution—turning one verified macro estimate into a
            role-specific decision prompt with a visible evidence receipt.
          </p>

          {/* Role Switcher */}
          <div className="ch7-role-tabs" role="tablist" aria-label="Select decision-maker track">
            {(Object.keys(DECISION_BY_ROLE) as RoleTrack[]).map((role) => (
              <button
                key={role}
                type="button"
                role="tab"
                aria-selected={activeTrack === role}
                onClick={() => handleTrackChange(role)}
                className={`ch7-role-tab font-mono ${activeTrack === role ? 'is-active' : ''}`}
              >
                {role}
              </button>
            ))}
          </div>

          {/* Worked Sample Card */}
          <div className="ch7-worked-sample">
            <div className="ch7-sample-banner font-mono">
              SUGGESTED COPY MOCKUP · NOT A PwC QUOTATION · NO PwC LOGO USED
            </div>
            <div className="ch7-sample-steps">
              <div className="ch7-step">
                <span className="font-mono ch7-step-tag">01 / SIGNAL</span>
                <p className="font-display ch7-step-big">
                  PwC India estimates Indian businesses could unlock{' '}
                  <span className="hl-mark">USD 9.82 trillion</span> in gross value added by 2035
                  across nine growth domains.
                </p>
              </div>

              <div className="ch7-step">
                <span className="font-mono ch7-step-tag">02 / IMPLICATION ({activeTrack})</span>
                <p style={{ margin: 0 }}>
                  {DECISION_BY_ROLE[activeTrack].nextStep}
                </p>
              </div>

              <div className="ch7-step">
                <span className="font-mono ch7-step-tag">03 / DECISION</span>
                <p style={{ margin: 0, fontWeight: 500 }}>
                  {DECISION_BY_ROLE[activeTrack].prompt}
                </p>
              </div>

              <div className="ch7-step ch7-step--receipt font-mono">
                <span className="ch7-step-tag">04 / RECEIPT</span>
                <p style={{ margin: 0, fontSize: '0.78rem', lineHeight: 1.55 }}>
                  <strong>Source:</strong> PwC India, Value in Motion (pwc.in, accessed 19 Oct 2026
                  [V]). <strong>Limit:</strong> National-level macro estimate for India, not a
                  company-level revenue forecast. <strong>Test design:</strong> 30-day pilot,
                  baseline first, no uplift promised. <strong>AI use:</strong> Drafted from verified
                  public claim; human-reviewed.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* EXHIBIT 5: Chapter Evidence Receipt */}
        <div className="ch7-chapter-receipt font-mono">
          <div className="ch7-receipt-head">
            <span>CHAPTER 07 // EVIDENCE RECEIPT</span>
            <span>STATUS: PUBLIC READING ONLY</span>
          </div>
          <div className="ch7-receipt-rows">
            <div>
              <strong>Sources:</strong> Official India sites of Deloitte, PwC, EY &amp; KPMG opened
              19 Oct 2026 [V], combined with two AI research streams [R1/R2] dated 18 Oct 2026.
            </div>
            <div>
              <strong>Method:</strong> Three streams merged; contradictions resolved by checking
              live pages. Unverified claims tagged and visually dimmed by the filter above.
            </div>
            <div>
              <strong>Unresolved items:</strong> Full 30-page PDF remains unpublished here pending
              final verification checklist (logged in project register; summary available on
              request).
            </div>
          </div>
        </div>

        <ScepticMargin
          variant="banner"
          question="So why would a founder want a job?"
          nextChapterId="chapter-8"
        />
      </div>

      <style>{`
        .ch7-answer-lead {
          font-size: clamp(1.3rem, 2vw, 1.7rem);
          margin: 14px 0 0;
          color: var(--ink-secondary);
        }
        .ch7-disclaimer-box {
          border: 1.5px solid var(--ink-primary);
          background: var(--paper-cream);
          padding: 14px 16px;
          font-size: 0.72rem;
          line-height: 1.5;
          display: grid;
          gap: 6px;
        }
        .ch7-method-card {
          background: var(--paper-cream);
          border: 1px solid var(--ink-rule-strong);
          padding: 20px 22px;
        }
        .ch7-legend-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
          padding-top: 10px;
          border-top: 1px solid var(--ink-rule);
        }
        .ch7-legend-item {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.72rem;
          color: var(--ink-muted);
        }
        .ch7-tag-pill {
          display: inline-block;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          padding: 1px 6px;
          border: 1px solid var(--ink-rule-strong);
          color: var(--ink-primary);
          background: var(--paper-cream);
        }
        .ch7-tag-pill.is-v {
          border-color: var(--stamp-blue);
          color: var(--stamp-blue);
          font-weight: 600;
        }
        .ch7-exhibit {
          background: var(--paper-cream);
          border: 1.5px solid var(--ink-primary);
          padding: clamp(20px, 3vw, 34px);
          margin-bottom: 32px;
        }
        .ch7-exhibit-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 18px;
          padding-bottom: 20px;
          border-bottom: 1px solid var(--ink-rule);
          margin-bottom: 16px;
        }
        .ch7-exhibit-head-simple {
          padding-bottom: 16px;
          border-bottom: 1px solid var(--ink-rule);
          margin-bottom: 20px;
        }
        .ch7-exhibit-num {
          display: block;
          font-size: 0.72rem;
          letter-spacing: 0.09em;
          color: var(--notebook-orange-ink);
          margin-bottom: 4px;
        }
        .ch7-exhibit-title {
          margin: 0;
          font-size: clamp(1.3rem, 2.2vw, 1.85rem);
          font-weight: 500;
          line-height: 1.18;
        }
        .ch7-exhibit-sub {
          margin: 8px 0 0;
          font-size: 0.74rem;
          color: var(--ink-muted);
          max-width: 68ch;
        }
        .ch7-filter-btn {
          appearance: none;
          background: var(--paper-linen);
          border: 1.5px solid var(--ink-primary);
          padding: 10px 16px;
          font-size: 0.76rem;
          color: var(--ink-primary);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .ch7-filter-btn.is-active {
          background: var(--stamp-blue);
          border-color: var(--stamp-blue);
          color: var(--paper-cream);
        }
        .ch7-switch-indicator {
          width: 12px;
          height: 12px;
          border: 1.5px solid currentColor;
          background: transparent;
        }
        .ch7-filter-btn.is-active .ch7-switch-indicator {
          background: var(--highlighter-yellow);
        }
        .ch7-findings-list {
          display: grid;
        }
        .ch7-finding-row {
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 20px;
          padding-block: 16px;
          border-bottom: 1px solid var(--ink-rule);
          transition: opacity 220ms ease;
        }
        .ch7-finding-row:last-child {
          border-bottom: none;
        }
        .ch7-finding-row.is-dimmed {
          opacity: 0.24;
        }
        .ch7-finding-meta {
          display: grid;
          gap: 6px;
          align-content: start;
        }
        .ch7-firm-name {
          font-size: 0.78rem;
          font-weight: 600;
        }
        .ch7-tag-row {
          display: flex;
          flex-wrap: wrap;
          gap: 4px;
        }
        .ch7-caveat {
          margin: 6px 0 0;
          font-size: 0.72rem;
          color: var(--ink-muted);
        }
        .ch7-disagree-grid {
          display: grid;
          gap: 24px;
        }
        .ch7-disagree-q {
          margin: 0 0 12px;
          font-size: 1.2rem;
          font-weight: 500;
        }
        .ch7-three-cols {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .ch7-col-box {
          border: 1px solid var(--ink-rule-strong);
          padding: 14px;
          background: var(--paper-dossier);
          font-size: 0.94rem;
        }
        .ch7-col-box--resolved {
          border-color: var(--stamp-blue);
          background: var(--stamp-blue-soft);
        }
        .ch7-col-box p {
          margin: 6px 0 0;
        }
        .ch7-col-head {
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--ink-muted);
        }
        .ch7-col-box--resolved .ch7-col-head {
          color: var(--stamp-blue);
          font-weight: 600;
        }
        .ch7-redaction-grid {
          display: grid;
          gap: 10px;
        }
        .ch7-redaction-bar {
          width: 100%;
          text-align: left;
          appearance: none;
          background: var(--ink-primary);
          color: var(--paper-cream);
          border: 1.5px solid var(--ink-primary);
          padding: 12px 16px;
          font-size: 0.78rem;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .ch7-redaction-bar.is-open {
          background: var(--paper-linen);
          color: var(--ink-primary);
        }
        .ch7-redaction-mask {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .ch7-redact-block {
          display: inline-block;
          width: 72px;
          height: 11px;
          background: repeating-linear-gradient(
            -45deg,
            rgba(243, 236, 220, 0.88),
            rgba(243, 236, 220, 0.88) 4px,
            rgba(243, 236, 220, 0.35) 4px,
            rgba(243, 236, 220, 0.35) 7px
          );
          flex-shrink: 0;
        }
        .ch7-redaction-reason {
          margin: 0;
          padding: 12px 16px;
          border-left: 3px solid var(--ink-primary);
          background: var(--paper-dossier);
          font-size: 0.96rem;
        }
        .ch7-limit-note {
          margin: 18px 0 0;
          font-size: 0.76rem;
          color: var(--ink-muted);
        }
        .ch7-platform-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 16px;
          margin-bottom: 16px;
        }
        .ch7-role-tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 16px;
        }
        .ch7-role-tab {
          appearance: none;
          background: var(--paper-linen);
          border: 1px solid var(--ink-rule-strong);
          padding: 8px 14px;
          font-size: 0.76rem;
          cursor: pointer;
          color: var(--ink-primary);
        }
        .ch7-role-tab.is-active {
          background: var(--ink-primary);
          color: var(--paper-cream);
          border-color: var(--ink-primary);
        }
        .ch7-worked-sample {
          border: 1.5px solid var(--ink-primary);
          background: #FAF6EC;
        }
        .ch7-sample-banner {
          background: var(--ink-primary);
          color: var(--paper-cream);
          padding: 7px 14px;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
        }
        .ch7-sample-steps {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .ch7-step {
          padding: 18px 20px;
          border-bottom: 1px solid var(--ink-rule);
          border-right: 1px solid var(--ink-rule);
        }
        .ch7-step:nth-child(2n) {
          border-right: none;
        }
        .ch7-step:nth-last-child(-n + 2) {
          border-bottom: none;
        }
        .ch7-step-tag {
          display: block;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
          margin-bottom: 8px;
        }
        .ch7-step-big {
          margin: 0;
          font-size: 1.18rem;
          line-height: 1.35;
        }
        .ch7-step--receipt {
          background: var(--paper-linen);
        }
        .ch7-chapter-receipt {
          border: 1.5px dashed var(--ink-primary);
          background: var(--paper-cream);
          padding: 18px 22px;
          font-size: 0.76rem;
          line-height: 1.6;
        }
        .ch7-receipt-head {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          padding-bottom: 10px;
          margin-bottom: 10px;
          border-bottom: 1px dashed var(--ink-rule-strong);
          font-weight: 600;
        }
        .ch7-receipt-rows {
          display: grid;
          gap: 6px;
        }
        @media (max-width: 860px) {
          .ch7-finding-row,
          .ch7-three-cols,
          .ch7-sample-steps {
            grid-template-columns: 1fr;
          }
          .ch7-step {
            border-right: none;
            border-bottom: 1px solid var(--ink-rule);
          }
          .ch7-step:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </section>
  );
};
