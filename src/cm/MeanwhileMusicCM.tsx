import React, { useState } from 'react';
import { SITE_META } from '../data/siteConfig';

interface MeanwhileMusicCMProps {
  onInteract: (id: string) => void;
}

export const MeanwhileMusicCM: React.FC<MeanwhileMusicCMProps> = ({ onInteract }) => {
  const [open, setOpen] = useState(false);

  const toggle = () => {
    setOpen((v) => !v);
    onInteract('cm_spotify_interlude');
  };

  return (
    <aside
      aria-label="Personal interruption: guitar and Spotify track"
      style={{
        background: '#171513',
        borderTop: '1px solid rgba(255, 77, 26, 0.35)',
        borderBottom: '1px solid rgba(255, 77, 26, 0.35)',
        paddingBlock: 'clamp(36px, 5vw, 56px)',
      }}
    >
      <div className="cm-container cm-music-wrap">
        <div className="cm-vinyl" aria-hidden="true">
          <div className="cm-vinyl-core" />
        </div>
        <div>
          <span className="cm-tag">MEANWHILE // PERSONAL INTERRUPTION 02</span>
          <p
            style={{
              margin: '8px 0 16px',
              fontFamily: 'Instrument Serif, serif',
              fontStyle: 'italic',
              fontSize: 'clamp(1.35rem, 2.3vw, 1.95rem)',
              lineHeight: 1.25,
            }}
          >
            I write songs and play guitar, and this instrumental track was made in FL Studio for
            Spotify—so there are no pretentious lyrics to quote.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              className="cm-btn"
              style={{ padding: '8px 14px', fontSize: '0.74rem' }}
            >
              {open ? 'Hide Spotify player' : 'Load Spotify player (opt-in)'}
            </button>
            <a
              href={SITE_META.spotifyTrackUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.76rem' }}
            >
              Open on Spotify ↗
            </a>
            <span
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.7rem',
                color: 'var(--cm-muted)',
              }}
            >
              Never autoplays.
            </span>
          </div>

          {open && (
            <div style={{ marginTop: '16px', maxWidth: '520px' }}>
              <iframe
                title="Vyom instrumental track on Spotify"
                src={SITE_META.spotifyEmbedUrl}
                width="100%"
                height="152"
                frameBorder="0"
                allow="encrypted-media"
                loading="lazy"
                style={{ borderRadius: '6px' }}
              />
            </div>
          )}
        </div>
      </div>
      <style>{`
        .cm-music-wrap {
          display: grid;
          grid-template-columns: 96px 1fr;
          gap: 24px;
          align-items: center;
        }
        .cm-vinyl {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          background: radial-gradient(circle, #09090C 0 28%, #262320 29% 100%);
          border: 1.5px solid rgba(255, 77, 26, 0.55);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cm-vinyl-core {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #FF4D1A;
        }
        @media (max-width: 600px) {
          .cm-music-wrap { grid-template-columns: 1fr; }
          .cm-vinyl { width: 64px; height: 64px; }
        }
      `}</style>
    </aside>
  );
};
