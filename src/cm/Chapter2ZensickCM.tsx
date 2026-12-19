import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter2CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter2ZensickCM: React.FC<Chapter2CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [translated, setTranslated] = useState(false);

  const toggleTranslate = () => {
    setTranslated((v) => !v);
    onInteract('cm2_papa_translate');
  };

  return (
    <section id="chapter-2" className="cm-band cm2-root" aria-labelledby="cm2-heading">
      <div className="cm-container">
        <div className="cm2-top">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag">02 // WHAT I ACTUALLY DO</span>
              <span className="cm-asked">Asked by: Papa. Repeatedly.</span>
            </div>
            <h2 id="cm2-heading" className="cm-q">
              So, what exactly do you do?
            </h2>
          </div>

          <div className="cm2-papa-box">
            <span className="cm2-papa-tag">ACTUAL LINE AT HOME</span>
            <blockquote>“Kya karta rehta hai pura din laptop pe?”</blockquote>
            <button
              type="button"
              onClick={toggleTranslate}
              aria-expanded={translated}
              className="cm-btn"
              style={{ padding: '7px 14px', fontSize: '0.72rem' }}
            >
              {translated ? 'Hide translation' : 'Translate for recruiters'}
            </button>
            {translated && (
              <p className="cm2-papa-sub">
                “What do you keep doing on that laptop all day?” — I used to brush it off. Here is
                what the laptop actually contains.
              </p>
            )}
          </div>
        </div>

        <div className="cm2-grid">
          <div className="cm2-copy">
            <p className="cm2-lead">
              <strong>ZENSICK</strong> is an integrated marketing business incubated under{' '}
              <span style={{ color: 'var(--cm-acid)' }}>MHCIIE at Hansraj College</span>. We work
              across B2B, D2C and SaaS on growth strategy, customer acquisition, creative direction
              and marketing analytics.
            </p>
            <p>
              <HighlightableSentence
                id="cm2-reality"
                chapter="Chapter 2: What I actually do"
                plainText="I thought winning clients would be the hard part. It was. Then I met deadlines, hiring, client reviews, and the gap between a clever slide deck and getting work shipped."
                isHighlighted={isHighlighted('cm2-reality')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I thought winning clients would be the hard part. It was. Then I met deadlines,
                hiring, client reviews, and the gap between a clever slide deck and getting work
                shipped.
              </HighlightableSentence>
            </p>
            <div className="cm2-callback">
              (Ask me about the leads. Later.)
            </div>
          </div>

          <div className="cm2-photos">
            <figure className="cm2-fig cm2-fig-a">
              <img
                src="/assets/zensick-cafe.jpg"
                alt="Vyom working in a cafe on ZENSICK website positioning"
                loading="lazy"
              />
              <figcaption>CAFE DESK // “WE DON’T GUESS. WE PREDICT.”</figcaption>
            </figure>
            <figure className="cm2-fig cm2-fig-b">
              <img
                src="/assets/notebook-zensick-skit.jpg"
                alt="Real handwritten ZENSICK Sarojini Market content skit notes in orange notebook"
                loading="lazy"
              />
              <figcaption>REAL NOTEBOOK // SAROJINI SKIT DRAFT</figcaption>
            </figure>
          </div>
        </div>

        <div className="cm-sceptic-bar">
          <div>
            <span className="cm-sceptic-label">The sceptic, unimpressed</span>
            <p className="cm-sceptic-line">“Okay. Has anyone actually paid you?”</p>
          </div>
          <a href="#chapter-3" className="cm-btn cm-btn--acid">
            Show me the clients ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm2-root {
          background: #111318;
        }
        .cm2-top {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: clamp(24px, 4vw, 56px);
          align-items: start;
          margin-bottom: 44px;
        }
        .cm2-papa-box {
          background: #181B22;
          border: 1px solid rgba(245, 242, 235, 0.22);
          border-top: 3px solid var(--cm-tangerine);
          padding: 22px 24px;
        }
        .cm2-papa-tag {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.09em;
          color: var(--cm-tangerine);
          margin-bottom: 8px;
        }
        .cm2-papa-box blockquote {
          margin: 0 0 16px;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(1.5rem, 2.4vw, 2.15rem);
          line-height: 1.15;
          color: var(--cm-bone);
        }
        .cm2-papa-sub {
          margin: 14px 0 0;
          padding-top: 12px;
          border-top: 1px solid var(--cm-rule);
          font-size: 0.94rem;
          color: var(--cm-muted);
        }
        .cm2-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: clamp(24px, 4vw, 52px);
          align-items: center;
        }
        .cm2-lead {
          font-size: clamp(1.12rem, 1.45vw, 1.32rem);
          margin-top: 0;
        }
        .cm2-copy p {
          color: #DDD8CE;
        }
        .cm2-callback {
          margin-top: 18px;
          font-family: 'Caveat', cursive;
          font-size: 1.6rem;
          color: var(--cm-cobalt-light);
        }
        .cm2-photos {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 16px;
          align-items: end;
        }
        .cm2-fig {
          margin: 0;
          background: #F5F2EB;
          color: #09090C;
          padding: 7px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.66rem;
        }
        .cm2-fig img {
          width: 100%;
          height: 240px;
          object-fit: cover;
          display: block;
          margin-bottom: 6px;
        }
        .cm2-fig-b img {
          object-position: top;
        }
        .cm2-fig-a { transform: rotate(-1.2deg); }
        .cm2-fig-b { transform: rotate(1.4deg); }
        @media (max-width: 900px) {
          .cm2-top,
          .cm2-grid,
          .cm2-photos {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};
