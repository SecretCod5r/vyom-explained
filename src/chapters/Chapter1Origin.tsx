import React from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { ScepticMargin } from '../components/ScepticMargin';

interface Chapter1Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
}

export const Chapter1Origin: React.FC<Chapter1Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
}) => {
  return (
    <section
      id="chapter-1"
      className="chapter-band"
      aria-labelledby="ch1-heading"
    >
      <div className="editorial-container">
        {/* Chapter Question Header */}
        <div className="grid-12" style={{ marginBottom: 'clamp(28px, 4vw, 52px)' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 10' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                01 // The origin
              </span>
              <span className="eyebrow">Asked by: nobody. I made it up.</span>
            </div>
            <h2 id="ch1-heading" className="chapter-question">
              What happens when an economics student gets a little too interested in marketing?
            </h2>
          </div>
          <div
            className="col-span-full-mobile"
            style={{ gridColumn: '10 / 13', alignSelf: 'end' }}
          >
            <p
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(1.2rem, 1.8vw, 1.55rem)',
                fontStyle: 'italic',
                color: 'var(--ink-secondary)',
              }}
            >
              Things escalate.
            </p>
          </div>
        </div>

        {/* Split-Axis Essay Composition */}
        <div className="grid-12" style={{ alignItems: 'start' }}>
          {/* Cols 1-2: Chronology / Equation Rail */}
          <div className="col-span-full-mobile ch1-rail font-mono" style={{ gridColumn: '1 / 3' }}>
            <div className="ch1-rail-item">
              <span className="ch1-rail-label">START</span>
              <span>CUET prep</span>
            </div>
            <div className="ch1-rail-item">
              <span className="ch1-rail-label">SPARK</span>
              <span>Econometrics: Y = f(X) + ε</span>
            </div>
            <div className="ch1-rail-item">
              <span className="ch1-rail-label">MAY 2025</span>
              <span>ZENSICK founded</span>
            </div>
            <div className="ch1-rail-item">
              <span className="ch1-rail-label">DEGREE</span>
              <span>B.A. (Hons.) Economics, Hansraj</span>
            </div>
          </div>

          {/* Cols 3-7: Long-form Story */}
          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '3 / 8' }}>
            <p>
              I study Economics at Hansraj College, University of Delhi. During my CUET
              preparation, I stumbled across econometrics: the idea of taking historical data,
              spotting the patterns buried inside it, and using them to predict what might happen
              next.
            </p>
            <p>
              <HighlightableSentence
                id="ch1-econometrics"
                chapter="Chapter 1: The origin"
                plainText="I wondered what would happen if you pointed that same way of thinking at marketing, where half the room still guesses on instinct."
                isHighlighted={isHighlighted('ch1-econometrics')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I wondered what would happen if you pointed that same way of thinking at marketing,
                where half the room still guesses on instinct.
              </HighlightableSentence>
            </p>
            <p>
              So in <span className="hl-mark">May 2025</span>, instead of applying for a standard
              summer internship like a sensible undergraduate, I founded ZENSICK.
            </p>
            <p>
              The early weeks had none of the glamour people post about afterwards. It was my first
              time building anything commercial, so I figured things out as they arrived: teaching
              myself marketing analytics, conversion tracking, data workflows, client proposals and
              basic business operations from wherever I could find reliable answers.
            </p>
          </div>

          {/* Cols 8-12: Real Desk Photo + Margin Sceptic */}
          <div className="col-span-full-mobile ch1-right" style={{ gridColumn: '8 / 13' }}>
            <figure
              className="artefact-frame"
              style={{ transform: 'rotate(-1.3deg)', margin: '0 0 28px' }}
            >
              <div className="artefact-tape" aria-hidden="true" />
              <img
                src="/assets/desk-night.jpg"
                alt="Vyom's desk at night with a ZENSICK presentation open on a laptop under a ring desk lamp"
                loading="lazy"
                width={1024}
                height={577}
              />
              <figcaption className="artefact-caption">
                Exhibit 1A — Late desk session working on early ZENSICK material. Real photo,
                unpolished lighting kept intact.
              </figcaption>
            </figure>

            <ScepticMargin
              question="Right. But what do you actually do all day?"
              nextChapterId="chapter-2"
            />
          </div>
        </div>
      </div>

      <style>{`
        .ch1-rail {
          display: grid;
          gap: 14px;
          padding-top: 6px;
          border-top: 2px solid var(--notebook-orange);
        }
        .ch1-rail-item {
          display: grid;
          gap: 2px;
          font-size: 0.76rem;
          color: var(--ink-secondary);
          padding-bottom: 10px;
          border-bottom: 1px solid var(--ink-rule);
        }
        .ch1-rail-label {
          font-size: 0.66rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
        }
        @media (max-width: 960px) {
          .ch1-rail {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
      `}</style>
    </section>
  );
};
