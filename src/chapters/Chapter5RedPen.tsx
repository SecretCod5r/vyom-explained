import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { ScepticMargin } from '../components/ScepticMargin';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

interface Chapter5Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter5RedPen: React.FC<Chapter5Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const { ref, isVisible } = useRevealOnScroll(0.18);
  const [showRedPen, setShowRedPen] = useState(true);
  const [foldoutOpen, setFoldoutOpen] = useState(false);

  const toggleRedPen = () => {
    setShowRedPen((v) => !v);
    onInteract('ch5_red_pen_toggle');
  };

  const toggleFoldout = () => {
    setFoldoutOpen((v) => !v);
    onInteract('ch5_lead_quality_foldout');
  };

  return (
    <section
      id="chapter-5"
      ref={ref}
      className="chapter-band ch5-redpen-band"
      aria-labelledby="ch5-heading"
    >
      <div className="editorial-container">
        {/* Errata Masthead */}
        <div className="ch5-masthead">
          <div className="ch5-masthead-left">
            <span className="font-mono ch5-errata-tag">
              05 // ERRATA &amp; SELF-AUDIT
            </span>
            <span className="eyebrow">Asked by: the sceptic</span>
          </div>

          <button
            type="button"
            onClick={toggleRedPen}
            aria-pressed={showRedPen}
            className="ch5-pen-toggle font-mono"
          >
            {showRedPen ? 'Red pen marks: visible' : 'Show red pen marks'}
          </button>
        </div>

        <h2 id="ch5-heading" className="chapter-question ch5-title">
          What did you get wrong?
        </h2>

        {/* Part 1: Earlier Claims Reproduced & Marked Up in Red */}
        <div className={`ch5-galley ${showRedPen && isVisible ? 'is-marked' : ''}`}>
          <div className="ch5-galley-header font-mono">
            <span>REPRODUCED FROM PAGES 03 &amp; 04 — REVIEWED WITH CONTEXT</span>
            <span className="ch5-red-stamp">CORRECTION LAYER</span>
          </div>

          <div className="ch5-claims-grid">
            <article className="ch5-claim-row">
              <div className="ch5-claim-original">
                <span className="font-mono ch5-ref-label">REF // CH.04 (XY ESSENTIALS)</span>
                <div className={`ch5-metric ${showRedPen ? 'has-red-strike' : ''}`}>
                  3.2x ROAS
                </div>
              </div>
              <div className="ch5-claim-correction">
                <span className="ch5-red-note font-note">
                  Team result. Not mine alone.
                </span>
                <p>
                  Our performance marketing team built and managed the campaigns. My contribution was
                  funnel strategy, landing page direction and conversion tracking review.
                </p>
              </div>
            </article>

            <article className="ch5-claim-row">
              <div className="ch5-claim-original">
                <span className="font-mono ch5-ref-label">REF // CH.03 (TANISH CREATION)</span>
                <div className={`ch5-metric ${showRedPen ? 'has-red-strike' : ''}`}>
                  ₹30 lakh bulk order
                </div>
              </div>
              <div className="ch5-claim-correction">
                <span className="ch5-red-note font-note">
                  Reported by the client. Not independently attributed to ads.
                </span>
                <p>
                  Wholesale buyers often enquire, verify samples offline and close weeks later.
                  Without clean CRM-to-ad attribution, claiming credit would be guesswork.
                </p>
              </div>
            </article>

            <article className="ch5-claim-row">
              <div className="ch5-claim-original">
                <span className="font-mono ch5-ref-label">REF // CH.03 (TANISH CREATION)</span>
                <div className={`ch5-metric ${showRedPen ? 'has-red-strike' : ''}`}>
                  0 → 1,300+ followers
                </div>
              </div>
              <div className="ch5-claim-correction">
                <span className="ch5-red-note font-note">
                  Reach grew. Lead quality broke first.
                </span>
                <p>
                  Follower growth proved we could build visibility from zero. It did not guarantee
                  that the right buyer was clicking the form.
                </p>
              </div>
            </article>
          </div>
        </div>

        {/* Part 2: The Genuine Tanish Lead-Quality Story + Foldout */}
        <div className="grid-12 ch5-narrative-grid">
          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '1 / 8' }}>
            <h3 className="font-display ch5-subhead">
              Back to the leads.
            </h3>
            <p>
              Early on at Tanish Creation, wholesale enquiries started arriving, and for a brief
              stretch it felt like the campaign had cracked B2B textiles. Then the mix shifted.
            </p>
            <p>
              <HighlightableSentence
                id="ch5-lead-mix"
                chapter="Chapter 5: What did you get wrong?"
                plainText="Enquiries began skewing heavily toward small boutique owners and retail shops rather than the bulk manufacturers Tanish needed. Lead volume went up. Commercial value did not."
                isHighlighted={isHighlighted('ch5-lead-mix')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                Enquiries began skewing heavily toward small boutique owners and retail shops rather
                than the bulk manufacturers Tanish needed. Lead volume went up. Commercial value did
                not.
              </HighlightableSentence>
            </p>
            <p>
              Looking into why, three things stood out in our setup: our seed targeting list was
              skewing delivery, the ad copy was not filtering out small-order buyers aggressively
              enough, and interest targeting was drifting toward retail fashion rather than bulk
              procurement.
            </p>
            <p>
              We told Tanish straight away that this was an issue on our end, not a problem with
              their fabric. Then we went to work tightening the copy, excluding boutique and
              small-business segments, and isolating which creatives were pulling the wrong intent.
            </p>

            {/* Interactive Foldout: Lead Quantity vs Lead Quality */}
            <div className="ch5-foldout-wrap">
              <button
                type="button"
                onClick={toggleFoldout}
                aria-expanded={foldoutOpen}
                className="ch5-foldout-btn font-mono"
              >
                {foldoutOpen
                  ? 'Put back: diagnostic notes (what changed vs. what stayed unverified)'
                  : 'Open diagnostic: lead quantity vs. lead quality'}
              </button>

              {foldoutOpen && (
                <div className="ch5-foldout-panel">
                  <div className="ch5-foldout-cols">
                    <div>
                      <span className="font-mono ch5-col-tag">WHAT LOOKED GOOD ON PAPER</span>
                      <p style={{ margin: '6px 0 0', fontSize: '0.98rem' }}>
                        Steady form fills, low cost per lead, and an active inbox. On a naive weekly
                        report, the campaign appeared healthy.
                      </p>
                    </div>
                    <div>
                      <span className="font-mono ch5-col-tag ch5-col-tag--red">
                        WHAT THE CLIENT ACTUALLY NEEDED
                      </span>
                      <p style={{ margin: '6px 0 0', fontSize: '0.98rem' }}>
                        High-MOQ bulk textile buyers. Every small boutique enquiry wasted sales time
                        and distorted the signal back to Meta’s ad algorithm.
                      </p>
                    </div>
                  </div>
                  <p
                    className="font-mono"
                    style={{
                      margin: '14px 0 0',
                      paddingTop: '10px',
                      borderTop: '1px dashed var(--correction-red)',
                      fontSize: '0.75rem',
                      color: 'var(--ink-secondary)',
                    }}
                  >
                    Factual note: My working notebook from that period lists the diagnostic hypotheses
                    and proposed fixes. Exact final conversion tallies post-adjustment are not
                    published here as settled outcomes.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Two Shorter Execution Admissions */}
          <aside className="col-span-full-mobile ch5-admissions" style={{ gridColumn: '9 / 13' }}>
            <span className="font-mono ch5-col-tag ch5-col-tag--red">
              TWO SMALLER ADMISSIONS
            </span>
            <ul className="ch5-admission-list">
              <li>
                <span className="ch5-red-bullet font-mono">01</span>
                <div>
                  <strong>Team management is not scheduling.</strong>
                  <p>
                    I underestimated how much time goes into aligning people, reviewing work early,
                    and catching misunderstandings before they reach a client.
                  </p>
                </div>
              </li>
              <li>
                <span className="ch5-red-bullet font-mono">02</span>
                <div>
                  <strong>Knowing the strategy is not executing it.</strong>
                  <p>
                    Writing a sharp diagnosis in a notebook is straightforward. Getting every ad,
                    landing page and tracking pixel to reflect it cleanly is much harder.
                  </p>
                </div>
              </li>
            </ul>
            <p className="ch5-fullstop font-mono">
              No tidy moral. Sometimes a mistake is just a mistake.
            </p>
          </aside>
        </div>

        <ScepticMargin
          variant="banner"
          question="Anything else, or is that the highlight reel?"
          nextChapterId="chapter-6"
        />
      </div>

      <style>{`
        .ch5-redpen-band {
          background-color: var(--paper-cream);
          border-top: 3px solid var(--correction-red);
          box-shadow: inset 0 6px 0 0 var(--paper-cream), inset 0 7px 0 0 var(--correction-red);
        }
        .ch5-masthead {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }
        .ch5-masthead-left {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 14px;
        }
        .ch5-errata-tag {
          font-size: 0.78rem;
          letter-spacing: 0.09em;
          color: var(--correction-red);
          font-weight: 600;
        }
        .ch5-pen-toggle {
          appearance: none;
          background: transparent;
          border: 1.5px solid var(--correction-red);
          color: var(--correction-red);
          font-size: 0.75rem;
          padding: 7px 14px;
          cursor: pointer;
        }
        .ch5-pen-toggle:hover {
          background: var(--correction-red);
          color: var(--paper-cream);
        }
        .ch5-title {
          margin-bottom: 36px;
        }
        .ch5-galley {
          border: 1.5px solid var(--ink-primary);
          background: #FAF5E8;
          margin-bottom: 48px;
        }
        .ch5-galley-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          padding: 10px 18px;
          border-bottom: 1px solid var(--ink-rule);
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: var(--ink-muted);
        }
        .ch5-red-stamp {
          color: var(--correction-red);
          border: 1.5px solid var(--correction-red);
          padding: 2px 8px;
          font-weight: 600;
        }
        .ch5-claims-grid {
          display: grid;
        }
        .ch5-claim-row {
          display: grid;
          grid-template-columns: minmax(220px, 0.9fr) 1.4fr;
          gap: 24px;
          padding: 22px 20px;
          border-bottom: 1px solid var(--ink-rule);
          align-items: start;
        }
        .ch5-claim-row:last-child {
          border-bottom: none;
        }
        .ch5-ref-label {
          display: block;
          font-size: 0.7rem;
          color: var(--ink-muted);
          margin-bottom: 6px;
        }
        .ch5-metric {
          font-family: var(--font-display);
          font-size: clamp(1.45rem, 2.5vw, 2.1rem);
          font-weight: 600;
          position: relative;
          display: inline-block;
        }
        .ch5-metric.has-red-strike::after {
          content: '';
          position: absolute;
          left: -4px;
          right: -6px;
          top: 52%;
          height: 3px;
          background: var(--correction-red);
          transform: rotate(-1.5deg);
          transition: width 420ms var(--ease-editorial);
        }
        .ch5-red-note {
          display: block;
          font-size: 1.55rem;
          line-height: 1.15;
          color: var(--correction-red);
          margin-bottom: 6px;
        }
        .ch5-claim-correction p {
          margin: 0;
          font-size: 0.98rem;
          color: var(--ink-secondary);
          max-width: 58ch;
        }
        .ch5-subhead {
          margin: 0 0 18px;
          font-size: 1.75rem;
          font-weight: 500;
        }
        .ch5-foldout-wrap {
          margin-top: 28px;
        }
        .ch5-foldout-btn {
          appearance: none;
          background: var(--correction-red-soft);
          border: 1.5px solid var(--correction-red);
          color: var(--correction-red);
          padding: 10px 16px;
          font-size: 0.78rem;
          cursor: pointer;
          text-align: left;
        }
        .ch5-foldout-btn:hover {
          background: var(--correction-red);
          color: var(--paper-cream);
        }
        .ch5-foldout-panel {
          margin-top: 14px;
          border: 1.5px solid var(--correction-red);
          background: #FAF5E8;
          padding: 20px;
        }
        .ch5-foldout-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .ch5-col-tag {
          display: inline-block;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: var(--ink-muted);
        }
        .ch5-col-tag--red {
          color: var(--correction-red);
          font-weight: 600;
        }
        .ch5-admissions {
          border-left: 2px solid var(--correction-red);
          padding-left: 22px;
          align-self: start;
        }
        .ch5-admission-list {
          list-style: none;
          margin: 16px 0 0;
          padding: 0;
          display: grid;
          gap: 20px;
        }
        .ch5-admission-list li {
          display: grid;
          grid-template-columns: 28px 1fr;
          gap: 10px;
          align-items: start;
        }
        .ch5-admission-list p {
          margin: 4px 0 0;
          font-size: 0.96rem;
          color: var(--ink-secondary);
        }
        .ch5-red-bullet {
          font-size: 0.78rem;
          color: var(--correction-red);
          padding-top: 4px;
        }
        .ch5-fullstop {
          margin: 24px 0 0;
          padding-top: 14px;
          border-top: 1px solid var(--ink-rule);
          font-size: 0.76rem;
          color: var(--ink-muted);
        }
        @media (max-width: 780px) {
          .ch5-claim-row,
          .ch5-foldout-cols {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .ch5-admissions {
            border-left: none;
            border-top: 2px solid var(--correction-red);
            padding-left: 0;
            padding-top: 20px;
          }
        }
      `}</style>
    </section>
  );
};
