import React, { useState } from 'react';
import { CHAPTERS } from '../data/siteConfig';

interface QuestionsNavigatorProps {
  reachedCount: number;
  totalQuestions: number;
  reachedChapters: string[];
  currentChapterId: string;
  highlighterMode: boolean;
  onToggleHighlighter: () => void;
  highlightCount: number;
}

export const QuestionsNavigator: React.FC<QuestionsNavigatorProps> = ({
  reachedCount,
  totalQuestions,
  reachedChapters,
  currentChapterId,
  highlighterMode,
  onToggleHighlighter,
  highlightCount,
}) => {
  const [open, setOpen] = useState(false);

  const jumpTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="qnav-root no-print">
      <div className="qnav-controls">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="questions-drawer"
          className="qnav-trigger"
        >
          <span className="qnav-dot" aria-hidden="true" />
          <span className="qnav-desktop-label">
            Questions reached: {reachedCount} of {totalQuestions}
          </span>
          <span className="qnav-mobile-label">
            Questions ({reachedCount}/{totalQuestions})
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleHighlighter}
          aria-pressed={highlighterMode}
          className={`qnav-hl-btn ${highlighterMode ? 'is-active' : ''}`}
          title="Turn on yellow highlighter to mark lines for your email"
        >
          <span className="qnav-hl-swatch" aria-hidden="true" />
          <span className="qnav-hl-text-desktop">
            {highlighterMode ? 'Highlighter on' : 'Highlight'}
          </span>
          <span className="qnav-hl-text-mobile">
            {highlighterMode ? 'On' : 'HL'}
          </span>
          {highlightCount > 0 && <span className="qnav-hl-count">({highlightCount})</span>}
        </button>
      </div>

      {open && (
        <nav
          id="questions-drawer"
          aria-label="Skip to a question"
          className="qnav-drawer"
        >
          <div className="qnav-drawer-head">
            <span className="eyebrow">Skip to the question you came for</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              style={{
                background: 'none',
                border: 'none',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
                cursor: 'pointer',
                color: 'var(--ink-primary)',
              }}
            >
              Close ×
            </button>
          </div>
          <ol className="qnav-list">
            {CHAPTERS.map((ch) => {
              const reached = reachedChapters.includes(ch.id);
              const active = currentChapterId === ch.id;
              return (
                <li key={ch.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(ch.id)}
                    className={`qnav-item ${active ? 'is-current' : ''}`}
                  >
                    <span className="qnav-num font-mono">
                      {ch.number}
                      {reached ? ' ✓' : ''}
                    </span>
                    <span className="qnav-q">{ch.question}</span>
                    <span className="qnav-asked font-mono">{ch.askedBy}</span>
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => jumpTo('ending-receipt')}
                className="qnav-item"
              >
                <span className="qnav-num font-mono">END</span>
                <span className="qnav-q">Well? Did it work? (+ Attention Receipt)</span>
              </button>
            </li>
          </ol>
        </nav>
      )}

      <style>{`
        .qnav-root {
          position: fixed;
          bottom: 18px;
          right: 24px;
          z-index: 82;
        }
        .qnav-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .qnav-trigger,
        .qnav-hl-btn {
          appearance: none;
          background: var(--paper-cream);
          color: var(--ink-primary);
          border: 1.5px solid var(--ink-primary);
          font-family: var(--font-mono);
          font-size: 0.76rem;
          padding: 9px 14px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          box-shadow: 0 3px 12px rgba(28, 27, 25, 0.12);
        }
        .qnav-trigger:hover,
        .qnav-hl-btn:hover {
          background: var(--paper-linen);
        }
        .qnav-hl-btn.is-active {
          background: var(--highlighter-yellow);
          border-color: var(--ink-primary);
        }
        .qnav-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--notebook-orange);
        }
        .qnav-hl-swatch {
          width: 10px;
          height: 10px;
          background: var(--highlighter-yellow);
          border: 1px solid var(--ink-primary);
        }
        .qnav-mobile-label,
        .qnav-hl-text-mobile {
          display: none;
        }
        .qnav-drawer {
          position: absolute;
          bottom: calc(100% + 10px);
          right: 0;
          width: min(460px, calc(100vw - 44px));
          max-height: 70vh;
          overflow-y: auto;
          background: var(--paper-cream);
          border: 1.5px solid var(--ink-primary);
          box-shadow: 4px 8px 24px rgba(28, 27, 25, 0.18);
          padding: 16px;
        }
        .qnav-drawer-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--ink-rule);
          margin-bottom: 8px;
        }
        .qnav-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 4px;
        }
        .qnav-item {
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          border-left: 2.5px solid transparent;
          padding: 8px 10px;
          cursor: pointer;
          display: grid;
          gap: 2px;
          color: var(--ink-primary);
        }
        .qnav-item:hover {
          background: var(--paper-linen);
        }
        .qnav-item.is-current {
          border-left-color: var(--notebook-orange);
          background: var(--paper-linen);
        }
        .qnav-num {
          font-size: 0.7rem;
          color: var(--notebook-orange-ink);
        }
        .qnav-q {
          font-family: var(--font-display);
          font-size: 0.96rem;
          line-height: 1.25;
        }
        .qnav-asked {
          font-size: 0.68rem;
          color: var(--ink-muted);
        }
        @media (max-width: 720px) {
          .qnav-root {
            bottom: 12px;
            left: 12px;
            right: auto;
          }
          .qnav-drawer {
            left: 0;
            right: auto;
          }
          .qnav-desktop-label,
          .qnav-hl-text-desktop {
            display: none;
          }
          .qnav-mobile-label,
          .qnav-hl-text-mobile {
            display: inline;
          }
          .qnav-trigger,
          .qnav-hl-btn {
            padding: 9px 10px;
            font-size: 0.72rem;
            gap: 6px;
          }
        }
      `}</style>
    </div>
  );
};
