import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

interface Chapter3CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

export const Chapter3FabricCM: React.FC<Chapter3CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [focusBuyer, setFocusBuyer] = useState<'boutique' | 'bulk'>('bulk');

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cm3-bulk-fill',
        { scaleX: 0.08 },
        {
          scaleX: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.cm3-scale-zone',
            start: 'top 78%',
            end: 'top 35%',
            scrub: 0.6,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const choose = (b: 'boutique' | 'bulk') => {
    setFocusBuyer(b);
    onInteract(`cm3_buyer_${b}`);
  };

  return (
    <section
      id="chapter-3"
      ref={rootRef}
      className="cm-band cm-light-surface cm3-root"
      aria-labelledby="cm3-heading"
    >
      <svg className="cm3-loom-bg" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        {[180, 360, 540, 720].map((y) => (
          <line key={y} x1="0" y1={y} x2="1440" y2={y} stroke="rgba(14,14,16,0.07)" strokeWidth="1" />
        ))}
        {[260, 560, 880, 1180].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="900" stroke="rgba(255,77,26,0.12)" strokeWidth="1" />
        ))}
      </svg>

      <div className="cm-container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="cm3-head">
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag">03 // THE FABRIC PROBLEM · TANISH CREATION</span>
              <span className="cm-asked" style={{ color: '#555148' }}>
                Asked by: the sceptic
              </span>
            </div>
            <h2 id="cm3-heading" className="cm-q">
              Who is actually buying?
            </h2>
            <p className="cm3-sub">
              People don’t buy wholesale textiles because your Instagram grid looks pretty.
            </p>
          </div>
        </div>

        {/* Concise Copy + Real Tanish Results (Separate from XY!) */}
        <div className="cm3-top-grid">
          <div>
            <p style={{ marginTop: 0 }}>
              Tanish Creation manufactures wholesale fabric. Their actual buyers are garment
              manufacturers, distributors and bulk merchants ordering by the hundred metres.
            </p>
            <p>
              <HighlightableSentence
                id="cm3-two-buyers"
                chapter="Chapter 3: The fabric problem"
                plainText="A boutique owner and a bulk manufacturer might enquire about the exact same fabric, yet they require completely different marketing."
                isHighlighted={isHighlighted('cm3-two-buyers')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                A boutique owner and a bulk manufacturer might enquire about the exact same fabric,
                yet they require completely different marketing.
              </HighlightableSentence>
            </p>
          </div>

          <div className="cm3-ledger">
            <div className="cm3-ledger-bar">TANISH CREATION // 3-MONTH ENGAGEMENT</div>
            <div className="cm3-stat-grid">
              <div>
                <strong>₹12,000/mo*</strong>
                <span>Initial ad spend</span>
              </div>
              <div>
                <strong>0 → 1,300+*</strong>
                <span>Instagram followers</span>
              </div>
              <div>
                <strong>FirstCry India*</strong>
                <span>Wholesale buyer order supported</span>
              </div>
              <div>
                <strong>₹30 lakh*</strong>
                <span>
                  Bulk order reported by the client.{' '}
                  <em>Not independently attributed to ads.</em>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Two-Buyer Scale Comparison */}
        <div className="cm3-scale-zone">
          <div className="cm3-scale-top">
            <span className="cm-tag">TWO BUYERS · SAME FABRIC</span>
            <div className="cm3-tabs" role="tablist" aria-label="Contrast textile buyer profiles">
              <button
                type="button"
                role="tab"
                aria-selected={focusBuyer === 'boutique'}
                onClick={() => choose('boutique')}
                className={`cm3-tab ${focusBuyer === 'boutique' ? 'is-active' : ''}`}
              >
                Boutique owner
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={focusBuyer === 'bulk'}
                onClick={() => choose('bulk')}
                className={`cm3-tab ${focusBuyer === 'bulk' ? 'is-active' : ''}`}
              >
                Bulk manufacturer
              </button>
            </div>
          </div>

          <div className="cm3-buyers-grid">
            <article
              onClick={() => choose('boutique')}
              className={`cm3-buyer ${focusBuyer === 'boutique' ? 'is-focused' : ''}`}
            >
              <span className="cm3-buyer-kicker">BUYER A // RETAIL-MINDED ENQUIRY</span>
              <h3>The boutique owner</h3>
              <p>Quick to DM, quick to ask for swatches, quick to vanish when bulk minimums come up.</p>
              <div className="cm3-track">
                <div className="cm3-small-fill" />
              </div>
            </article>

            <article
              onClick={() => choose('bulk')}
              className={`cm3-buyer ${focusBuyer === 'bulk' ? 'is-focused' : ''}`}
            >
              <span className="cm3-buyer-kicker">BUYER B // TARGET WHOLESALE ACCOUNT</span>
              <h3>The bulk manufacturer</h3>
              <p>Slow to commit, checks mill consistency offline, orders at serious volume.</p>
              <div className="cm3-track">
                <div className="cm3-bulk-fill" />
              </div>
            </article>
          </div>
        </div>

        <div className="cm-sceptic-bar" style={{ borderTopColor: 'rgba(41, 82, 255, 0.35)' }}>
          <div>
            <span className="cm-sceptic-label" style={{ color: '#2952FF' }}>
              The sceptic, shifting gears
            </span>
            <p className="cm-sceptic-line" style={{ color: '#2952FF' }}>
              “Fabric. Sure. Can you do the normal kind of marketing?”
            </p>
          </div>
          <a
            href="#chapter-4"
            className="cm-btn"
            style={{ borderColor: '#0E0E10', color: '#0E0E10' }}
          >
            Switch to skincare ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm3-root {
          position: relative;
          overflow: hidden;
          border-top: none;
        }
        .cm3-loom-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .cm3-sub {
          margin: 14px 0 0;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(1.45rem, 2.5vw, 2.25rem);
          color: #2B2A27;
        }
        .cm3-top-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: clamp(24px, 4vw, 52px);
          margin: 34px 0 42px;
          align-items: start;
        }
        .cm3-ledger {
          border: 1.5px solid #0E0E10;
          background: #FFFFFF;
        }
        .cm3-ledger-bar {
          background: #0E0E10;
          color: #F5F2EB;
          padding: 9px 16px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
        }
        .cm3-stat-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
        }
        .cm3-stat-grid > div {
          padding: 16px;
          border-bottom: 1px solid rgba(14, 14, 16, 0.14);
          border-right: 1px solid rgba(14, 14, 16, 0.14);
        }
        .cm3-stat-grid > div:nth-child(2n) { border-right: none; }
        .cm3-stat-grid > div:nth-last-child(-n+2) { border-bottom: none; }
        .cm3-stat-grid strong {
          display: block;
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.25rem, 2vw, 1.75rem);
        }
        .cm3-stat-grid span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: #555148;
          line-height: 1.4;
          display: block;
        }
        .cm3-scale-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
        }
        .cm3-tabs {
          display: flex;
          gap: 8px;
        }
        .cm3-tab {
          appearance: none;
          background: transparent;
          border: 1.5px solid #0E0E10;
          padding: 7px 14px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          cursor: pointer;
          color: #0E0E10;
        }
        .cm3-tab.is-active {
          background: #0E0E10;
          color: #F5F2EB;
        }
        .cm3-buyers-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .cm3-buyer {
          border: 1.5px solid rgba(14, 14, 16, 0.25);
          background: rgba(255, 255, 255, 0.55);
          padding: 24px;
          cursor: pointer;
          opacity: 0.68;
          transition: opacity 180ms ease, border-color 180ms ease;
        }
        .cm3-buyer.is-focused {
          opacity: 1;
          border-color: #0E0E10;
          background: #FFFFFF;
        }
        .cm3-buyer-kicker {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: #FF4D1A;
          letter-spacing: 0.08em;
        }
        .cm3-buyer h3 {
          margin: 8px 0 8px;
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.45rem, 2.2vw, 1.95rem);
        }
        .cm3-buyer p {
          margin: 0 0 18px;
          color: #3D3B36;
        }
        .cm3-track {
          height: 12px;
          background: rgba(14, 14, 16, 0.1);
        }
        .cm3-small-fill {
          width: 10%;
          height: 100%;
          background: #0E0E10;
        }
        .cm3-bulk-fill {
          width: 100%;
          height: 100%;
          background: #FF4D1A;
          transform-origin: left center;
        }
        @media (max-width: 860px) {
          .cm3-top-grid,
          .cm3-buyers-grid,
          .cm3-stat-grid {
            grid-template-columns: 1fr;
          }
          .cm3-stat-grid > div {
            border-right: none;
          }
        }
      `}</style>
    </section>
  );
};
