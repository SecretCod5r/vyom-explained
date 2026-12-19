import React from 'react';

interface ScepticMarginProps {
  question: string;
  context?: string;
  variant?: 'margin' | 'banner' | 'challenge';
  nextChapterId?: string;
}

export const ScepticMargin: React.FC<ScepticMarginProps> = ({
  question,
  context,
  variant = 'margin',
  nextChapterId,
}) => {
  const jump = () => {
    if (!nextChapterId) return;
    const el = document.getElementById(nextChapterId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (variant === 'banner') {
    return (
      <div
        className="sceptic-banner"
        style={{
          marginTop: 'clamp(40px, 5vw, 64px)',
          paddingTop: '24px',
          borderTop: '1px dashed var(--stamp-blue)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        <div>
          <span className="sceptic-tag">The sceptic, interrupting</span>
          <p
            className="sceptic-quote"
            style={{ fontSize: 'clamp(1.25rem, 2vw, 1.65rem)' }}
          >
            “{question}”
          </p>
        </div>
        {nextChapterId && (
          <button
            type="button"
            onClick={jump}
            className="btn-editorial"
            style={{
              borderColor: 'var(--stamp-blue)',
              color: 'var(--stamp-blue)',
              padding: '7px 14px',
              fontSize: '0.76rem',
            }}
          >
            Answer this ↓
          </button>
        )}
      </div>
    );
  }

  if (variant === 'challenge') {
    return (
      <aside
        aria-label="Sceptic challenge"
        style={{
          border: '1.5px solid var(--stamp-blue)',
          padding: '14px 18px',
          background: 'rgba(34, 56, 156, 0.04)',
        }}
      >
        <span className="sceptic-tag">Sceptic’s objection</span>
        <p className="sceptic-quote">“{question}”</p>
        {context && (
          <p
            style={{
              margin: '8px 0 0',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.74rem',
              color: 'var(--ink-muted)',
              lineHeight: 1.45,
            }}
          >
            {context}
          </p>
        )}
      </aside>
    );
  }

  return (
    <aside className="sceptic-box" aria-label="Margin sceptic">
      <span className="sceptic-tag">Margin · the sceptic</span>
      <p className="sceptic-quote">“{question}”</p>
      {nextChapterId && (
        <button
          type="button"
          onClick={jump}
          style={{
            marginTop: '10px',
            background: 'none',
            border: 'none',
            padding: 0,
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            color: 'var(--stamp-blue)',
            cursor: 'pointer',
            textDecoration: 'underline',
            textUnderlineOffset: '3px',
          }}
        >
          Go to answer ↓
        </button>
      )}
    </aside>
  );
};
