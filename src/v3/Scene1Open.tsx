import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PORTFOLIO_LETTERS = ['p', 'o', 'r', 't', 'f', 'o', 'l', 'i', 'o', '?'];

export const Scene1Open: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.s1-pinned',
          start: 'top top',
          end: '+=1250',
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to('.s1-intro-note', { y: -24, opacity: 0.2, duration: 0.3 }, 0)
        .to(
          '.s1-letter-a',
          {
            yPercent: -120,
            rotation: -14,
            opacity: 0,
            stagger: 0.025,
            duration: 0.45,
            ease: 'power3.in',
          },
          0.04
        )
        .to(
          '.s1-letter-b',
          {
            yPercent: 125,
            rotation: 12,
            opacity: 0,
            stagger: 0.025,
            duration: 0.45,
            ease: 'power3.in',
          },
          0.04
        )
        // Bold full-bleed Vermilion paper sweep
        .fromTo(
          '.s1-vermilion-curtain',
          { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', autoAlpha: 0 },
          {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            autoAlpha: 1,
            duration: 0.52,
            ease: 'power2.inOut',
          },
          0.16
        )
        .fromTo(
          '.s1-reveal-headline',
          { y: 48, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.38, ease: 'power3.out' },
          0.38
        )
        .fromTo(
          '.s1-reveal-sub',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.32 },
          0.5
        )
        .fromTo(
          '.s1-sceptic-enter',
          { x: 60, opacity: 0, rotation: 2 },
          { x: 0, opacity: 1, rotation: -1.4, duration: 0.32, ease: 'power2.out' },
          0.62
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={rootRef} className="s1-root" aria-label="Opening experiment">
      <div className="s1-pinned">
        {/* Clean Human Studio Masthead */}
        <div className="s1-topbar">
          <div className="s1-brand">
            <strong>Vyom, Explained.</strong>
          </div>
        </div>

        {/* Scene 1 Opening Composition */}
        <div className="v3-container s1-stage">
          <p className="s1-intro-note">Quick experiment before you read anything.</p>

          <h1 className="s1-headline v3-display">
            Can I make you forget you’re reading a{' '}
            <span className="s1-portfolio-word">
              {PORTFOLIO_LETTERS.map((ch, idx) => (
                <span
                  key={idx}
                  className={`s1-letter ${idx % 2 === 0 ? 's1-letter-a' : 's1-letter-b'}`}
                >
                  {ch}
                </span>
              ))}
            </span>
          </h1>
        </div>

        {/* Bottom Proof Colophon */}
        <div className="v3-container s1-foot">
          <p className="s1-proof">
            Founder of ZENSICK. Previously Head of Marketing at Veyora. Economics at Hansraj
            College.
          </p>
          <a href="#scene-2" className="s1-scroll-cue">
            Keep scrolling ↓
          </a>
        </div>

        {/* Full-Bleed Vermilion Curtain Reveal */}
        <div className="s1-vermilion-curtain">
          <div className="v3-container s1-curtain-inner">
            <h2 className="s1-reveal-headline v3-display">Let’s find out.</h2>
            <p className="s1-reveal-sub">
              I take my work seriously. I don’t take myself too seriously. Everything below is what
              happened when an undergraduate economics degree got out of hand.
            </p>
            <div className="s1-sceptic-enter">
              <div className="v3-sceptic-slip">
                <strong>The sceptic</strong>
                <span>“Bold opening. Go on then.”</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .s1-pinned {
          position: relative;
          height: 100vh;
          min-height: 660px;
          background: var(--v3-chalk);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-bottom: 32px;
          overflow: hidden;
        }
        .s1-topbar {
          padding: 24px clamp(22px, 4.2vw, 64px) 0;
        }
        .s1-brand {
          font-family: 'Bricolage Grotesque', sans-serif;
          font-size: 1.18rem;
          font-weight: 700;
          letter-spacing: -0.02em;
        }
        .s1-stage {
          margin-block: auto;
        }
        .s1-intro-note {
          margin: 0 0 18px;
          color: var(--v3-vermilion);
          font-weight: 600;
          font-size: clamp(0.95rem, 1.2vw, 1.1rem);
        }
        .s1-headline {
          margin: 0;
          font-weight: 700;
          font-size: clamp(2.85rem, 7.1vw, 6.8rem);
          line-height: 0.96;
          max-width: 15ch;
          color: var(--v3-ink);
        }
        .s1-portfolio-word {
          display: inline-flex;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-weight: 400;
          color: var(--v3-vermilion);
          padding-left: 0.04em;
        }
        .s1-letter {
          display: inline-block;
          will-change: transform, opacity;
        }
        .s1-foot {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: baseline;
          gap: 16px;
          padding-top: 18px;
          border-top: 1px solid var(--v3-rule);
        }
        .s1-proof {
          margin: 0;
          font-size: 0.94rem;
          color: var(--v3-ink-soft);
        }
        .s1-scroll-cue {
          font-weight: 600;
          font-size: 0.9rem;
          color: var(--v3-ink);
          text-decoration: none;
          border-bottom: 2px solid var(--v3-vermilion);
          padding-bottom: 2px;
        }

        /* Vermilion Full-Bleed Reveal */
        .s1-vermilion-curtain {
          position: absolute;
          inset: 0;
          z-index: 4;
          background: var(--v3-vermilion);
          color: var(--v3-chalk);
          display: flex;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          will-change: clip-path, opacity;
        }
        .s1-curtain-inner {
          display: grid;
          gap: 24px;
        }
        .s1-reveal-headline {
          margin: 0;
          font-size: clamp(4rem, 10.5vw, 10.5rem);
          font-weight: 800;
          line-height: 0.9;
        }
        .s1-reveal-sub {
          margin: 0;
          max-width: 44ch;
          font-size: clamp(1.1rem, 1.55vw, 1.4rem);
          color: rgba(248, 246, 241, 0.92);
        }
        .s1-sceptic-enter {
          margin-top: 10px;
        }
        @media (prefers-reduced-motion: reduce) {
          .s1-pinned { height: auto; }
          .s1-vermilion-curtain {
            position: relative;
            opacity: 1 !important;
            visibility: visible !important;
            clip-path: none !important;
            padding-block: 64px;
          }
        }
      `}</style>
    </header>
  );
};
