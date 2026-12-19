import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { ScepticMargin } from '../components/ScepticMargin';

interface Chapter3Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter3Fabric: React.FC<Chapter3Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [selectedBuyer, setSelectedBuyer] = useState<'boutique' | 'bulk'>('bulk');

  const chooseBuyer = (buyer: 'boutique' | 'bulk') => {
    setSelectedBuyer(buyer);
    onInteract(`ch3_buyer_${buyer}`);
  };

  return (
    <section
      id="chapter-3"
      className="chapter-band"
      aria-labelledby="ch3-heading"
    >
      <div className="editorial-container">
        <div className="grid-12" style={{ marginBottom: '32px' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 10' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                03 // The fabric problem · Tanish Creation
              </span>
              <span className="eyebrow">Asked by: the sceptic</span>
            </div>
            <h2 id="ch3-heading" className="chapter-question">
              Who is actually buying?
            </h2>
            <p className="font-display ch3-subtitle">
              People don’t buy wholesale textiles because your Instagram grid looks nice.
            </p>
          </div>
        </div>

        {/* Intro + Asterisked Evidence Strip */}
        <div className="grid-12" style={{ marginBottom: '44px', alignItems: 'start' }}>
          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '1 / 7' }}>
            <p>
              Tanish Creation is an established wholesale textile manufacturer. Their customers are
              garment manufacturers, distributors and bulk buyers ordering fabric by the hundred
              metres.
            </p>
            <p>
              <HighlightableSentence
                id="ch3-insight"
                chapter="Chapter 3: The fabric problem"
                plainText="A boutique owner and a bulk manufacturer might enquire about the exact same fabric, yet they represent completely opposite acquisition jobs."
                isHighlighted={isHighlighted('ch3-insight')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                A boutique owner and a bulk manufacturer might enquire about the exact same fabric,
                yet they represent completely opposite acquisition jobs.
              </HighlightableSentence>{' '}
              So the ordinary D2C social playbook was the wrong tool from day one.
            </p>
          </div>

          <div className="col-span-full-mobile ch3-ledger" style={{ gridColumn: '7 / 13' }}>
            <div className="ch3-ledger-head font-mono">
              CASE FILE // TANISH CREATION (3-MONTH ENGAGEMENT)
            </div>
            <div className="ch3-ledger-rows">
              <div className="ch3-ledger-row">
                <span className="ch3-num font-display">₹12,000/mo*</span>
                <span>Initial paid ad budget</span>
              </div>
              <div className="ch3-ledger-row">
                <span className="ch3-num font-display">0 → 1,300+*</span>
                <span>Instagram followers across ~3 months</span>
              </div>
              <div className="ch3-ledger-row">
                <span className="ch3-num font-display">FirstCry India*</span>
                <span>Wholesale buyer acquisition supported (named with permission)</span>
              </div>
              <div className="ch3-ledger-row">
                <span className="ch3-num font-display">₹30 lakh*</span>
                <span>
                  Client reported a ₹30 lakh bulk order during the engagement.{' '}
                  <em>
                    I cannot tell you how much of that order was us—and I would be suspicious of
                    anyone who claimed to.
                  </em>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Buyer Editorial Spread */}
        <div className="ch3-spread">
          <div className="ch3-spread-head">
            <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
              Two buyers, same fabric (interactive spread)
            </span>
            <div className="ch3-buyer-tabs" role="tablist" aria-label="Compare textile buyers">
              <button
                type="button"
                role="tab"
                aria-selected={selectedBuyer === 'boutique'}
                onClick={() => chooseBuyer('boutique')}
                className={`ch3-tab font-mono ${selectedBuyer === 'boutique' ? 'is-active' : ''}`}
              >
                Buyer A: Boutique owner
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedBuyer === 'bulk'}
                onClick={() => chooseBuyer('bulk')}
                className={`ch3-tab font-mono ${selectedBuyer === 'bulk' ? 'is-active' : ''}`}
              >
                Buyer B: Bulk manufacturer
              </button>
            </div>
          </div>

          <div className="ch3-two-col">
            <article
              className={`ch3-buyer-panel ${selectedBuyer === 'boutique' ? 'is-focused' : ''}`}
              onClick={() => chooseBuyer('boutique')}
            >
              <span className="font-mono ch3-buyer-tag">BUYER A // RETAIL-SCALE ENQUIRY</span>
              <h3 className="font-display ch3-buyer-title">The boutique owner</h3>
              <p>
                Quick to DM, quick to ask for swatches, quick to disappear once minimum wholesale
                quantities enter the conversation.
              </p>
              <div className="ch3-meter-wrap">
                <div className="ch3-meter-label font-mono">
                  <span>Acquisition speed: fast</span>
                  <span>Order scale: small</span>
                </div>
                <div className="ch3-meter-track">
                  <div className="ch3-meter-fill ch3-meter-fill--small" />
                </div>
              </div>
            </article>

            <article
              className={`ch3-buyer-panel ch3-buyer-panel--bulk ${
                selectedBuyer === 'bulk' ? 'is-focused' : ''
              }`}
              onClick={() => chooseBuyer('bulk')}
            >
              <span className="font-mono ch3-buyer-tag">BUYER B // TARGET B2B ACCOUNT</span>
              <h3 className="font-display ch3-buyer-title">The bulk manufacturer</h3>
              <p>
                Slow to commit, evaluates mill capability and consistency offline, orders by the
                hundred metres. Worth far more per conversation.
              </p>
              <div className="ch3-meter-wrap">
                <div className="ch3-meter-label font-mono">
                  <span>Acquisition speed: deliberate</span>
                  <span>Order scale: wholesale</span>
                </div>
                <div className="ch3-meter-track">
                  <div className="ch3-meter-fill ch3-meter-fill--large" />
                </div>
              </div>
            </article>
          </div>
        </div>

        <ScepticMargin
          variant="banner"
          question="Fabric. Sure. Can you do the normal kind of marketing?"
          nextChapterId="chapter-4"
        />
      </div>

      <style>{`
        .ch3-subtitle {
          font-size: clamp(1.25rem, 2.2vw, 1.8rem);
          margin: 14px 0 0;
          color: var(--ink-secondary);
          max-width: 44ch;
        }
        .ch3-ledger {
          border: 1.5px solid var(--ink-primary);
          background: #FAF5E8;
        }
        .ch3-ledger-head {
          padding: 10px 16px;
          background: var(--ink-primary);
          color: var(--paper-cream);
          font-size: 0.72rem;
          letter-spacing: 0.08em;
        }
        .ch3-ledger-rows {
          display: grid;
        }
        .ch3-ledger-row {
          display: grid;
          grid-template-columns: 165px 1fr;
          gap: 14px;
          padding: 14px 16px;
          border-bottom: 1px solid var(--ink-rule);
          align-items: baseline;
          font-size: 0.94rem;
        }
        .ch3-ledger-row:last-child {
          border-bottom: none;
        }
        .ch3-num {
          font-size: 1.35rem;
          font-weight: 600;
          color: var(--ink-primary);
        }
        .ch3-spread {
          border-top: 2px solid var(--ink-primary);
          padding-top: 24px;
        }
        .ch3-spread-head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }
        .ch3-buyer-tabs {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }
        .ch3-tab {
          appearance: none;
          background: var(--paper-linen);
          border: 1px solid var(--ink-rule-strong);
          padding: 7px 14px;
          font-size: 0.74rem;
          cursor: pointer;
          color: var(--ink-primary);
        }
        .ch3-tab.is-active {
          background: var(--ink-primary);
          color: var(--paper-cream);
          border-color: var(--ink-primary);
        }
        .ch3-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .ch3-buyer-panel {
          border: 1.5px solid var(--ink-rule-strong);
          background: var(--paper-linen);
          padding: 26px;
          cursor: pointer;
          opacity: 0.65;
          transition: opacity 200ms ease, border-color 200ms ease, background-color 200ms ease;
        }
        .ch3-buyer-panel.is-focused {
          opacity: 1;
          background: #FAF5E8;
          border-color: var(--ink-primary);
        }
        .ch3-buyer-tag {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
        }
        .ch3-buyer-title {
          margin: 8px 0 10px;
          font-size: clamp(1.6rem, 2.5vw, 2.2rem);
          font-weight: 500;
        }
        .ch3-meter-wrap {
          margin-top: 20px;
        }
        .ch3-meter-label {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--ink-muted);
          margin-bottom: 6px;
        }
        .ch3-meter-track {
          height: 12px;
          background: rgba(28, 27, 25, 0.09);
          position: relative;
        }
        .ch3-meter-fill {
          height: 100%;
        }
        .ch3-meter-fill--small {
          width: 14%;
          background: var(--ink-muted);
        }
        .ch3-meter-fill--large {
          width: 92%;
          background: var(--notebook-orange);
        }
        @media (max-width: 780px) {
          .ch3-two-col,
          .ch3-ledger-row {
            grid-template-columns: 1fr;
            gap: 6px;
          }
        }
      `}</style>
    </section>
  );
};
