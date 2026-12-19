import React, { useState } from 'react';
import { SITE_META } from '../data/siteConfig';

interface ColdOpenProps {
  onInteract: (id: string) => void;
}

export const ColdOpen: React.FC<ColdOpenProps> = ({ onInteract }) => {
  const [wordFlipped, setWordFlipped] = useState(false);

  const toggleWord = () => {
    setWordFlipped((v) => !v);
    onInteract('cold_open_word_flip');
  };

  const scrollToOrigin = () => {
    const el = document.getElementById('chapter-1');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header id="cold-open" className="cold-open">
      <div className="editorial-container cold-open-inner">
        {/* Quiet Publication Masthead (leaves right side clear for Folded Corner) */}
        <div className="cold-open-masthead">
          <div className="masthead-left">
            <span className="masthead-title">{SITE_META.title}</span>
            <span className="masthead-sep" aria-hidden="true">/</span>
            <span className="masthead-sub font-mono">{SITE_META.subtitle}</span>
            <span className="masthead-sep" aria-hidden="true">/</span>
            <span className="masthead-ed font-mono">{SITE_META.edition}</span>
          </div>
        </div>

        {/* Central Monumental Poster */}
        <div className="cold-open-stage">
          <p className="cold-open-kicker font-mono">
            Quick experiment before you read anything.
          </p>

          <h1 className="cold-open-headline font-display">
            Can I make you forget you’re reading a{' '}
            <span className="portfolio-trap">
              <button
                type="button"
                onClick={toggleWord}
                aria-pressed={wordFlipped}
                className={`portfolio-word ${wordFlipped ? 'is-struck' : ''}`}
                title="Click to test the word"
              >
                portfolio?
              </button>
              {wordFlipped && (
                <span className="portfolio-correction font-mono" aria-live="polite">
                  ↑ experiment in attention?
                </span>
              )}
            </span>
          </h1>

          <div className="cold-open-subrow">
            <p className="cold-open-dare">Let’s find out.</p>
            <span className="cold-open-micro font-mono">
              (8 questions · 1 sceptic · 1 receipt at the end)
            </span>
          </div>
        </div>

        {/* Bottom Proof Colophon & Scroll Cue */}
        <div className="cold-open-foot">
          <p className="cold-open-proof">
            <strong>Founder of ZENSICK</strong>, since May 2025. Previously{' '}
            <strong>Head of Marketing at Veyora</strong>, June to October 2025.{' '}
            <strong>Economics at Hansraj College</strong>, University of Delhi.
          </p>

          <button
            type="button"
            onClick={scrollToOrigin}
            className="cold-open-scroll font-mono"
          >
            Keep going. It gets more specific. ↓
          </button>
        </div>
      </div>

      <style>{`
        .cold-open {
          min-height: 94svh;
          display: flex;
          flex-direction: column;
          background: var(--paper-cream);
          position: relative;
        }
        .cold-open-inner {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: 24px;
          padding-bottom: clamp(56px, 6vw, 76px);
          gap: 32px;
        }
        .cold-open-masthead {
          display: flex;
          align-items: center;
          padding-bottom: 16px;
          border-bottom: 1px solid var(--ink-rule);
          padding-right: clamp(0px, 24vw, 320px);
        }
        .masthead-left {
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 10px;
        }
        .masthead-title {
          font-family: var(--font-display);
          font-weight: 700;
          font-size: 1.05rem;
          letter-spacing: -0.01em;
        }
        .masthead-sep {
          color: var(--notebook-orange);
          font-family: var(--font-mono);
        }
        .masthead-sub,
        .masthead-ed {
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ink-muted);
        }
        .cold-open-stage {
          padding-block: clamp(20px, 5vh, 56px);
          max-width: 1180px;
        }
        .cold-open-kicker {
          margin: 0 0 22px;
          font-size: 0.84rem;
          color: var(--notebook-orange-ink);
          letter-spacing: 0.02em;
        }
        .cold-open-headline {
          margin: 0;
          font-size: clamp(2.85rem, 7.6vw, 7.8rem);
          font-weight: 500;
          line-height: 0.98;
          letter-spacing: -0.032em;
          font-variation-settings: 'opsz' 144, 'SOFT' 45, 'WONK' 1;
        }
        .portfolio-trap {
          position: relative;
          display: inline-block;
        }
        .portfolio-word {
          appearance: none;
          background: none;
          border: none;
          padding: 0 6px;
          margin: 0 -4px;
          font: inherit;
          color: inherit;
          font-style: italic;
          cursor: pointer;
          position: relative;
          background-image: linear-gradient(var(--highlighter-yellow), var(--highlighter-yellow));
          background-repeat: no-repeat;
          background-size: 100% 34%;
          background-position: 0 84%;
          transition: background-size 220ms var(--ease-editorial);
        }
        .portfolio-word:hover {
          background-size: 100% 82%;
        }
        .portfolio-word.is-struck {
          color: var(--ink-muted);
          text-decoration: line-through;
          text-decoration-color: var(--stamp-blue);
          text-decoration-thickness: 4px;
          background-size: 0% 82%;
        }
        .portfolio-correction {
          position: absolute;
          left: 4px;
          top: calc(100% + 4px);
          font-size: clamp(0.76rem, 1.05vw, 0.94rem);
          font-style: normal;
          font-weight: 500;
          letter-spacing: 0.01em;
          color: var(--stamp-blue);
          white-space: nowrap;
        }
        .cold-open-subrow {
          margin-top: clamp(24px, 3.6vw, 44px);
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 18px;
        }
        .cold-open-dare {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(1.35rem, 2.2vw, 2rem);
          font-weight: 500;
        }
        .cold-open-micro {
          font-size: 0.78rem;
          color: var(--ink-muted);
        }
        .cold-open-foot {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          padding-top: 20px;
          border-top: 1px solid var(--ink-rule);
        }
        .cold-open-proof {
          margin: 0;
          font-size: 0.96rem;
          line-height: 1.5;
          max-width: 58ch;
          color: var(--ink-secondary);
        }
        .cold-open-proof strong {
          font-weight: 600;
          color: var(--ink-primary);
        }
        .cold-open-scroll {
          appearance: none;
          background: none;
          border: 1px solid var(--ink-rule-strong);
          padding: 10px 16px;
          font-size: 0.78rem;
          color: var(--stamp-blue);
          cursor: pointer;
          transition: background-color 160ms ease, color 160ms ease;
        }
        .cold-open-scroll:hover {
          background: var(--stamp-blue);
          color: var(--paper-cream);
          border-color: var(--stamp-blue);
        }
        @media (max-width: 720px) {
          .cold-open {
            min-height: 86svh;
          }
          .cold-open-masthead {
            padding-right: 0;
          }
        }
      `}</style>
    </header>
  );
};
