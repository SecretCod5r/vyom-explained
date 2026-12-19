import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter4CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

const STEPS = [
  {
    code: '01',
    name: 'Ad Click',
    q: 'Did the hook earn real curiosity or cheap curiosity?',
    note: 'A skincare customer decides alone, in seconds, on a phone. No one calls a sales rep.',
  },
  {
    code: '02',
    name: 'Mobile Landing Page',
    q: 'Does the first screen match the promise?',
    note: 'Built dedicated campaign and festive landing pages rather than dropping traffic onto a generic store grid.',
  },
  {
    code: '03',
    name: 'Product Proof',
    q: 'Why trust this brand with your face?',
    note: 'Highlighted differentiated ingredients and clear reasons to choose the product over cheaper incumbents.',
  },
  {
    code: '04',
    name: 'Checkout & Tracking',
    q: 'Where is purchase intent stalling?',
    note: 'Audited conversion tracking and checkout drop-offs so paid strategy had clean feedback.',
  },
];

export const Chapter4SkincareCM: React.FC<Chapter4CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [stepIdx, setStepIdx] = useState(0);

  const pickStep = (i: number) => {
    setStepIdx(i);
    onInteract(`cm4_step_${i + 1}`);
  };

  return (
    <section id="chapter-4" className="cm-band cm4-root" aria-labelledby="cm4-heading">
      <div className="cm-container">
        <div className="cm4-head">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag" style={{ color: 'var(--cm-acid)' }}>
                04 // THE SKINCARE PROBLEM · XY ESSENTIALS
              </span>
              <span className="cm-asked">Asked by: the sceptic</span>
            </div>
            <h2 id="cm4-heading" className="cm-q">
              Why aren’t they buying?
            </h2>
          </div>

          <div className="cm4-roas">
            <div className="cm4-roas-num">3.2x*</div>
            <div className="cm4-roas-sub">
              PAID CAMPAIGN ROAS (XY ESSENTIALS)
              <span>Team-led execution; I owned strategy, pages &amp; tracking</span>
            </div>
          </div>
        </div>

        <div className="cm4-grid">
          <div className="cm4-copy">
            <p>
              A D2C skincare buyer is the exact opposite of a bulk fabric buyer. Nobody calls a
              mill. Someone is sitting alone with a phone, deciding in a few seconds whether to trust
              a brand with their skin.
            </p>
            <p>
              <HighlightableSentence
                id="cm4-role"
                chapter="Chapter 4: The skincare problem"
                plainText="I didn't sit there building every ad myself. My part was figuring out what we should do, why we should do it, and whether it was actually working. Our performance marketing team handled the ads."
                isHighlighted={isHighlighted('cm4-role')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I didn’t sit there building every ad myself. My part was figuring out what we should
                do, why we should do it, and whether it was actually working. Our performance
                marketing team handled the ads.
              </HighlightableSentence>
            </p>
            <p style={{ color: 'var(--cm-muted)' }}>
              The 3.2x* came as a team. The part I actually enjoyed was tracing the clicks backwards
              to see why people were hesitating before checkout.
            </p>
          </div>

          {/* Interactive Mobile Funnel Investigation */}
          <div className="cm4-funnel">
            <div className="cm4-funnel-bar">
              <span>MOBILE CONVERSION INVESTIGATION</span>
              <span>CONCEPTUAL FLOW</span>
            </div>
            <div className="cm4-tabs" role="tablist" aria-label="Skincare funnel stages">
              {STEPS.map((s, i) => (
                <button
                  key={s.code}
                  type="button"
                  role="tab"
                  aria-selected={stepIdx === i}
                  onClick={() => pickStep(i)}
                  className={`cm4-tab ${stepIdx === i ? 'is-active' : ''}`}
                >
                  <span>{s.code}</span>
                  <strong>{s.name}</strong>
                </button>
              ))}
            </div>
            <div className="cm4-detail">
              <span className="cm4-detail-tag">STAGE {STEPS[stepIdx].code}</span>
              <h3>{STEPS[stepIdx].q}</h3>
              <p>{STEPS[stepIdx].note}</p>
            </div>
          </div>
        </div>

        <div className="cm-sceptic-bar">
          <div>
            <span className="cm-sceptic-label">The sceptic, raising an eyebrow</span>
            <p className="cm-sceptic-line">“Those numbers look good. What did you get wrong?”</p>
          </div>
          <a href="#chapter-5" className="cm-btn cm-btn--acid">
            Open the red pen audit ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm4-root {
          background: #09090C;
          border-top: none;
        }
        .cm4-head {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          margin-bottom: 42px;
        }
        .cm4-roas {
          border-left: 3px solid var(--cm-acid);
          padding-left: 20px;
        }
        .cm4-roas-num {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(3.2rem, 5.5vw, 5.2rem);
          line-height: 0.9;
          color: var(--cm-acid);
        }
        .cm4-roas-sub {
          margin-top: 8px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.06em;
          display: grid;
          gap: 2px;
        }
        .cm4-roas-sub span {
          color: var(--cm-muted);
        }
        .cm4-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(24px, 4vw, 52px);
          align-items: start;
        }
        .cm4-copy p {
          margin-top: 0;
          color: #E5E0D5;
        }
        .cm4-funnel {
          border: 1px solid rgba(245, 242, 235, 0.22);
          background: #111318;
        }
        .cm4-funnel-bar {
          display: flex;
          justify-content: space-between;
          padding: 10px 16px;
          border-bottom: 1px solid var(--cm-rule);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: var(--cm-muted);
        }
        .cm4-tabs {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-bottom: 1px solid var(--cm-rule);
        }
        .cm4-tab {
          appearance: none;
          background: transparent;
          border: none;
          border-right: 1px solid var(--cm-rule);
          padding: 13px 10px;
          text-align: left;
          color: var(--cm-muted);
          cursor: pointer;
          display: grid;
          gap: 3px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
        }
        .cm4-tab:last-child { border-right: none; }
        .cm4-tab.is-active {
          background: var(--cm-acid);
          color: #09090C;
        }
        .cm4-tab strong {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.85rem;
        }
        .cm4-detail {
          padding: 24px 22px;
        }
        .cm4-detail-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--cm-acid);
        }
        .cm4-detail h3 {
          margin: 6px 0 10px;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(1.5rem, 2.3vw, 2.05rem);
          font-weight: 400;
        }
        .cm4-detail p {
          margin: 0;
          color: #CCC7BC;
        }
        @media (max-width: 900px) {
          .cm4-grid { grid-template-columns: 1fr; }
          .cm4-tabs { grid-template-columns: 1fr 1fr; }
          .cm4-tab { border-bottom: 1px solid var(--cm-rule); }
        }
      `}</style>
    </section>
  );
};
