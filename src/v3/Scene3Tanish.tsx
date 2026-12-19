import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_META } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

interface Scene3TanishProps {
  onOpenResume: () => void;
}

export const Scene3Tanish: React.FC<Scene3TanishProps> = ({ onOpenResume }) => {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.s3-pinned',
          start: 'top top',
          end: '+=1550',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Unroll the fabric bolt horizontally across the screen while retail pings fade behind
      tl.fromTo(
        '.s3-pings',
        { opacity: 1, x: 0 },
        { opacity: 0.22, x: -70, duration: 0.4 },
        0.1
      )
        .fromTo(
          '.s3-bolt-unroll',
          { scaleX: 0.08 },
          { scaleX: 1, duration: 0.65, ease: 'power2.inOut' },
          0.08
        )
        .fromTo(
          '.s3-thread-line',
          { strokeDashoffset: 1200 },
          { strokeDashoffset: 0, duration: 0.65, ease: 'power2.inOut' },
          0.08
        )
        .fromTo(
          '.s3-bulk-reveal',
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
          0.46
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="scene-3" ref={rootRef} className="s3-root" aria-labelledby="s3-heading">
      {/* Pinned Visual Metaphor: Boutique Pings vs. The Unrolling Wholesale Bolt */}
      <div className="s3-pinned">
        <div className="v3-container s3-inner">
          <div className="s3-head">
            <span className="s3-eyebrow">Tanish Creation · Wholesale Textiles</span>
            <h2 id="s3-heading" className="s3-headline v3-display">
              People don’t buy fabric because your Instagram looks pretty.
            </h2>
          </div>

          {/* Central Visual Storytelling Composition (NOT two boxes!) */}
          <div className="s3-fabric-stage">
            {/* Left: The Boutique Owner (noisy tiny swatches, fast retail DMs) */}
            <div className="s3-boutique-zone">
              <div className="s3-swatch-tiny">
                <span>5m</span>
              </div>
              <div className="s3-pings">
                <span>“Price for 2 kurtis?”</span>
                <span>“Send catalogue pls”</span>
                <span>“Can I take 4 metres?”</span>
              </div>
              <p className="s3-zone-caption">
                <strong>Boutique owners</strong> pinged fast, asked for retail swatches, and
                vanished when wholesale minimums came up.
              </p>
            </div>

            {/* Expanding Fabric Bolt + Vermilion Thread Pull */}
            <div className="s3-bolt-track" aria-hidden="true">
              <div className="s3-bolt-unroll">
                <div className="s3-weave-pattern" />
                <span className="s3-bolt-measure">BULK MILL ROLL · 100s OF METRES →</span>
              </div>
              <svg className="s3-thread-svg" viewBox="0 0 1000 60" preserveAspectRatio="none">
                <path
                  className="s3-thread-line"
                  d="M 0 30 Q 250 8, 500 30 T 1000 30"
                  fill="none"
                  stroke="#FF542E"
                  strokeWidth="3.5"
                  strokeDasharray="1200"
                  strokeDashoffset="1200"
                />
              </svg>
            </div>

            {/* Right: The Bulk Wholesale Buyer (hundreds of metres, deliberate, FirstCry India) */}
            <div className="s3-bulk-reveal">
              <span className="s3-bulk-tag">100s of metres · Bulk buyer</span>
              <h3>Same fabric. Opposite job.</h3>
              <p>
                A wholesale manufacturer takes weeks to commit and buys by the bolt. Our job over
                three months on a ₹12,000 monthly ad budget wasn’t chasing likes—even as Instagram
                grew from zero to 1,300+ followers—it was finding wholesale buyers, including an
                order from <strong>FirstCry India</strong>.
              </p>
              <p className="s3-honest-note">
                They also reported a bulk order during the engagement. I can’t tell you how much of
                that order was us, and I’d be suspicious of anyone who claimed they could.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Benchmark Verdict & Next-Scene Handoff */}
      <div className="s3-verdict-bar">
        <div className="v3-container s3-verdict-inner">
          <div>
            <div className="v3-sceptic-slip">
              <strong>The sceptic</strong>
              <span>“Textiles are weird. Can you do normal D2C marketing?”</span>
            </div>
            <p className="s3-benchmark-note">
              End of the 3-scene visual benchmark (Chalk · Ink · Vermilion · Stone). Chapters 4–8
              stay paused until you approve this look, tone and motion direction.
            </p>
          </div>

          <div className="s3-actions">
            <button type="button" onClick={onOpenResume} className="v3-btn v3-btn--vermilion">
              Open the boring PDF
            </button>
            <a href={`mailto:${SITE_META.email}`} className="v3-btn">
              Email Vyom
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .s3-root {
          background: var(--v3-espresso);
          color: var(--v3-chalk);
        }
        .s3-pinned {
          position: relative;
          height: 100vh;
          min-height: 680px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }
        .s3-inner {
          display: grid;
          gap: clamp(28px, 4vw, 48px);
        }
        .s3-eyebrow {
          display: block;
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--v3-vermilion);
          margin-bottom: 10px;
        }
        .s3-headline {
          margin: 0;
          font-size: clamp(2.2rem, 4.7vw, 4.6rem);
          font-weight: 700;
          max-width: 19ch;
          color: var(--v3-chalk);
        }
        .s3-fabric-stage {
          position: relative;
          display: grid;
          grid-template-columns: 0.65fr 0.95fr 1.15fr;
          gap: clamp(18px, 3vw, 34px);
          align-items: center;
        }
        .s3-boutique-zone {
          display: grid;
          gap: 14px;
        }
        .s3-swatch-tiny {
          width: 66px;
          height: 66px;
          background: var(--v3-stone);
          color: var(--v3-ink);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-weight: 800;
          font-size: 1.05rem;
          transform: rotate(-4deg);
        }
        .s3-pings {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .s3-pings span {
          background: rgba(248, 246, 241, 0.1);
          border: 1px solid rgba(248, 246, 241, 0.22);
          padding: 6px 11px;
          border-radius: 999px;
          font-size: 0.8rem;
          color: #DDD8CE;
        }
        .s3-zone-caption {
          margin: 0;
          font-size: 0.92rem;
          color: #BDB7AC;
        }
        .s3-zone-caption strong {
          color: var(--v3-chalk);
        }
        .s3-bolt-track {
          position: relative;
          height: 150px;
          display: flex;
          align-items: center;
        }
        .s3-bolt-unroll {
          width: 100%;
          height: 124px;
          background: var(--v3-stone);
          transform-origin: left center;
          overflow: hidden;
          position: relative;
        }
        .s3-bolt-measure {
          position: absolute;
          bottom: 8px;
          left: 12px;
          font-size: 0.68rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: rgba(25, 25, 25, 0.72);
          white-space: nowrap;
        }
        .s3-weave-pattern {
          width: 100%;
          height: 100%;
          background-image:
            repeating-linear-gradient(
              0deg,
              rgba(25, 25, 25, 0.08) 0px,
              rgba(25, 25, 25, 0.08) 1px,
              transparent 1px,
              transparent 7px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(25, 25, 25, 0.08) 0px,
              rgba(25, 25, 25, 0.08) 1px,
              transparent 1px,
              transparent 7px
            );
        }
        .s3-thread-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .s3-bulk-reveal {
          border-left: 3px solid var(--v3-vermilion);
          padding-left: 24px;
        }
        .s3-bulk-tag {
          display: inline-block;
          font-size: 0.82rem;
          font-weight: 700;
          color: var(--v3-vermilion);
          margin-bottom: 6px;
        }
        .s3-bulk-reveal h3 {
          margin: 0 0 10px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(1.55rem, 2.5vw, 2.2rem);
        }
        .s3-bulk-reveal p {
          margin: 0 0 12px;
          color: #E7E2D8;
          font-size: 0.98rem;
        }
        .s3-honest-note {
          color: #B4AEA3 !important;
          font-size: 0.9rem !important;
          font-style: italic;
        }

        .s3-verdict-bar {
          background: var(--v3-chalk);
          color: var(--v3-ink);
          padding-block: 48px 56px;
          border-top: 1px solid var(--v3-rule);
        }
        .s3-verdict-inner {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
        }
        .s3-benchmark-note {
          margin: 16px 0 0;
          font-size: 0.9rem;
          color: var(--v3-ink-soft);
          max-width: 56ch;
        }
        .s3-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        @media (prefers-reduced-motion: reduce) {
          .s3-pinned { height: auto; padding-block: 64px; }
          .s3-thread-line { stroke-dashoffset: 0 !important; }
        }
        @media (max-width: 960px) {
          .s3-fabric-stage {
            grid-template-columns: 1fr;
          }
          .s3-bolt-track {
            height: 76px;
          }
          .s3-bolt-unroll {
            height: 56px;
          }
        }
      `}</style>
    </section>
  );
};
