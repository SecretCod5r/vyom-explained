import React from 'react';
import { ProtoRoute } from './PrototypeChrome';

interface PrototypeHubProps {
  onLaunch: (route: ProtoRoute) => void;
}

const CONCEPTS: {
  id: ProtoRoute;
  num: string;
  name: string;
  tech: string;
  palette: string[];
  hookSummary: string;
  sceneSummary: string;
  accent: string;
}[] = [
  {
    id: 'proto1',
    num: '01',
    name: 'Kinetic Type Detonation',
    tech: 'GSAP ScrollTrigger · Letter Shear · Loom-to-Mobile Clip Morph',
    palette: ['#09090B', '#D9FF3E', '#F7F5EE', '#FF4D1A'],
    hookSummary:
      'PORTFOLIO? physically fractures along alternating 3D Z-planes while an Acid Chartreuse core rips open across the screen.',
    sceneSummary:
      'Tanish Creation textile loom blueprint (5m vs 500m+ fabric scale bar) morphs via circular aperture into XY Essentials’ mobile skincare funnel.',
    accent: '#D9FF3E',
  },
  {
    id: 'proto2',
    num: '02',
    name: 'Spatial Monolith & WebGL Stage',
    tech: 'Three.js Live 3D Mesh · Cursor Parallax · Luminance Inversion',
    palette: ['#0D0F14', '#2952FF', '#EAE6DF', '#FF3B1D'],
    hookSummary:
      'A live 3D econometric wireframe responds to cursor tilt while the camera dollies straight through PORTFOLIO? into an optical ring.',
    sceneSummary:
      'Things Escalate: a calm regression equation explodes into depth-layered real photos around ZENSICK, slammed by a Cobalt Sceptic gate into Warm Titanium proof.',
    accent: '#2952FF',
  },
  {
    id: 'proto3',
    num: '03',
    name: 'The Live Broadcast Cut',
    tech: '2D Canvas Deterministic Physics · Split-Screen Iris Freeze-Frame',
    palette: ['#F6F4EF', '#0D0D0F', '#1E40FF', '#C8FF00'],
    hookSummary:
      'Baseline tilts on scroll and a Cobalt Sceptic wedge knocks PORTFOLIO? off the shelf with reversible physics—scroll back up to reset it.',
    sceneSummary:
      '50/50 split contrast (Tanish B2B vs XY Essentials D2C funnel bars) interrupted mid-scroll by an Acid Lime Iris Freeze-Frame stamping real-time self-corrections.',
    accent: '#C8FF00',
  },
];

export const PrototypeHub: React.FC<PrototypeHubProps> = ({ onLaunch }) => {
  return (
    <main className="hub-root">
      <div className="hub-container">
        <header className="hub-head">
          <div>
            <span className="hub-kicker">VYOM, EXPLAINED // DIRECTION RESET</span>
            <h1 className="hub-title">Controlled Madness.</h1>
            <p className="hub-sub">
              Three genuinely different visual and motion prototypes of the opening experience and
              professional work transform. Scroll each one in the browser, scrub backwards to test
              reversibility, and pick the spine before full rebuild.
            </p>
          </div>
          <div className="hub-facts">
            <span>FACTUAL UPDATES LOCKED</span>
            <strong>Tanish bulk order: ₹30 lakh* (client-reported, unattributed)</strong>
            <strong>XY Essentials: 3.2x* Team ROAS · FirstCry India* cleared</strong>
          </div>
        </header>

        <div className="hub-grid">
          {CONCEPTS.map((c) => (
            <article key={c.id} className="hub-card">
              <div className="hub-card-top">
                <span className="hub-num" style={{ color: c.accent }}>
                  CONCEPT {c.num}
                </span>
                <div className="hub-swatches" aria-label="Palette swatches">
                  {c.palette.map((hex) => (
                    <span
                      key={hex}
                      title={hex}
                      style={{ background: hex }}
                      className="hub-swatch"
                    />
                  ))}
                </div>
              </div>

              <h2 className="hub-card-name">{c.name}</h2>
              <div className="hub-card-tech">{c.tech}</div>

              <div className="hub-card-beats">
                <div>
                  <strong>01 // Opening Transform</strong>
                  <p>{c.hookSummary}</p>
                </div>
                <div>
                  <strong>02 // Work &amp; Environment Morph</strong>
                  <p>{c.sceneSummary}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLaunch(c.id)}
                className="hub-launch-btn"
                style={{ borderColor: c.accent, color: c.accent }}
              >
                Launch Concept {c.num} in full viewport →
              </button>
            </article>
          ))}
        </div>

        <footer className="hub-foot">
          <span>
            Scroll-scrubbed via GSAP ScrollTrigger, Three.js WebGL &amp; 2D Canvas · Zero scroll
            hijacking · Reduced-motion supported
          </span>
          <button type="button" onClick={() => onLaunch('v1')} className="hub-v1-link">
            View earlier v1 editorial archive
          </button>
        </footer>
      </div>

      <style>{`
        .hub-root {
          min-height: 100vh;
          background: #0B0B0D;
          color: #F4F1EA;
          font-family: 'Space Grotesk', sans-serif;
          padding: 32px clamp(20px, 4vw, 64px) 108px;
        }
        .hub-container {
          max-width: 1360px;
          margin-inline: auto;
        }
        .hub-head {
          display: grid;
          grid-template-columns: 1.35fr 0.75fr;
          gap: 28px;
          padding-bottom: 24px;
          padding-right: clamp(0px, 18vw, 220px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          margin-bottom: 26px;
          align-items: end;
        }
        .hub-kicker {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          letter-spacing: 0.1em;
          color: #FF4D1A;
          margin-bottom: 10px;
        }
        .hub-title {
          margin: 0 0 14px;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.6rem, 5.5vw, 5.2rem);
          line-height: 0.94;
          letter-spacing: -0.04em;
        }
        .hub-sub {
          margin: 0;
          max-width: 60ch;
          color: #B8B3A8;
          line-height: 1.55;
        }
        .hub-facts {
          border: 1px solid rgba(255, 255, 255, 0.18);
          padding: 16px 18px;
          display: grid;
          gap: 6px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.03);
        }
        .hub-facts span {
          color: #D9FF3E;
          letter-spacing: 0.08em;
        }
        .hub-facts strong {
          font-weight: 400;
          color: #DFDBD2;
        }
        .hub-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }
        .hub-card {
          border: 1px solid rgba(255, 255, 255, 0.16);
          background: #121216;
          padding: 26px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 18px;
        }
        .hub-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .hub-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.09em;
        }
        .hub-swatches {
          display: flex;
          gap: 5px;
        }
        .hub-swatch {
          width: 14px;
          height: 14px;
          border: 1px solid rgba(255, 255, 255, 0.25);
        }
        .hub-card-name {
          margin: 0;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(1.75rem, 2.3vw, 2.25rem);
          font-weight: 400;
          line-height: 1.08;
        }
        .hub-card-tech {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: #9A958B;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .hub-card-beats {
          display: grid;
          gap: 14px;
          flex: 1;
        }
        .hub-card-beats strong {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          color: #F4F1EA;
          margin-bottom: 4px;
        }
        .hub-card-beats p {
          margin: 0;
          font-size: 0.94rem;
          color: #B4AFA4;
          line-height: 1.48;
        }
        .hub-launch-btn {
          appearance: none;
          background: transparent;
          border: 1.5px solid;
          padding: 12px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          font-weight: 700;
          cursor: pointer;
          text-align: left;
          transition: background-color 150ms ease, color 150ms ease;
        }
        .hub-launch-btn:hover {
          background: rgba(255, 255, 255, 0.08);
        }
        .hub-foot {
          margin-top: 40px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: #8E897F;
        }
        .hub-v1-link {
          appearance: none;
          background: none;
          border: none;
          color: #D9FF3E;
          font: inherit;
          text-decoration: underline;
          cursor: pointer;
        }
        @media (max-width: 980px) {
          .hub-head,
          .hub-grid {
            grid-template-columns: 1fr;
            padding-right: 0;
          }
        }
      `}</style>
    </main>
  );
};
