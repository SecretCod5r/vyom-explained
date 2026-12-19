import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

interface Scene4MonoProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

const SCREEN_FRAMES = [
  {
    stage: '01 · CLICKING',
    tag: 'SCROLL STOP HOOK',
    title: '“Why risk my skin on a brand I met five seconds ago?”',
    note: 'Lead with an unmistakable problem hook instead of cute lifestyle wallpaper.',
  },
  {
    stage: '02 · CONSIDERING',
    tag: 'CUSTOM LANDING SCREEN',
    title: 'Campaign pages built for thumbs, zero generic store grids.',
    note: 'First mobile viewport matches the exact promise the ad clicked in on.',
  },
  {
    stage: '02 · CONSIDERING',
    tag: 'INGREDIENT PROOF',
    title: 'Give reasons to switch from whatever is in your shower.',
    note: 'Differentiated formulation proof stacked where thumbs pause.',
  },
  {
    stage: '03 · BUYING',
    tag: 'CHECKOUT & PIXEL LOOP',
    title: 'Clean conversion telemetry fed the performance team’s 3.2x* ROAS.',
    note: 'Strategy, pages and tracking aligned so winning ad sets scaled.',
  },
];

export const Scene4Mono: React.FC<Scene4MonoProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const phoneStageRef = useRef<HTMLDivElement | null>(null);
  const [badPageMode, setBadPageMode] = useState(false);
  const [starEgg, setStarEgg] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [badPageMode, starEgg]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      // Smooth red horizon beam along top seam without any clip-path ancestor wrapping the pinned container
      gsap.fromTo(
        '.m4-seam-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: '.m4-root',
            start: 'top 90%',
            end: 'top 25%',
            scrub: 0.45,
            refreshPriority: 12,
          },
        }
      );

      const proxy = { xy: 0 };
      gsap.to(proxy, {
        xy: 1,
        ease: 'none',
        onUpdate: () => {
          if (phoneStageRef.current) {
            phoneStageRef.current.style.setProperty('--xy', proxy.xy.toFixed(4));
          }
        },
        scrollTrigger: {
          trigger: '.m4-pinned',
          start: 'top top',
          end: '+=1150',
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 11,
        },
      });
    });

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      if (phoneStageRef.current) phoneStageRef.current.style.setProperty('--xy', '1');
    });

    return () => mm.revert();
  }, []);

  const toggleBadMode = () => {
    setBadPageMode((v) => !v);
    onInteract('v4_xy_badpage_toggle');
  };

  return (
    <section id="chapter-4" ref={rootRef} className="m4-root" aria-labelledby="m4-heading">
      <div className="m4-seam-bar" aria-hidden="true" />

      {/* Direct child of m4-root so GSAP position:fixed pinning is never trapped by clipPath or transforms */}
      <div ref={phoneStageRef} className={`m4-pinned ${badPageMode ? 'is-bad-mode' : ''}`}>
        <div className="m4-left">
          <div>
            <span className="v4-micro m4-idx">04. XY ESSENTIALS · D2C MENS SKINCARE</span>
            <h2 id="m4-heading" className="m4-headline">
              Why aren’t they buying?
            </h2>
            <p className="m4-quip">
              You get roughly four seconds while someone is half-watching Reels and waiting for
              dinner. Nobody wants a skincare manifesto.
            </p>
          </div>

          <div className="m4-roas-stage">
            <div className="m4-big-row">
              <div className="m4-big-num">3.2x</div>
              <button
                type="button"
                onClick={() => setStarEgg((s) => !s)}
                className="m4-star-btn"
                title="Why the asterisk?"
                aria-expanded={starEgg}
              >
                *
              </button>
            </div>
            {starEgg && (
              <span className="v4-micro m4-star-note">
                Asterisk rule: our whole performance + creative crew shipped this, not me alone.
              </span>
            )}
            <span className="v4-micro m4-big-cap">
              TEAM-ACHIEVED PAID ROAS · ILLUSTRATIVE MOBILE JOURNEY (CONCEPTUAL)
            </span>
            <p className="m4-honest-p">
              <HighlightableSentence
                id="v4-ch4-role"
                chapter="Chapter 4: Why aren't they buying?"
                plainText="I didn't sit there building every ad myself. My part was figuring out what we should do, why we should do it, and whether it was actually working. Our performance marketing team handled the ads."
                isHighlighted={isHighlighted('v4-ch4-role')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I didn’t sit there building every ad myself. My part was figuring out what we should
                do, why we should do it, and whether it was actually working. Our performance
                marketing team handled the ads.
              </HighlightableSentence>
            </p>
          </div>

          <div className="m4-bottom-meta v4-micro">
            <span>
              <span className="m4-red-sq" aria-hidden="true" />
              (Sceptic) Suspiciously competent. Tell me what you actually broke.
            </span>
            <a href="#chapter-5" className="m4-next-link">
              Chapter 5: the red pen ↓
            </a>
          </div>
        </div>

        <div className="m4-right">
          <div className="m4-device-controls">
            <div className="m4-phases v4-micro" aria-hidden="true">
              <span className="m4-ph-1">Clicking</span>
              <span>→</span>
              <span className="m4-ph-2">Considering</span>
              <span>→</span>
              <span className="m4-ph-3">Buying</span>
            </div>
            <button
              type="button"
              onClick={toggleBadMode}
              aria-pressed={badPageMode}
              className={`m4-sim-btn v4-micro ${badPageMode ? 'is-active' : ''}`}
            >
              {badPageMode ? 'Show campaign funnel' : 'Show generic homepage'}
            </button>
          </div>

          <div className="m4-phone-perspective">
            <div className="m4-phone-frame">
              <div className="m4-phone-notch v4-micro">
                <span>XY ESSENTIALS · ILLUSTRATIVE PHONE FLOW</span>
                <span className="m4-sec-readout">CONCEPTUAL</span>
              </div>

              {badPageMode ? (
                <div className="m4-bad-screen">
                  <span className="v4-micro m4-bad-badge">GENERIC STORE HOMEPAGE</span>
                  <strong>“Welcome to our store. Browse 28 products and three vague banners.”</strong>
                  <p>Clicking happened. Considering died in 1.4 seconds.</p>
                </div>
              ) : (
                <div className="m4-viewport">
                  <div className="m4-reel-strip">
                    {SCREEN_FRAMES.map((f) => (
                      <div key={f.tag} className="m4-frame">
                        <div className="m4-frame-top v4-micro">
                          <span>{f.stage}</span>
                          <span>{f.tag}</span>
                        </div>
                        <strong>{f.title}</strong>
                        <p>{f.note}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="m4-phone-progress" aria-hidden="true">
                <div className="m4-phone-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .m4-root { position: relative; background: var(--m-dark); color: var(--m-on-dark); }
        .m4-seam-bar {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--m-accent);
          transform-origin: left center;
          z-index: 6;
        }
        .m4-pinned {
          --xy: 0;
          position: relative;
          height: 100vh;
          padding: 28px clamp(20px, 3vw, 44px) 68px;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: clamp(20px, 3.5vw, 52px);
          overflow: hidden;
        }
        .m4-left { display: flex; flex-direction: column; justify-content: space-between; }
        .m4-idx { display: block; color: var(--m-muted); margin-bottom: 8px; }
        .m4-headline { margin: 0; font-size: clamp(2rem, 4vw, 3.9rem); font-weight: 700; line-height: 0.95; letter-spacing: -0.045em; }
        .m4-quip { margin: 10px 0 0; max-width: 50ch; color: var(--m-muted-dark); font-size: 0.94rem; }

        .m4-roas-stage { display: grid; gap: 6px; }
        .m4-big-row { display: inline-flex; align-items: baseline; }
        .m4-big-num { font-size: clamp(3.8rem, 7.8vw, 7rem); font-weight: 700; letter-spacing: -0.06em; line-height: 0.85; color: var(--m-on-dark); }
        .m4-star-btn {
          appearance: none;
          background: none;
          border: none;
          padding: 0 4px;
          font-size: clamp(2.8rem, 5.5vw, 5rem);
          font-weight: 700;
          line-height: 0.85;
          color: var(--m-accent);
          cursor: pointer;
        }
        .m4-star-note { color: var(--m-on-dark); font-size: 10.5px; }
        .m4-big-cap { color: var(--m-accent); font-size: 10.5px; }
        .m4-honest-p { margin: 4px 0 0; max-width: 54ch; font-size: 0.94rem; color: var(--m-on-dark); }

        .m4-bottom-meta { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; border-top: 1px solid var(--m-line-dark); padding-top: 12px; }
        .m4-bottom-meta > span { display: inline-flex; align-items: center; gap: 9px; }
        .m4-red-sq { width: 7px; height: 7px; background: var(--m-accent); }
        .m4-next-link { color: var(--m-on-dark); text-decoration: underline; text-underline-offset: 4px; }
        .m4-next-link:hover { color: var(--m-accent); }

        .m4-right { display: flex; flex-direction: column; justify-content: center; gap: 12px; }
        .m4-device-controls { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
        .m4-phases { display: inline-flex; align-items: center; gap: 8px; font-size: 10.5px; color: var(--m-muted); }
        .m4-ph-1 { color: var(--m-on-dark); }
        .m4-ph-2 { color: rgba(255, 255, 255, calc(0.4 + var(--xy) * 0.6)); }
        .m4-ph-3 { color: var(--m-accent); opacity: calc(0.35 + var(--xy) * 0.65); }

        .m4-sim-btn {
          appearance: none;
          background: transparent;
          color: var(--m-on-dark);
          border: 1px solid var(--m-line-dark);
          padding: 6px 11px;
          font-size: 10.5px;
          cursor: pointer;
        }
        .m4-sim-btn:hover,
        .m4-sim-btn.is-active { border-color: var(--m-accent); background: var(--m-accent); color: #FFFFFF; }

        .m4-phone-perspective { perspective: 1100px; display: flex; justify-content: center; }
        .m4-phone-frame {
          width: 100%;
          max-width: 440px;
          height: clamp(320px, 52vh, 450px);
          background: var(--m-dark-surface);
          border: 2px solid var(--m-line-dark);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transform: rotateY(calc((var(--xy) - 0.5) * -9deg)) rotateX(calc((var(--xy) - 0.5) * 4deg));
          transition: transform 80ms linear;
        }
        .m4-phone-notch { display: flex; justify-content: space-between; padding: 10px 14px; border-bottom: 1px solid var(--m-line-dark); font-size: 10px; color: var(--m-muted); }
        .m4-sec-readout { color: var(--m-accent); }

        .m4-viewport { flex: 1; overflow: hidden; position: relative; }
        .m4-reel-strip { height: 220%; display: grid; grid-template-rows: repeat(4, 1fr); transform: translateY(calc(var(--xy) * -54%)); }
        .m4-frame { padding: 14px 18px; border-bottom: 1px solid var(--m-line-dark); display: grid; gap: 5px; align-content: center; }
        .m4-frame-top { display: flex; justify-content: space-between; font-size: 10px; color: var(--m-accent); }
        .m4-frame strong { font-size: 1rem; letter-spacing: -0.02em; }
        .m4-frame p { margin: 0; font-size: 0.84rem; color: var(--m-muted-dark); }

        .m4-bad-screen { flex: 1; padding: 24px 20px; background: var(--m-dark); display: grid; align-content: center; gap: 10px; border-left: 3px solid var(--m-accent); }
        .m4-bad-badge { color: var(--m-accent); font-size: 10px; }
        .m4-bad-screen strong { font-size: 1.15rem; line-height: 1.25; }
        .m4-bad-screen p { margin: 0; color: var(--m-muted); font-size: 0.88rem; }

        .m4-phone-progress { height: 3px; background: var(--m-line-dark); }
        .m4-phone-fill { height: 100%; background: var(--m-accent); transform-origin: left center; transform: scaleX(var(--xy)); }

        @media (prefers-reduced-motion: reduce) {
          .m4-pinned { height: auto; }
          .m4-phone-frame { transform: none !important; }
          .m4-reel-strip { height: auto; transform: none !important; }
        }
        @media (max-width: 900px) {
          .m4-pinned { height: auto; grid-template-columns: 1fr; padding-block: 52px 72px; }
          .m4-phone-frame { height: auto; transform: none !important; }
          .m4-reel-strip { height: auto; transform: none !important; }
        }
      `}</style>
    </section>
  );
};
