import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_CHARS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O', '?'];

interface ColdOpenCMProps {
  onInteract: (id: string) => void;
}

export const ColdOpenCM: React.FC<ColdOpenCMProps> = ({ onInteract }) => {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.cm0-stage',
          start: 'top top',
          end: '+=1350',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
          onLeave: () => onInteract('cold_open_detonated'),
        },
      });

      tl.to('.cm0-setup', { y: -36, opacity: 0.15, duration: 0.32 }, 0)
        .to(
          '.cm0-char-even',
          {
            yPercent: -145,
            x: (i) => (i - 2) * 24,
            rotation: (i) => (i % 2 === 0 ? -16 : 14),
            scale: 1.3,
            opacity: 0,
            stagger: 0.025,
            duration: 0.55,
            ease: 'power3.in',
          },
          0.04
        )
        .to(
          '.cm0-char-odd',
          {
            yPercent: 150,
            x: (i) => (i - 2) * -22,
            rotation: (i) => (i % 2 === 0 ? 15 : -14),
            scale: 0.72,
            opacity: 0,
            stagger: 0.025,
            duration: 0.55,
            ease: 'power3.in',
          },
          0.04
        )
        .fromTo(
          '.cm0-core',
          { clipPath: 'inset(50% 0% 50% 0%)', autoAlpha: 0 },
          { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, duration: 0.55, ease: 'power2.inOut' },
          0.16
        )
        .fromTo(
          '.cm0-core-title',
          { y: 60, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.42, ease: 'power3.out' },
          0.36
        )
        .fromTo(
          '.cm0-ticker',
          { xPercent: 20, opacity: 0 },
          { xPercent: -14, opacity: 1, duration: 0.55, ease: 'none' },
          0.42
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onInteract]);

  return (
    <header id="cold-open" ref={rootRef} className="cm0-root">
      <div className="cm0-stage">
        <div className="cm0-topbar">
          <div className="cm0-brand">
            <strong>VYOM, EXPLAINED.</strong>
            <span>/ THE ANTI-PORTFOLIO</span>
            <span>/ DELHI</span>
          </div>
        </div>

        <div className="cm0-center">
          <p className="cm0-setup">
            <span className="cm0-kicker">Quick experiment before you read anything.</span>
            <span className="cm0-prompt">Can I make you forget you’re reading a</span>
          </p>

          <h1
            className="cm0-word"
            aria-label="Can I make you forget you're reading a portfolio?"
          >
            {PORTFOLIO_CHARS.map((ch, idx) => (
              <span
                key={idx}
                className={`cm0-char ${idx % 2 === 0 ? 'cm0-char-even' : 'cm0-char-odd'}`}
              >
                {ch}
              </span>
            ))}
          </h1>
        </div>

        <div className="cm0-foot">
          <p className="cm0-proof">
            <strong>Founder of ZENSICK</strong>, since May 2025 · Previously{' '}
            <strong>Head of Marketing at Veyora</strong>, Jun–Oct 2025 ·{' '}
            <strong>Economics at Hansraj College</strong>, Delhi University.
          </p>
          <a href="#chapter-1" className="cm0-cue">
            Scroll to detonate ↓
          </a>
        </div>

        {/* Acid Chartreuse Core Revealed When PORTFOLIO? Tears Open */}
        <div className="cm0-core">
          <div className="cm0-core-inner">
            <span className="cm0-core-tag">HOOK 01 // EXPERIMENT LIVE</span>
            <h2 className="cm0-core-title">
              Let’s find <em>out.</em>
            </h2>
            <p className="cm0-core-copy">
              I take my work seriously. I do not take myself too seriously. Keep scrolling—it gets
              much more specific.
            </p>
          </div>

          <div className="cm0-ticker" aria-hidden="true">
            <span>“WHO THE HELL IS THIS GUY?” — VISITOR, HOPEFULLY // </span>
            <span>“WAIT. YOU ACTUALLY STARTED A COMPANY?” — THE SCEPTIC // </span>
            <span>“WHO THE HELL IS THIS GUY?” — VISITOR, HOPEFULLY // </span>
          </div>
        </div>
      </div>

      <style>{`
        .cm0-stage {
          position: relative;
          height: 100vh;
          min-height: 660px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px clamp(20px, 4vw, 60px) 70px;
          background: #09090C;
          overflow: hidden;
        }
        .cm0-topbar {
          padding-right: 260px;
          padding-bottom: 14px;
          border-bottom: 1px solid rgba(245, 242, 235, 0.14);
        }
        .cm0-brand {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          letter-spacing: 0.08em;
          color: #A9A49A;
        }
        .cm0-brand strong {
          color: #F5F2EB;
        }
        .cm0-center {
          margin-block: auto;
        }
        .cm0-setup {
          margin: 0 0 14px;
          display: grid;
          gap: 8px;
        }
        .cm0-kicker {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.8rem;
          color: #FF4D1A;
        }
        .cm0-prompt {
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(2rem, 4.3vw, 4.2rem);
          line-height: 1.08;
          color: #F5F2EB;
        }
        .cm0-word {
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
        .cm0-char {
          display: inline-block;
          will-change: transform, opacity;
        }
        .cm0-foot {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-end;
          gap: 16px;
          padding-top: 16px;
          border-top: 1px solid rgba(245, 242, 235, 0.14);
        }
        .cm0-proof {
          margin: 0;
          font-size: 0.88rem;
          color: #A9A49A;
          max-width: 68ch;
        }
        .cm0-proof strong {
          color: #F5F2EB;
          font-weight: 600;
        }
        .cm0-cue {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          color: #D9FF3E;
          text-decoration: none;
          border: 1px solid rgba(217, 255, 62, 0.45);
          padding: 8px 14px;
        }
        .cm0-core {
          position: absolute;
          inset: 0;
          background: #D9FF3E;
          color: #09090C;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px clamp(20px, 5vw, 72px);
          clip-path: inset(50% 0% 50% 0%);
          opacity: 0;
          visibility: hidden;
          will-change: clip-path, opacity;
        }
        .cm0-core-inner {
          max-width: 1080px;
        }
        .cm0-core-tag {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          font-weight: 700;
          letter-spacing: 0.1em;
        }
        .cm0-core-title {
          margin: 10px 0 18px;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(3.6rem, 9.5vw, 9.5rem);
          line-height: 0.92;
          letter-spacing: -0.04em;
        }
        .cm0-core-title em {
          font-family: 'Instrument Serif', serif;
          font-weight: 400;
          font-style: italic;
        }
        .cm0-core-copy {
          margin: 0;
          max-width: 46ch;
          font-size: clamp(1.08rem, 1.5vw, 1.35rem);
          line-height: 1.45;
        }
        .cm0-ticker {
          position: absolute;
          bottom: 76px;
          left: 0;
          white-space: nowrap;
          background: #09090C;
          color: #D9FF3E;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.82rem;
          padding: 10px 0;
          letter-spacing: 0.08em;
        }
        @media (prefers-reduced-motion: reduce) {
          .cm0-stage { height: auto; }
          .cm0-core {
            position: relative;
            clip-path: none !important;
            opacity: 1 !important;
            visibility: visible !important;
            margin-top: 28px;
          }
          .cm0-ticker { position: static; margin-top: 24px; overflow: hidden; }
        }
        @media (max-width: 760px) {
          .cm0-topbar { padding-right: 0; }
        }
      `}</style>
    </header>
  );
};
