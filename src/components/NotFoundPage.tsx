import React from 'react';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onReturnHome }) => {
  return (
    <main
      className="editorial-container"
      style={{
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        paddingBlock: '80px',
      }}
    >
      <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)', marginBottom: '16px' }}>
        404 · Missing sheet
      </span>
      <h1
        className="font-display"
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 5.5rem)',
          lineHeight: 1.02,
          margin: '0 0 24px',
          maxWidth: '16ch',
        }}
      >
        This page does not exist.
      </h1>
      <p style={{ maxWidth: '48ch', margin: '0 0 32px', color: 'var(--ink-secondary)' }}>
        Neither did ZENSICK until May 2025.
      </p>
      <div>
        <button type="button" onClick={onReturnHome} className="btn-editorial btn-editorial--primary">
          Go back to the start ←
        </button>
      </div>
    </main>
  );
};
