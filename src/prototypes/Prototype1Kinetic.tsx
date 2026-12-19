import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_CHARS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O', '?'];

export const Prototype1Kinetic: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // ACT 1: Destroy "PORTFOLIO?" and tear open Chartreuse core
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p1-act1',
          start: 'top top',
          end: '+=1500',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl1
        .to('.p1-setup-line', { y: -40, opacity: 0.15, duration: 0.35 }, 0)
        .to(
          '.p1-char-even',
          {
            yPercent: -145,
            x: (i) => (i - 2) * 28,
            rotation: (i) => (i % 2 === 0 ? -18 : 14),
            scale: 1.35,
            opacity: 0,
            stagger: 0.025,
            duration: 0.55,
            ease: 'power3.in',
          },
          0.05
        )
        .to(
          '.p1-char-odd',
          {
            yPercent: 155,
            x: (i) => (i - 2) * -26,
            rotation: (i) => (i % 2 === 0 ? 16 : -15),
            scale: 0.72,
            opacity: 0,
            stagger: 0.025,
            duration: 0.55,
            ease: 'power3.in',
          },
          0.05
        )
        .fromTo(
          '.p1-reveal-layer',
          { clipPath: 'inset(50% 0% 50% 0%)', autoAlpha: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 0.58, ease: 'power2.inOut' },
          0.16
        )
        .fromTo(
          '.p1-reveal-title',
          { y: 70, scale: 0.88, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.38
        )
        .fromTo(
          '.p1-sceptic-strip',
          { xPercent: 25, opacity: 0 },
          { xPercent: -12, opacity: 1, duration: 0.55, ease: 'none' },
          0.42
        );

      // ACT 2: Tanish Textile Loom -> XY Essentials Mobile Conversion Transform
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p1-act2',
          start: 'top top',
          end: '+=1900',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl2
        .fromTo(
          '.p1-fabric-bar-bulk',
          { scaleX: 0.06 },
          { scaleX: 1, duration: 0.45, ease: 'power2.out' },
          0.05
        )
        .fromTo(
          '.p1-photo-float-a',
          { y: 80, rotation: -6, opacity: 0.3 },
          { y: -24, rotation: -2, opacity: 1, duration: 0.45 },
          0.05
        )
        .fromTo(
          '.p1-photo-float-b',
          { y: 120, rotation: 5, opacity: 0.3 },
          { y: -12, rotation: 1.5, opacity: 1, duration: 0.45 },
          0.12
        )
        // Seamless morph into XY Essentials Dark Mobile Stage
        .to(
          '.p1-tanish-stage',
          { scale: 0.9, opacity: 0, duration: 0.35, ease: 'power2.in' },
          0.52
        )
        .fromTo(
          '.p1-xy-stage',
          { clipPath: 'circle(0% at 74% 52%)' },
          { clipPath: 'circle(150% at 74% 52%)', duration: 0.65, ease: 'power3.inOut' },
          0.5
        )
        .fromTo(
          '.p1-xy-roas',
          { scale: 1.35, y: 40, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: 'power3.out' },
          0.74
        )
        .fromTo(
          '.p1-xy-sceptic-stamp',
          { scale: 1.6, rotation: -8, opacity: 0 },
          { scale: 1, rotation: -2.5, opacity: 1, duration: 0.28, ease: 'power4.out' },
          0.88
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="p1-root">
      {/* ACT 1: COLD OPEN -> DESTROY PORTFOLIO */}
      <section className="p1-act1" aria-label="Prototype 1 opening">
        <div className="p1-topbar">
          <span>VYOM, EXPLAINED // CONCEPT 01: KINETIC TYPE</span>
          <span>FOUNDER OF ZENSICK · EX-VEYORA · HANSRAJ ECONOMICS</span>
        </div>

        <div className="p1-hero-center">
          <p className="p1-setup-line">
            Quick experiment before you read anything.
            <br />
            <span className="p1-setup-question">Can I make you forget you’re reading a</span>
          </p>

          <h1 className="p1-portfolio-word" aria-label="Can I make you forget you're reading a portfolio?">
            {PORTFOLIO_CHARS.map((ch, idx) => (
              <span
                key={idx}
                className={`p1-char ${idx % 2 === 0 ? 'p1-char-even' : 'p1-char-odd'}`}
              >
                {ch}
              </span>
            ))}
          </h1>
        </div>

        <div className="p1-bottom-cue">
          <span>SCROLL TO DETONATE THE WORD ↓</span>
          <span>01 / 02</span>
        </div>

        {/* Torn-Open Chartreuse Core */}
        <div className="p1-reveal-layer">
          <div className="p1-reveal-inner">
            <span className="p1-kicker-dark">CORE EXPOSED // EXPERIMENT LIVE</span>
            <h2 className="p1-reveal-title">
              Let’s find <em>out.</em>
            </h2>
            <p className="p1-reveal-proof">
              Economics undergrad at Hansraj. Started ZENSICK in May 2025 instead of applying for a
              summer internship. Scroll for the real work.
            </p>
          </div>

          <div className="p1-sceptic-strip" aria-hidden="true">
            <span>WAIT. WHO IS THIS GUY? — THE SCEPTIC // </span>
            <span>HAS ANYONE ACTUALLY PAID YOU? — THE SCEPTIC // </span>
            <span>WAIT. WHO IS THIS GUY? — THE SCEPTIC // </span>
          </div>
        </div>
      </section>

      {/* ACT 2: TANISH TEXTILE LOOM -> XY ESSENTIALS MOBILE CONVERSION */}
      <section className="p1-act2" aria-label="Prototype 1 work transformation">
        {/* Stage A: Tanish Creation Textile Blueprint */}
        <div className="p1-tanish-stage">
          <svg
            className="p1-loom-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[160, 320, 480, 640, 780].map((y) => (
              <line key={y} x1="0" y1={y} x2="1440" y2={y} stroke="rgba(17,17,19,0.09)" strokeWidth="1" />
            ))}
            {[240, 520, 820, 1120, 1320].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="900" stroke="rgba(255,77,26,0.14)" strokeWidth="1" />
            ))}
          </svg>

          <div className="p1-tanish-grid">
            <div className="p1-tanish-copy">
              <span className="p1-scene-tag">WORK SCENE A // TANISH CREATION (B2B TEXTILES)</span>
              <h2 className="p1-scene-h2">
                People don’t buy fabric because your Instagram looks pretty.
              </h2>
              <div className="p1-metrics-row">
                <div>
                  <strong>₹12,000/mo*</strong>
                  <span>Initial ad budget</span>
                </div>
                <div>
                  <strong>0 → 1,300+*</strong>
                  <span>Instagram in ~3 mos</span>
                </div>
                <div>
                  <strong>FirstCry India*</strong>
                  <span>Wholesale buyer order</span>
                </div>
                <div>
                  <strong>₹30L*</strong>
                  <span>Client-reported bulk order (not attributed to ads)</span>
                </div>
              </div>

              <div className="p1-scale-battle">
                <div className="p1-scale-row">
                  <span>BOUTIQUE OWNER (WRONG LEAD): FAST DM, TINY ORDER</span>
                  <div className="p1-track">
                    <div className="p1-fabric-bar-small" />
                  </div>
                </div>
                <div className="p1-scale-row">
                  <span>BULK MANUFACTURER (TARGET): SLOW COMMIT, INDUSTRIAL SCALE</span>
                  <div className="p1-track">
                    <div className="p1-fabric-bar-bulk" />
                  </div>
                </div>
              </div>
            </div>

            <div className="p1-tanish-artefacts">
              <div className="p1-photo-card p1-photo-float-a">
                <img src="/assets/zensick-os-desk.jpg" alt="ZENSICK OS workspace" />
                <span>ZENSICK OS // LEAD PIPELINE</span>
              </div>
              <div className="p1-photo-card p1-photo-float-b">
                <img src="/assets/desk-night.jpg" alt="Late night strategy desk" />
                <span>04:44 // STRATEGY BUILD</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stage B: XY Essentials Mobile Dark Wipe */}
        <div className="p1-xy-stage">
          <div className="p1-xy-inner">
            <div className="p1-xy-left">
              <span className="p1-scene-tag p1-scene-tag--acid">
                WORK SCENE B // XY ESSENTIALS (D2C SKINCARE)
              </span>
              <h2 className="p1-xy-h2">
                A skincare buyer decides alone, in seconds, on a phone.
              </h2>
              <p className="p1-xy-sub">
                Same agency. Completely opposite psychology. My part was figuring out what we should
                do, why, and where mobile intent was leaking—our performance team handled the ads.
              </p>
              <div className="p1-xy-roas">
                <span className="p1-xy-big">3.2x*</span>
                <span className="p1-xy-big-label">TEAM-LED PAID CAMPAIGN ROAS</span>
              </div>
            </div>

            <div className="p1-xy-phone">
              <div className="p1-phone-notch">MOBILE FUNNEL AUDIT // CONCEPTUAL</div>
              <div className="p1-phone-step">
                <span>01 / AD CLICK</span>
                <strong>Did the creative promise match the first screen?</strong>
              </div>
              <div className="p1-phone-step">
                <span>02 / LANDING PAGE</span>
                <strong>Built dedicated festive &amp; high-intent pages</strong>
              </div>
              <div className="p1-phone-step">
                <span>03 / TRUST &amp; PIXEL</span>
                <strong>Ingredient differentiation + clean conversion tracking</strong>
              </div>
              <div className="p1-xy-sceptic-stamp">
                SCEPTIC AUDIT: TEAM RESULT. NOT YOURS ALONE.
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .p1-root {
          background: #09090B;
          color: #F5F2EB;
          font-family: 'Space Grotesk', sans-serif;
          overflow-x: clip;
        }
        .p1-act1 {
          position: relative;
          height: 100vh;
          min-height: 680px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px clamp(20px, 4vw, 56px) 72px;
          background: #09090B;
        }
        .p1-topbar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding-right: 260px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: rgba(245, 242, 235, 0.64);
        }
        .p1-hero-center {
          margin-block: auto;
        }
        .p1-setup-line {
          margin: 0 0 18px;
          font-family: 'JetBrains Mono', monospace;
          font-size: clamp(0.85rem, 1.3vw, 1.05rem);
          color: #FF4D1A;
          line-height: 1.6;
        }
        .p1-setup-question {
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(2rem, 4.2vw, 4.1rem);
          color: #F5F2EB;
          display: inline-block;
          margin-top: 8px;
        }
        .p1-portfolio-word {
          margin: 0;
          display: flex;
          justify-content: space-between;
          width: 100%;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(2.15rem, 8.9vw, 9.2rem);
          line-height: 0.9;
          letter-spacing: -0.04em;
          color: #F5F2EB;
        }
        .p1-char {
          display: inline-block;
          will-change: transform, opacity;
        }
        .p1-bottom-cue {
          display: flex;
          justify-content: space-between;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: rgba(245, 242, 235, 0.56);
        }
        .p1-reveal-layer {
          position: absolute;
          inset: 0;
          background: #D9FF3E;
          color: #09090B;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px clamp(20px, 5vw, 72px);
          clip-path: inset(50% 0% 50% 0%);
          opacity: 0;
          visibility: hidden;
          will-change: clip-path, opacity;
        }
        .p1-reveal-inner {
          max-width: 1120px;
        }
        .p1-kicker-dark {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          font-weight: 700;
        }
        .p1-reveal-title {
          margin: 12px 0 20px;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(3.6rem, 9.5vw, 9.8rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
        }
        .p1-reveal-title em {
          font-family: 'Instrument Serif', serif;
          font-weight: 400;
          font-style: italic;
        }
        .p1-reveal-proof {
          max-width: 48ch;
          font-size: clamp(1.05rem, 1.5vw, 1.35rem);
          line-height: 1.45;
          margin: 0;
        }
        .p1-sceptic-strip {
          position: absolute;
          bottom: 86px;
          left: 0;
          white-space: nowrap;
          background: #09090B;
          color: #D9FF3E;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          padding: 10px 0;
          letter-spacing: 0.08em;
        }

        /* ACT 2 */
        .p1-act2 {
          position: relative;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
          background: #F7F5EE;
          color: #111113;
        }
        .p1-tanish-stage {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          padding: 40px clamp(20px, 4vw, 64px) 74px;
        }
        .p1-loom-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .p1-tanish-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.25fr 0.85fr;
          gap: clamp(24px, 4vw, 56px);
          width: 100%;
          align-items: center;
        }
        .p1-scene-tag {
          display: inline-block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.09em;
          color: #FF4D1A;
          font-weight: 700;
          margin-bottom: 12px;
        }
        .p1-scene-tag--acid {
          color: #D9FF3E;
        }
        .p1-scene-h2 {
          margin: 0 0 26px;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: clamp(2rem, 3.8vw, 3.7rem);
          line-height: 1.02;
          letter-spacing: -0.03em;
        }
        .p1-metrics-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 16px 24px;
          padding-block: 18px;
          border-top: 2px solid #111113;
          border-bottom: 1px solid rgba(17, 17, 19, 0.2);
          margin-bottom: 24px;
        }
        .p1-metrics-row strong {
          display: block;
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.3rem, 2.1vw, 1.9rem);
        }
        .p1-metrics-row span {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: #4D4B45;
        }
        .p1-scale-battle {
          display: grid;
          gap: 14px;
        }
        .p1-scale-row span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          margin-bottom: 6px;
        }
        .p1-track {
          height: 14px;
          background: rgba(17, 17, 19, 0.09);
        }
        .p1-fabric-bar-small {
          width: 7%;
          height: 100%;
          background: #111113;
        }
        .p1-fabric-bar-bulk {
          width: 100%;
          height: 100%;
          background: #FF4D1A;
          transform-origin: left center;
        }
        .p1-tanish-artefacts {
          display: grid;
          gap: 18px;
        }
        .p1-photo-card {
          background: #111113;
          color: #F7F5EE;
          padding: 8px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
        }
        .p1-photo-card img {
          width: 100%;
          height: 185px;
          object-fit: cover;
          display: block;
          filter: grayscale(100%) contrast(1.15);
          margin-bottom: 6px;
        }

        /* Stage B: XY Essentials */
        .p1-xy-stage {
          position: absolute;
          inset: 0;
          z-index: 5;
          background: #09090B;
          color: #F5F2EB;
          display: flex;
          align-items: center;
          padding: 40px clamp(20px, 4vw, 64px) 74px;
          clip-path: circle(0% at 74% 52%);
          will-change: clip-path;
        }
        .p1-xy-inner {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: clamp(24px, 4vw, 56px);
          width: 100%;
          align-items: center;
        }
        .p1-xy-h2 {
          margin: 0 0 16px;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(2.4rem, 4.4vw, 4.4rem);
          line-height: 0.98;
          font-weight: 400;
        }
        .p1-xy-sub {
          max-width: 48ch;
          color: #B4B0A8;
          margin: 0 0 28px;
          line-height: 1.55;
        }
        .p1-xy-big {
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(3.8rem, 7vw, 6.8rem);
          line-height: 0.9;
          color: #D9FF3E;
          display: block;
        }
        .p1-xy-big-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          letter-spacing: 0.08em;
          color: #F5F2EB;
        }
        .p1-xy-phone {
          border: 2px solid rgba(217, 255, 62, 0.45);
          background: #121216;
          padding: 22px;
          display: grid;
          gap: 14px;
          position: relative;
        }
        .p1-phone-notch {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: #D9FF3E;
          border-bottom: 1px solid rgba(255, 255, 255, 0.14);
          padding-bottom: 10px;
        }
        .p1-phone-step {
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 12px 14px;
        }
        .p1-phone-step span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.66rem;
          color: #9C9890;
          margin-bottom: 4px;
        }
        .p1-xy-sceptic-stamp {
          margin-top: 6px;
          background: #FF4D1A;
          color: #09090B;
          font-family: 'JetBrains Mono', monospace;
          font-weight: 700;
          font-size: 0.74rem;
          padding: 10px 14px;
          text-align: center;
        }

        @media (prefers-reduced-motion: reduce) {
          .p1-act1,
          .p1-act2 {
            height: auto;
            min-height: 100vh;
          }
          .p1-reveal-layer,
          .p1-xy-stage {
            position: relative;
            clip-path: none !important;
            margin-top: 32px;
          }
        }
        @media (max-width: 900px) {
          .p1-topbar { padding-right: 0; }
          .p1-tanish-grid,
          .p1-xy-inner {
            grid-template-columns: 1fr;
          }
          .p1-tanish-artefacts {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};
