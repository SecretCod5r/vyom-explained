import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { ScepticMargin } from '../components/ScepticMargin';

interface Chapter2Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter2Zensick: React.FC<Chapter2Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [papaRevealed, setPapaRevealed] = useState(false);

  const revealPapa = () => {
    setPapaRevealed((v) => !v);
    onInteract('ch2_papa_quote');
  };

  return (
    <section
      id="chapter-2"
      className="chapter-band"
      style={{ background: 'var(--paper-linen)' }}
      aria-labelledby="ch2-heading"
    >
      <div className="editorial-container">
        <div className="grid-12" style={{ marginBottom: '36px' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 9' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                02 // What I actually do
              </span>
              <span className="eyebrow">Asked by: Papa. This one is real.</span>
            </div>
            <h2 id="ch2-heading" className="chapter-question">
              So, what exactly do you do?
            </h2>
          </div>
        </div>

        {/* Papa's Real Question Block */}
        <div className="grid-12" style={{ marginBottom: '48px', alignItems: 'start' }}>
          <div className="col-span-full-mobile ch2-papa-card" style={{ gridColumn: '1 / 7' }}>
            <span className="font-mono ch2-papa-label">THE ORIGINAL QUESTION (AT HOME)</span>
            <blockquote className="font-display ch2-papa-quote">
              “Kya karta rehta hai pura din laptop pe?”
            </blockquote>

            <button
              type="button"
              onClick={revealPapa}
              aria-expanded={papaRevealed}
              className="btn-editorial"
              style={{ fontSize: '0.76rem', padding: '7px 14px' }}
            >
              {papaRevealed ? 'Hide translation' : 'Translate from Hindi'}
            </button>

            {papaRevealed && (
              <p className="ch2-papa-trans">
                “What do you keep doing on that laptop all day?” — For months, I used to brush it
                off with a one-liner. Here is the actual answer.
              </p>
            )}
          </div>

          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '7 / 13' }}>
            <p>
              <strong className="font-display" style={{ fontSize: '1.3rem' }}>
                ZENSICK
              </strong>{' '}
              is an integrated marketing business incubated under{' '}
              <span className="hl-mark">MHCIIE at Hansraj College</span>. We have worked across B2B,
              D2C and SaaS businesses on growth strategy, customer acquisition, creative direction
              and marketing analytics.
            </p>
            <p>
              <HighlightableSentence
                id="ch2-unphotogenic"
                chapter="Chapter 2: What I actually do"
                plainText="I assumed winning clients would be the hard part. It was a hard part. The rest was clients, deadlines, hiring, operations, and the distance between having a sharp strategy and getting it shipped."
                isHighlighted={isHighlighted('ch2-unphotogenic')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I assumed winning clients would be the hard part. It was a hard part. The rest was
                clients, deadlines, hiring, operations, and the distance between having a sharp
                strategy and getting it shipped.
              </HighlightableSentence>
            </p>
          </div>
        </div>

        {/* Working Desk Collage + Pencil Callback */}
        <div className="grid-12" style={{ alignItems: 'center' }}>
          <figure
            className="artefact-frame col-span-full-mobile"
            style={{ gridColumn: '1 / 6', transform: 'rotate(0.9deg)', margin: 0 }}
          >
            <div className="artefact-tape" aria-hidden="true" />
            <img
              src="/assets/zensick-os-desk.jpg"
              alt="ZENSICK OS workspace open on a laptop next to iced coffee, showing tasks and outreach tracking"
              loading="lazy"
              width={1024}
              height={576}
            />
            <figcaption className="artefact-caption">
              Exhibit 2A — ZENSICK OS in Notion: task queues, client workflows, and outreach
              tracking.
            </figcaption>
          </figure>

          <figure
            className="artefact-frame col-span-full-mobile"
            style={{ gridColumn: '6 / 10', transform: 'rotate(-1.2deg)', margin: 0 }}
          >
            <div className="artefact-tape" aria-hidden="true" />
            <img
              src="/assets/notebook-zensick-skit.jpg"
              alt="Vyom's orange notebook with red ribbon open to handwritten ZENSICK content script ideas for Sarojini Market"
              loading="lazy"
              width={576}
              height={1024}
              style={{ maxHeight: '380px', objectFit: 'cover', objectPosition: 'top' }}
            />
            <figcaption className="artefact-caption">
              Exhibit 2B — Real handwriting from my orange notebook: drafting a ZENSICK content
              skit in Sarojini Market.
            </figcaption>
          </figure>

          <div
            className="col-span-full-mobile"
            style={{ gridColumn: '10 / 13', display: 'grid', gap: '20px' }}
          >
            <div className="ch2-pencil-note">
              <span className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                MARGIN NOTE // PENCIL
              </span>
              <p className="font-note" style={{ margin: '4px 0 0', fontSize: '1.5rem', lineHeight: 1.15 }}>
                (Ask me about the leads. Later.)
              </p>
            </div>

            <ScepticMargin
              question="Okay. But has anyone actually paid you?"
              nextChapterId="chapter-3"
            />
          </div>
        </div>
      </div>

      <style>{`
        .ch2-papa-card {
          background: var(--paper-cream);
          border: 1.5px solid var(--ink-primary);
          padding: 24px 26px;
        }
        .ch2-papa-label {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
          margin-bottom: 10px;
        }
        .ch2-papa-quote {
          margin: 0 0 18px;
          font-size: clamp(1.5rem, 2.5vw, 2.1rem);
          line-height: 1.2;
          font-style: italic;
        }
        .ch2-papa-trans {
          margin: 14px 0 0;
          padding-top: 12px;
          border-top: 1px solid var(--ink-rule);
          font-size: 0.98rem;
          color: var(--ink-secondary);
        }
        .ch2-pencil-note {
          border-left: 2px dashed var(--ink-muted);
          padding: 8px 14px;
          color: var(--ink-secondary);
        }
      `}</style>
    </section>
  );
};
