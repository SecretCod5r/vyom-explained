import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O', '?'];

export const Prototype3Broadcast: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const tumbleProgressRef = useRef(0);

  // Deterministic scroll-reversible 2D Canvas Typographic Physics
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const p = prefersReduced ? 0 : tumbleProgressRef.current;
      const baseY = h * 0.57;
      const tilt = p * 0.24; // ~13.8 deg tilt

      // Draw tilting architectural baseline
      ctx.save();
      ctx.translate(w * 0.5, baseY);
      ctx.rotate(tilt);
      ctx.strokeStyle = p > 0.08 ? '#1E40FF' : '#0D0D0F';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, 0);
      ctx.lineTo(w * 0.44, 0);
      ctx.stroke();
      ctx.restore();

      // Draw each letter block deterministically from progress p
      const fontSize = Math.min(Math.max(w * 0.105, 48), 164);
      ctx.font = `800 ${fontSize}px "Bricolage Grotesque", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';

      const spread = Math.min(w * 0.82, 1140);
      const startX = w * 0.5 - spread * 0.5 + spread / (LETTERS.length * 2);
      const stepX = spread / LETTERS.length;

      LETTERS.forEach((char, i) => {
        const delay = i * 0.032;
        const localP = Math.max(0, Math.min(1, (p - delay) / 0.68));
        const easeFall = localP * localP;

        const restX = startX + i * stepX;
        const restY = baseY - 6 + Math.sin(tilt) * (restX - w * 0.5);

        const dir = i % 2 === 0 ? 1 : -1;
        const dx = restX + localP * (90 + i * 18) * dir;
        const dy = restY + easeFall * (h * 0.72 + i * 26);
        const rot = tilt + localP * (0.65 + (i % 3) * 0.38) * dir;
        const alpha = Math.max(0, 1 - Math.max(0, (localP - 0.55) / 0.45));

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(dx, dy);
        ctx.rotate(rot);
        ctx.fillStyle = i === 9 ? '#FF331F' : '#0D0D0F';
        ctx.fillText(char, 0, 0);
        ctx.restore();
      });

      ctx.restore();
    };

    let rafId = 0;
    const loop = () => {
      draw();
      rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => cancelAnimationFrame(rafId);
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // ACT 1: Scroll-scrubbed letter tumble + subtitle lockup
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p3-act1',
          start: 'top top',
          end: '+=1450',
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl1
        .to(
          tumbleProgressRef,
          { current: 1, duration: 0.75, ease: 'none' },
          0
        )
        .fromTo(
          '.p3-cobalt-wedge',
          { xPercent: -110 },
          { xPercent: 120, duration: 0.65, ease: 'power1.inOut' },
          0.05
        )
        .fromTo(
          '.p3-after-tumble',
          { y: 40, opacity: 0, scale: 0.94 },
          { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out' },
          0.42
        );

      // ACT 2: Split-Screen Morph -> Acid Lime Sceptic Freeze-Frame
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p3-act2',
          start: 'top top',
          end: '+=1850',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl2
        .fromTo(
          '.p3-funnel-bar',
          { scaleX: 0.15 },
          { scaleX: 1, stagger: 0.08, duration: 0.4, ease: 'power2.out' },
          0.05
        )
        .fromTo(
          '.p3-freeze-iris',
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(135% at 50% 50%)', duration: 0.55, ease: 'power3.inOut' },
          0.48
        )
        .fromTo(
          '.p3-stamp-1',
          { scale: 2, opacity: 0, rotation: -10 },
          { scale: 1, opacity: 1, rotation: -2, duration: 0.25, ease: 'power4.out' },
          0.74
        )
        .fromTo(
          '.p3-stamp-2',
          { scale: 2, opacity: 0, rotation: 9 },
          { scale: 1, opacity: 1, rotation: 1.5, duration: 0.25, ease: 'power4.out' },
          0.84
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="p3-root">
      {/* ACT 1: LIVE CANVAS LETTER TUMBLE */}
      <section className="p3-act1" aria-label="Prototype 3 opening">
        <div className="p3-topbar">
          <span>VYOM, EXPLAINED // CONCEPT 03: BROADCAST CUT</span>
          <span>FOUNDER OF ZENSICK · EX-VEYORA · HANSRAJ ECONOMICS</span>
        </div>

        <div className="p3-question-wrap">
          <span className="p3-eyebrow">QUICK EXPERIMENT BEFORE YOU READ ANYTHING.</span>
          <h1 className="p3-question">Can I make you forget you’re reading a</h1>
        </div>

        <canvas ref={canvasRef} className="p3-canvas" aria-hidden="true" />

        {/* Cobalt Sceptic Wedge */}
        <div className="p3-cobalt-wedge" aria-hidden="true">
          SCEPTIC INTERRUPT // KNOCKING THE PORTFOLIO OFF THE SHELF
        </div>

        {/* Exposed Core Below Letters */}
        <div className="p3-after-tumble">
          <h2>Let’s find out.</h2>
          <p>
            Scroll back up—the letters go back on the shelf. Keep scrolling down—two real client
            problems collide.
          </p>
        </div>

        <div className="p3-bottom-cue">
          <span>SCROLL TO TILT THE BASELINE ↓</span>
          <span>2D CANVAS PHYSICS + IRIS WIPE</span>
        </div>
      </section>

      {/* ACT 2: 50/50 SPLIT CONTRAST -> ACID LIME SCEPTIC FREEZE-FRAME */}
      <section className="p3-act2" aria-label="Prototype 3 split contrast and audit">
        <div className="p3-split-grid">
          {/* Left 50vw: Tanish Wholesale Textiles */}
          <div className="p3-split-left">
            <span className="p3-split-tag">01 // TANISH CREATION (B2B TEXTILES)</span>
            <h2>Buyers ordering by the hundred metres.</h2>
            <p>
              No one buys wholesale fabric because a reel looked aesthetic. Our job was shifting
              from pretty social reach to bulk manufacturer intent.
            </p>
            <div className="p3-split-stats">
              <div>
                <strong>₹12k/mo*</strong>
                <span>Ad budget</span>
              </div>
              <div>
                <strong>FirstCry India*</strong>
                <span>Wholesale order</span>
              </div>
              <div>
                <strong>₹30L*</strong>
                <span>Client-reported bulk order</span>
              </div>
            </div>
          </div>

          {/* Right 50vw: XY Essentials D2C Mobile Funnel */}
          <div className="p3-split-right">
            <span className="p3-split-tag p3-split-tag--lime">
              02 // XY ESSENTIALS (D2C SKINCARE)
            </span>
            <h2>Buyers deciding alone on a phone.</h2>
            <div className="p3-funnel-bars">
              <div className="p3-bar-row">
                <span>AD CLICK</span>
                <div className="p3-bar-bg">
                  <div className="p3-funnel-bar" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="p3-bar-row">
                <span>MOBILE LANDING PAGE</span>
                <div className="p3-bar-bg">
                  <div className="p3-funnel-bar" style={{ width: '68%' }} />
                </div>
              </div>
              <div className="p3-bar-row">
                <span>TRUST &amp; INGREDIENT PROOF</span>
                <div className="p3-bar-bg">
                  <div className="p3-funnel-bar" style={{ width: '44%' }} />
                </div>
              </div>
              <div className="p3-bar-row">
                <span>CHECKOUT COMPLETE</span>
                <div className="p3-bar-bg">
                  <div className="p3-funnel-bar p3-funnel-bar--accent" style={{ width: '28%' }} />
                </div>
              </div>
            </div>
            <div className="p3-right-roas">
              <strong>3.2x*</strong>
              <span>Team-led paid ROAS (strategy, pages &amp; tracking)</span>
            </div>
          </div>
        </div>

        {/* Acid Lime Sceptic Freeze-Frame Iris Wipe */}
        <div className="p3-freeze-iris">
          <div className="p3-freeze-inner">
            <span className="p3-freeze-kicker">
              FREEZE-FRAME // THE SCEPTIC TAKES OVER IN REAL TIME
            </span>
            <h2>Hold on. Before you clap at the numbers:</h2>

            <div className="p3-freeze-cards">
              <div className="p3-freeze-card">
                <div className="p3-freeze-num">3.2x* ROAS</div>
                <div className="p3-stamp p3-stamp-1">TEAM RESULT. NOT MINE ALONE.</div>
                <p>
                  I owned strategy, conversion tracking and landing page fixes. Our performance team
                  built and ran the ads.
                </p>
              </div>

              <div className="p3-freeze-card">
                <div className="p3-freeze-num">₹30L* Bulk Order</div>
                <div className="p3-stamp p3-stamp-2">
                  REPORTED BY CLIENT. NOT ATTRIBUTED TO ADS.
                </div>
                <p>
                  Offline B2B closing spans weeks. Without clean CRM attribution, claiming credit is
                  fiction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .p3-root {
          background: #F6F4EF;
          color: #0D0D0F;
          font-family: 'Space Grotesk', sans-serif;
          overflow-x: clip;
        }
        .p3-act1 {
          position: relative;
          height: 100vh;
          min-height: 680px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px clamp(20px, 4vw, 56px) 72px;
          overflow: hidden;
        }
        .p3-topbar {
          position: relative;
          z-index: 4;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding-right: 260px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: rgba(13, 13, 15, 0.62);
        }
        .p3-question-wrap {
          position: relative;
          z-index: 4;
          margin-top: 28px;
        }
        .p3-eyebrow {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          letter-spacing: 0.08em;
          color: #1E40FF;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .p3-question {
          margin: 0;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(2.1rem, 4.4vw, 4.3rem);
          font-weight: 400;
          line-height: 1.05;
        }
        .p3-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 3;
          pointer-events: none;
        }
        .p3-cobalt-wedge {
          position: absolute;
          top: 44%;
          left: 0;
          z-index: 5;
          background: #1E40FF;
          color: #F6F4EF;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          font-weight: 700;
          padding: 12px 26px;
          letter-spacing: 0.1em;
          white-space: nowrap;
        }
        .p3-after-tumble {
          position: relative;
          z-index: 2;
          margin-top: auto;
          margin-bottom: 38px;
          max-width: 680px;
          opacity: 0;
        }
        .p3-after-tumble h2 {
          margin: 0 0 10px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(3rem, 7vw, 6.8rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
        }
        .p3-after-tumble p {
          margin: 0;
          font-size: 1.12rem;
          color: #3D3C38;
        }
        .p3-bottom-cue {
          position: relative;
          z-index: 4;
          display: flex;
          justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: rgba(13, 13, 15, 0.56);
        }

        /* ACT 2 */
        .p3-act2 {
          position: relative;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
        }
        .p3-split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          height: 100%;
        }
        .p3-split-left,
        .p3-split-right {
          padding: clamp(32px, 5vw, 64px) clamp(24px, 4vw, 52px) 74px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .p3-split-left {
          background: #F6F4EF;
          color: #0D0D0F;
          border-right: 2px solid #0D0D0F;
        }
        .p3-split-right {
          background: #0D0D0F;
          color: #F6F4EF;
        }
        .p3-split-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.09em;
          color: #1E40FF;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .p3-split-tag--lime {
          color: #C8FF00;
        }
        .p3-split-left h2,
        .p3-split-right h2 {
          margin: 0 0 16px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(1.85rem, 3.2vw, 3.1rem);
          line-height: 1.02;
          letter-spacing: -0.03em;
        }
        .p3-split-left p {
          margin: 0 0 28px;
          max-width: 42ch;
          color: #3D3C38;
        }
        .p3-split-stats {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          padding-top: 18px;
          border-top: 1.5px solid #0D0D0F;
        }
        .p3-split-stats strong {
          display: block;
          font-size: 1.35rem;
        }
        .p3-split-stats span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: #555;
        }
        .p3-funnel-bars {
          display: grid;
          gap: 14px;
          margin-bottom: 28px;
        }
        .p3-bar-row span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: #A09D94;
          margin-bottom: 6px;
        }
        .p3-bar-bg {
          height: 14px;
          background: rgba(255, 255, 255, 0.1);
        }
        .p3-funnel-bar {
          height: 100%;
          background: #F6F4EF;
          transform-origin: left center;
        }
        .p3-funnel-bar--accent {
          background: #C8FF00;
        }
        .p3-right-roas {
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.2);
        }
        .p3-right-roas strong {
          display: block;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(2.6rem, 4.5vw, 4.2rem);
          color: #C8FF00;
          line-height: 1;
        }
        .p3-right-roas span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: #B4B0A8;
        }

        /* Acid Lime Freeze-Frame */
        .p3-freeze-iris {
          position: absolute;
          inset: 0;
          z-index: 8;
          background: #C8FF00;
          color: #0D0D0F;
          display: flex;
          align-items: center;
          padding: 40px clamp(20px, 4vw, 64px) 74px;
          clip-path: circle(0% at 50% 50%);
        }
        .p3-freeze-inner {
          width: 100%;
          max-width: 1200px;
          margin-inline: auto;
        }
        .p3-freeze-kicker {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: #1E40FF;
          margin-bottom: 10px;
        }
        .p3-freeze-inner h2 {
          margin: 0 0 28px;
          font-family: 'Bricolage Grotesque', sans-serif;
          font-weight: 800;
          font-size: clamp(2.1rem, 4.2vw, 4rem);
          line-height: 1;
          letter-spacing: -0.03em;
        }
        .p3-freeze-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .p3-freeze-card {
          background: #0D0D0F;
          color: #F6F4EF;
          padding: 28px;
          position: relative;
        }
        .p3-freeze-num {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: clamp(1.8rem, 3vw, 2.7rem);
          font-weight: 800;
          margin-bottom: 12px;
        }
        .p3-stamp {
          display: inline-block;
          background: #FF331F;
          color: #0D0D0F;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          font-size: 0.74rem;
          padding: 6px 10px;
          margin-bottom: 14px;
        }
        .p3-freeze-card p {
          margin: 0;
          color: #C8C4BA;
          line-height: 1.5;
        }

        @media (prefers-reduced-motion: reduce) {
          .p3-act1,
          .p3-act2 {
            height: auto;
            min-height: 100vh;
          }
          .p3-freeze-iris {
            position: relative;
            clip-path: none !important;
          }
        }
        @media (max-width: 900px) {
          .p3-topbar { padding-right: 0; }
          .p3-split-grid,
          .p3-freeze-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};
