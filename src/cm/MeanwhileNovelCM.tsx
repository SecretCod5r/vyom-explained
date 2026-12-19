import React from 'react';

export const MeanwhileNovelCM: React.FC = () => {
  return (
    <aside
      aria-label="Personal interruption: novel in progress"
      style={{
        background: '#161923',
        color: '#F5F2EB',
        paddingBlock: 'clamp(40px, 5.5vw, 68px)',
        borderTop: '2px solid #2952FF',
        borderBottom: '2px solid #2952FF',
      }}
    >
      <div
        className="cm-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '16px',
        }}
      >
        <div style={{ maxWidth: '64ch' }}>
          <span
            style={{
              display: 'block',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.7rem',
              letterSpacing: '0.1em',
              color: '#7D98FF',
              marginBottom: '8px',
            }}
          >
            MEANWHILE // PERSONAL INTERRUPTION 01
          </span>
          <p
            style={{
              margin: 0,
              fontFamily: 'Instrument Serif, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1.45rem, 2.6vw, 2.2rem)',
              lineHeight: 1.28,
            }}
          >
            I’m writing a fantasy novel called{' '}
            <strong style={{ fontStyle: 'normal', color: '#D9FF3E' }}>
              Andrew Spears and The Blade Phantom
            </strong>
            . It isn’t finished. That’s all you’re getting for now.
          </p>
        </div>
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.74rem',
            color: '#A9A49A',
          }}
        >
          DRAFT p. — / ??
        </span>
      </div>
    </aside>
  );
};
