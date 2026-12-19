import React from 'react';

export const MeanwhileNovel: React.FC = () => {
  return (
    <aside
      aria-label="Personal interruption: novel in progress"
      style={{
        background: 'var(--paper-slate)',
        color: '#E8E3D8',
        paddingBlock: 'clamp(42px, 6vw, 72px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div
        className="editorial-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '18px',
        }}
      >
        <div style={{ maxWidth: '64ch' }}>
          <span
            className="font-mono"
            style={{
              display: 'block',
              fontSize: '0.72rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: '#A7A094',
              marginBottom: '10px',
            }}
          >
            Meanwhile // Personal interruption 01
          </span>
          <p
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(1.35rem, 2.5vw, 2.05rem)',
              fontStyle: 'italic',
              lineHeight: 1.35,
            }}
          >
            I’m writing a fantasy novel called{' '}
            <strong style={{ fontWeight: 600, fontStyle: 'normal', color: '#F6D743' }}>
              Andrew Spears and The Blade Phantom
            </strong>
            . It isn’t finished. That’s all you’re getting for now.
          </p>
        </div>
        <span className="font-mono" style={{ fontSize: '0.74rem', color: '#8E887D' }}>
          MS p. — / ??
        </span>
      </div>
    </aside>
  );
};
