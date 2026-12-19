import React, { useState } from 'react';
import { SITE_META } from '../data/siteConfig';

interface MeanwhileMusicProps {
  onInteract: (id: string) => void;
}

export const MeanwhileMusic: React.FC<MeanwhileMusicProps> = ({ onInteract }) => {
  const [embedOpen, setEmbedOpen] = useState(false);

  const toggleEmbed = () => {
    setEmbedOpen((v) => !v);
    onInteract('meanwhile_spotify_player');
  };

  return (
    <aside
      aria-label="Personal interruption: guitar and music"
      style={{
        background: 'var(--paper-linen)',
        borderTop: '1px solid var(--ink-rule)',
        borderBottom: '1px solid var(--ink-rule)',
        paddingBlock: 'clamp(36px, 5vw, 58px)',
      }}
    >
      <div className="editorial-container">
        <div className="mm-wrap">
          <div className="mm-sleeve" aria-hidden="true">
            <div className="mm-sleeve-label font-mono">SIDE B // INSTRUMENTAL</div>
            <div className="mm-disc" />
          </div>

          <div className="mm-content">
            <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
              Meanwhile // Personal interruption 02
            </span>
            <p
              className="font-display"
              style={{
                margin: '8px 0 14px',
                fontSize: 'clamp(1.25rem, 2.2vw, 1.75rem)',
                lineHeight: 1.32,
              }}
            >
              I write songs and play guitar, and I made this instrumental track in FL Studio on
              Spotify—so there are no lyrics to quote.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={toggleEmbed}
                aria-expanded={embedOpen}
                className="btn-editorial"
                style={{ fontSize: '0.76rem', padding: '8px 14px' }}
              >
                {embedOpen ? 'Close player' : 'Load Spotify player (opt-in)'}
              </button>
              <a
                href={SITE_META.spotifyTrackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono"
                style={{ fontSize: '0.78rem' }}
              >
                Open track on Spotify ↗
              </a>
              <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                Off by default. Will never autoplay.
              </span>
            </div>

            {embedOpen && (
              <div style={{ marginTop: '18px', maxWidth: '520px' }}>
                <iframe
                  title="Vyom instrumental track on Spotify"
                  src={SITE_META.spotifyEmbedUrl}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="encrypted-media"
                  loading="lazy"
                  style={{ borderRadius: '4px' }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .mm-wrap {
          display: grid;
          grid-template-columns: 120px 1fr;
          gap: 28px;
          align-items: center;
        }
        .mm-sleeve {
          width: 120px;
          height: 120px;
          background: var(--ink-primary);
          color: var(--paper-cream);
          padding: 10px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
        }
        .mm-sleeve-label {
          font-size: 0.6rem;
          letter-spacing: 0.08em;
          color: var(--highlighter-yellow);
        }
        .mm-disc {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          border: 1.5px solid rgba(243, 236, 220, 0.35);
          background: radial-gradient(circle, var(--notebook-orange) 0 18%, transparent 19% 100%);
          align-self: flex-end;
        }
        @media (max-width: 600px) {
          .mm-wrap {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .mm-sleeve {
            width: 88px;
            height: 88px;
          }
        }
      `}</style>
    </aside>
  );
};
