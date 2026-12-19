import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter5CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter5RedPenCM: React.FC<Chapter5CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [marksVisible, setMarksVisible] = useState(true);

  const toggleMarks = () => {
    setMarksVisible((v) => !v);
    onInteract('cm5_redpen_toggle');
  };

  return (
    <section id="chapter-5" className="cm-band cm5-root" aria-labelledby="cm5-heading">
      <div className="cm-container">
        <div className="cm5-top">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm5-tag">05 // THE RED PEN AUDIT</span>
              <span className="cm-asked">Asked by: the sceptic</span>
            </div>
            <h2 id="cm5-heading" className="cm-q">
              What did you get wrong?
            </h2>
          </div>

          <button
            type="button"
            onClick={toggleMarks}
            aria-pressed={marksVisible}
            className="cm5-toggle"
          >
            {marksVisible ? 'Red pen marks: on' : 'Show red pen marks'}
          </button>
        </div>

        {/* Concise Errata Strip (Quarantined Correction Red — proportional, not screaming) */}
        <div className="cm5-errata-strip">
          <div className="cm5-errata-item">
            <span className="cm5-ref">XY ESSENTIALS // 3.2x* ROAS</span>
            <span className={`cm5-note ${marksVisible ? 'is-on' : ''}`}>
              Team result. Strategy was mine; ad execution was our performance team’s.
            </span>
          </div>
          <div className="cm5-errata-item">
            <span className="cm5-ref">TANISH CREATION // ₹30 LAKH* BULK ORDER</span>
            <span className={`cm5-note ${marksVisible ? 'is-on' : ''}`}>
              Client-reported during the engagement. Not independently attributed to ads.
            </span>
          </div>
          <div className="cm5-errata-item">
            <span className="cm5-ref">TANISH CREATION // 0 → 1,300+* FOLLOWERS</span>
            <span className={`cm5-note ${marksVisible ? 'is-on' : ''}`}>
              Visibility rose faster than buyer qualification.
            </span>
          </div>
        </div>

        {/* The Real Story: Lead Quantity vs Lead Quality */}
        <div className="cm5-grid">
          <div className="cm5-story">
            <h3>Back to the leads.</h3>
            <p>
              Early on at Tanish Creation, wholesale enquiries started landing, and for a short
              while it felt like we had cracked B2B textiles. Then the mix shifted.
            </p>
            <p>
              <HighlightableSentence
                id="cm5-leads"
                chapter="Chapter 5: What did you get wrong?"
                plainText="Enquiries started coming heavily from small boutique owners rather than the bulk buyers the business actually needed. Leads went up. Commercial value did not."
                isHighlighted={isHighlighted('cm5-leads')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                Enquiries started coming heavily from small boutique owners rather than the bulk
                buyers the business actually needed. Leads went up. Commercial value did not.
              </HighlightableSentence>
            </p>
            <p>
              Looking under the hood, our seed targeting inputs, interest drift and ad copy weren’t
              filtering small retail buyers hard enough. We told Tanish straight away it was on our
              end—no excuses—and went to work tightening copy, excluding boutique audiences and
              auditing which ads were pulling the wrong intent.
            </p>
          </div>

          <aside className="cm5-admissions">
            <span className="cm5-tag">TWO SMALLER ADMISSIONS</span>
            <ul>
              <li>
                <strong>Managing people is not scheduling.</strong>
                <p>
                  I underestimated how much time goes into aligning a team early so messy
                  assumptions don’t reach a client.
                </p>
              </li>
              <li>
                <strong>Knowing what good looks like isn’t shipping it.</strong>
                <p>
                  Writing a clean diagnosis in a notebook is easy. Getting every ad, page and pixel
                  to match it takes discipline.
                </p>
              </li>
            </ul>
            <p className="cm5-end">No tidy lesson. Sometimes a mistake is just a mistake.</p>
          </aside>
        </div>

        <div className="cm-sceptic-bar">
          <div>
            <span className="cm-sceptic-label">The sceptic, checking the clock</span>
            <p className="cm-sceptic-line">“Anything else, or is that the highlight reel?”</p>
          </div>
          <a href="#chapter-6" className="cm-btn">
            Open the archive drawers ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm5-root {
          background: #111318;
          border-top: 2px solid var(--cm-red);
        }
        .cm5-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          margin-bottom: 32px;
        }
        .cm5-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.09em;
          color: var(--cm-red);
          font-weight: 700;
        }
        .cm5-toggle {
          appearance: none;
          background: transparent;
          border: 1px solid var(--cm-red);
          color: var(--cm-red);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          padding: 8px 14px;
          cursor: pointer;
        }
        .cm5-toggle:hover {
          background: var(--cm-red);
          color: #09090C;
        }
        .cm5-errata-strip {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          margin-bottom: 42px;
        }
        .cm5-errata-item {
          border: 1px solid rgba(255, 59, 48, 0.35);
          background: rgba(255, 59, 48, 0.05);
          padding: 16px 18px;
          display: grid;
          gap: 8px;
        }
        .cm5-ref {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--cm-bone);
          letter-spacing: 0.06em;
        }
        .cm5-note {
          font-family: 'Caveat', cursive;
          font-size: 1.42rem;
          line-height: 1.15;
          color: var(--cm-red);
          opacity: 0.25;
          transition: opacity 220ms ease;
        }
        .cm5-note.is-on {
          opacity: 1;
        }
        .cm5-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(24px, 4vw, 52px);
          align-items: start;
        }
        .cm5-story h3 {
          margin: 0 0 14px;
          font-family: 'Instrument Serif', serif;
          font-size: 2rem;
          font-weight: 400;
        }
        .cm5-story p {
          margin-top: 0;
          color: #DFDBD2;
        }
        .cm5-admissions {
          border-left: 2px solid var(--cm-red);
          padding-left: 22px;
        }
        .cm5-admissions ul {
          list-style: none;
          margin: 14px 0 0;
          padding: 0;
          display: grid;
          gap: 18px;
        }
        .cm5-admissions p {
          margin: 4px 0 0;
          font-size: 0.94rem;
          color: var(--cm-muted);
        }
        .cm5-end {
          margin-top: 20px !important;
          padding-top: 14px;
          border-top: 1px solid var(--cm-rule);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem !important;
        }
        @media (max-width: 900px) {
          .cm5-errata-strip,
          .cm5-grid {
            grid-template-columns: 1fr;
          }
          .cm5-admissions {
            border-left: none;
            border-top: 2px solid var(--cm-red);
            padding-left: 0;
            padding-top: 20px;
          }
        }
      `}</style>
    </section>
  );
};
