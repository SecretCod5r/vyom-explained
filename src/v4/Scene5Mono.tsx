import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightableSentence } from '../components/HighlightableSentence';
import { SITE_META } from '../data/siteConfig';

gsap.registerPlugin(ScrollTrigger);

interface Scene5MonoProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

const AUDIT_ITEMS = [
  {
    big: '3.2x ROAS',
    stamp: 'TEAM ACHIEVEMENT',
    kind: 'slash' as const,
    note: 'I set direction, pages and tracking. Performance team pulled the triggers.',
  },
  {
    big: 'WHOLESALE LEADS',
    stamp: 'BOUTIQUE FLOOD',
    kind: 'cross' as const,
    note: 'At Tanish, enquiries spiked then drifted to small boutique buyers. Loose targeting on us, owned openly.',
  },
  {
    big: '₹30 LAKH ORDER',
    stamp: 'ONLINE CHANNEL, NOT SOLO AD ROAS',
    kind: 'circle' as const,
    note: 'Client-reported ₹30L bulk sale came through the online presence we built from zero. Still not claiming a silly 250x ad-only ROAS ratio.',
  },
  {
    big: 'SMART DECKS',
    stamp: 'NOT EXECUTION',
    kind: 'underline' as const,
    note: 'Diagnosing a problem takes an hour. Getting copy, creatives, ops and pixels aligned takes months.',
  },
];

export const Scene5Mono: React.FC<Scene5MonoProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [honestPen, setHonestPen] = useState(true);
  const [vinylNotesOpen, setVinylNotesOpen] = useState(false);
  const [novelHintOpen, setNovelHintOpen] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [vinylNotesOpen, novelHintOpen, honestPen]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.m5-red-spine',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.m5-root',
            start: 'top 85%',
            end: 'bottom 85%',
            scrub: true,
            refreshPriority: 9,
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.m5-pinned-audit',
          start: 'top top',
          end: '+=1050',
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 8,
        },
      });

      tl.fromTo('.m5-hijack-strip', { xPercent: 12, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.25, ease: 'power3.out' }, 0)
        .fromTo('.m5-draw-path', { strokeDashoffset: 900 }, { strokeDashoffset: 0, stagger: 0.14, duration: 0.48, ease: 'power2.inOut' }, 0.05)
        .fromTo('.m5-stamp-badge', { scale: 1.75, opacity: 0, rotation: -8 }, { scale: 1, opacity: 1, rotation: -2, stagger: 0.14, duration: 0.35, ease: 'power3.out' }, 0.16)
        .fromTo('.m5-audit-truth', { y: 12, opacity: 0.18 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.35 }, 0.2);
    });

    return () => mm.revert();
  }, []);

  const togglePen = () => {
    setHonestPen((prev) => !prev);
    onInteract('v4_redpen_toggle');
  };

  return (
    <section
      id="chapter-5"
      ref={rootRef}
      className={`m5-root ${honestPen ? 'is-pen-on' : 'is-pen-off'}`}
      aria-labelledby="m5-heading"
    >
      <div className="m5-red-spine" aria-hidden="true" />

      <div className="m5-pinned-audit">
        <div className="m5-head">
          <div className="m5-meta">
            <span className="v4-micro m5-idx">05. SELF AUDIT · RED PEN</span>
            <button
              type="button"
              onClick={togglePen}
              aria-pressed={honestPen}
              className="m5-pen-toggle v4-micro"
            >
              {honestPen ? 'Red pen marks: on' : 'Pretend everything worked'}
            </button>
          </div>

          <div>
            <div className="m5-title-bar">
              <h2 id="m5-heading" className="m5-headline">
                What did you get wrong?
              </h2>
              <span className="m5-hijack-strip v4-micro" aria-hidden="true">
                <span className="m5-sq-hijack" /> SCEPTIC HIJACK: CHECK THE FOOTNOTES
              </span>
            </div>
            {!honestPen ? (
              <p className="m5-fake-banner">
                Pretend mode enabled: every ad click turned into a billionaire founder, zero team
                existed, and ROAS invented itself. (Turn the red pen back on before interviews.)
              </p>
            ) : (
              <p className="m5-quip">
                Skipping the fake humblebrag about working too hard. Here is the actual red ink on
                my earlier claims.
              </p>
            )}
          </div>
        </div>

        <div className="m5-stage-rows">
          {AUDIT_ITEMS.map((item, i) => (
            <div key={item.big} className="m5-stage-row">
              <div className="m5-big-claim">
                <span className="m5-big-word">{item.big}</span>
                {item.kind === 'slash' && (
                  <svg className="m5-ink-svg" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      className="m5-draw-path"
                      d="M -10 24 Q 280 12 610 19"
                      fill="none"
                      stroke="#E12D1E"
                      strokeWidth="4.5"
                      strokeDasharray="900"
                      strokeDashoffset="900"
                    />
                  </svg>
                )}
                {item.kind === 'cross' && (
                  <svg className="m5-ink-svg" viewBox="0 0 600 48" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      className="m5-draw-path"
                      d="M -5 10 Q 300 22 605 38 M -5 36 Q 310 24 605 12"
                      fill="none"
                      stroke="#E12D1E"
                      strokeWidth="3.8"
                      strokeDasharray="900"
                      strokeDashoffset="900"
                    />
                  </svg>
                )}
                {item.kind === 'circle' && (
                  <svg className="m5-ink-svg m5-ink-oval" viewBox="0 0 600 76" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      className="m5-draw-path"
                      d="M 28 16 C 180 2, 460 2, 578 24 C 594 52, 440 72, 260 70 C 80 68, 8 48, 22 22 C 30 12, 110 8, 180 10"
                      fill="none"
                      stroke="#E12D1E"
                      strokeWidth="3.5"
                      strokeDasharray="900"
                      strokeDashoffset="900"
                    />
                  </svg>
                )}
                {item.kind === 'underline' && (
                  <svg className="m5-ink-svg m5-ink-under" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      className="m5-draw-path"
                      d="M 0 10 Q 280 5 600 9 M 8 18 Q 310 13 590 17"
                      fill="none"
                      stroke="#E12D1E"
                      strokeWidth="3.2"
                      strokeDasharray="900"
                      strokeDashoffset="900"
                    />
                  </svg>
                )}
              </div>

              <div className={`m5-right-col ${honestPen ? 'is-on' : 'is-off'}`}>
                <span className="v4-micro m5-stamp-badge">{item.stamp}</span>
                <p className="m5-audit-truth">
                  {i === 1 ? (
                    <HighlightableSentence
                      id="v4-ch5-leads"
                      chapter="Chapter 5: What did you get wrong?"
                      plainText={item.note}
                      isHighlighted={isHighlighted('v4-ch5-leads')}
                      highlighterMode={highlighterMode}
                      onToggle={onToggleHighlight}
                    >
                      {item.note}
                    </HighlightableSentence>
                  ) : (
                    item.note
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tactile Vinyl + Novel Easter Egg Band */}
      <div className="m5-interlude-band">
        <button
          type="button"
          className="m5-vinyl-btn"
          onClick={() => {
            setVinylNotesOpen((v) => !v);
            onInteract('v4_easter_vinyl');
          }}
          aria-expanded={vinylNotesOpen}
          title="Click for liner notes"
        >
          <div className="m5-vinyl-disc">
            <div className="m5-vinyl-core" />
          </div>
          <span className="v4-micro m5-vinyl-hint">{vinylNotesOpen ? 'Hide note' : 'Liner note'}</span>
        </button>

        <div className="m5-interlude-copy">
          <span className="v4-micro m5-idx">PERSONAL DETOUR · NO AUTOPLAY</span>
          <h3>Brain melted by self-criticism? Take thirty seconds.</h3>
          <p>
            Outside client work, I produce instrumental tracks in FL Studio on{' '}
            <a
              href={SITE_META.spotifyTrackUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="m5-link"
            >
              Spotify
            </a>{' '}
            (alongside playing guitar and writing songs) and am slowly writing{' '}
            <button
              type="button"
              onClick={() => {
                setNovelHintOpen((n) => !n);
                onInteract('v4_easter_novel');
              }}
              className="m5-inline-easter"
            >
              <em>Andrew Spears and The Blade Phantom</em>
            </button>
            .
          </p>
          {vinylNotesOpen && (
            <p className="m5-easter-note v4-micro">
              Easter egg: made in FL Studio because spreadsheets needed an antidote. Zero vocals,
              zero AI audio.
            </p>
          )}
          {novelHintOpen && (
            <p className="m5-easter-note v4-micro">
              Novel status: still held hostage somewhere around Chapter 14. Release date:
              eventually.
            </p>
          )}
        </div>

        <div className="m5-sceptic-col v4-micro">
          <span>
            <span className="m5-red-sq" aria-hidden="true" />
            (Sceptic) Honest enough. What about the unglamorous work nobody screenshots?
          </span>
          <a href="#chapter-6" className="m5-link">
            Enter Chapter 6 ↓
          </a>
        </div>
      </div>

      <style>{`
        .m5-root {
          position: relative;
          background: var(--m-light);
          color: var(--m-ink);
          border-top: 2px solid var(--m-accent);
        }
        .m5-red-spine {
          position: absolute;
          top: 0;
          left: clamp(20px, 3vw, 44px);
          width: 3px;
          height: 100%;
          background: var(--m-accent);
          transform-origin: top center;
          pointer-events: none;
          z-index: 4;
        }
        .m5-pinned-audit {
          height: 100vh;
          padding: 26px clamp(20px, 3vw, 44px) 66px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
        }
        .m5-head { display: grid; grid-template-columns: 1fr 3fr; gap: 16px; align-items: start; }
        .m5-meta { display: grid; gap: 10px; justify-items: start; padding-top: 6px; }
        .m5-idx { color: var(--m-accent); font-weight: 500; }
        .m5-pen-toggle {
          appearance: none;
          background: var(--m-accent);
          color: #FFFFFF;
          border: 1px solid var(--m-accent);
          padding: 6px 10px;
          font-size: 10.5px;
          cursor: pointer;
        }
        .m5-root.is-pen-off .m5-pen-toggle {
          background: var(--m-surface);
          color: var(--m-ink);
          border-color: var(--m-line-light);
        }
        .m5-title-bar {
          padding-left: clamp(8px, 1.5vw, 22px);
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .m5-headline {
          margin: 0;
          font-size: clamp(2rem, 3.8vw, 3.8rem);
          font-weight: 700;
          line-height: 0.96;
          letter-spacing: -0.045em;
        }
        .m5-hijack-strip {
          border: 1px solid var(--m-accent);
          background: var(--m-surface);
          color: var(--m-accent);
          padding: 5px 10px;
          font-size: 10px;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .m5-sq-hijack { width: 7px; height: 7px; background: var(--m-accent); display: inline-block; flex-shrink: 0; }
        .m5-quip,
        .m5-fake-banner {
          margin: 8px 0 0;
          padding-left: clamp(8px, 1.5vw, 22px);
          max-width: 58ch;
          font-size: 0.94rem;
          color: var(--m-muted);
        }
        .m5-fake-banner { color: var(--m-accent); font-weight: 500; }

        .m5-stage-rows { display: grid; }
        .m5-stage-row {
          display: grid;
          grid-template-columns: 1.15fr 1.85fr;
          gap: 18px;
          padding-block: 16px;
          border-top: 1px solid var(--m-line-light);
          align-items: center;
        }
        .m5-stage-row:last-child { border-bottom: 1px solid var(--m-line-light); }
        .m5-big-claim { position: relative; display: inline-block; width: fit-content; }
        .m5-big-word { font-size: clamp(1.35rem, 2.7vw, 2.55rem); font-weight: 700; letter-spacing: -0.04em; line-height: 1; }
        .m5-ink-svg {
          position: absolute;
          left: -4%;
          top: 50%;
          width: 108%;
          height: 28px;
          transform: translateY(-50%);
          pointer-events: none;
          transition: opacity 180ms ease;
        }
        .m5-ink-oval { height: 64px; left: -6%; width: 112%; }
        .m5-ink-under { top: auto; bottom: -12px; transform: none; height: 18px; }
        .m5-root.is-pen-off .m5-ink-svg { opacity: 0; }

        .m5-right-col { display: grid; gap: 5px; transition: opacity 200ms ease, filter 200ms ease; }
        .m5-right-col.is-off { opacity: 0.14; filter: blur(2px); }
        .m5-stamp-badge {
          width: fit-content;
          color: var(--m-accent);
          border: 1.5px solid var(--m-accent);
          padding: 2px 7px;
          font-size: 10px;
          font-weight: 600;
        }
        .m5-audit-truth { margin: 0; font-size: 0.92rem; max-width: 56ch; }

        .m5-interlude-band {
          border-top: 1px solid var(--m-line-light);
          padding: 36px clamp(20px, 3vw, 44px) 52px;
          padding-right: 190px;
          display: grid;
          grid-template-columns: auto 1.4fr 1fr;
          gap: 28px;
          align-items: center;
        }
        .m5-vinyl-btn {
          appearance: none;
          background: none;
          border: none;
          padding: 0;
          display: grid;
          justify-items: center;
          gap: 6px;
          cursor: pointer;
          color: var(--m-muted);
        }
        .m5-vinyl-btn:hover { color: var(--m-accent); }
        .m5-vinyl-disc {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: repeating-radial-gradient(circle at center, #111111 0 3px, #2b2b2b 3px 5px);
          display: flex;
          align-items: center;
          justify-content: center;
          animation: v4Spin 8s linear infinite;
        }
        .m5-vinyl-core { width: 18px; height: 18px; border-radius: 50%; background: var(--m-accent); border: 3px solid #FFFFFF; }
        .m5-vinyl-hint { font-size: 9.5px; }
        @keyframes v4Spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .m5-interlude-copy h3 { margin: 4px 0 6px; font-size: 1.25rem; font-weight: 600; letter-spacing: -0.02em; }
        .m5-interlude-copy p { margin: 0; font-size: 0.9rem; color: var(--m-muted); max-width: 52ch; }
        .m5-inline-easter {
          appearance: none;
          background: none;
          border: none;
          padding: 0;
          font: inherit;
          color: var(--m-ink);
          text-decoration: underline dotted;
          text-underline-offset: 4px;
          cursor: pointer;
        }
        .m5-inline-easter:hover { color: var(--m-accent); }
        .m5-easter-note { margin-top: 8px !important; color: var(--m-accent) !important; font-size: 11px !important; }

        .m5-sceptic-col { display: grid; gap: 10px; justify-items: start; }
        .m5-sceptic-col > span { display: inline-flex; align-items: center; gap: 8px; font-weight: 500; }
        .m5-red-sq { width: 7px; height: 7px; background: var(--m-accent); flex-shrink: 0; }
        .m5-link { color: var(--m-ink); text-decoration: underline; text-underline-offset: 4px; }
        .m5-link:hover { color: var(--m-accent); }

        @media (prefers-reduced-motion: reduce) {
          .m5-pinned-audit { height: auto; }
          .m5-draw-path { stroke-dashoffset: 0 !important; }
          .m5-stamp-badge { opacity: 1 !important; transform: none !important; }
          .m5-audit-truth { opacity: 1 !important; }
          .m5-hijack-strip { opacity: 1 !important; transform: none !important; }
          .m5-vinyl-disc { animation: none; }
        }
        @media (max-width: 900px) {
          .m5-pinned-audit { height: auto; min-height: auto; padding-block: 52px; gap: 22px; }
          .m5-head, .m5-stage-row, .m5-interlude-band { grid-template-columns: 1fr; padding-right: 20px; }
          .m5-title-bar, .m5-quip, .m5-fake-banner { padding-left: 0; }
        }
      `}</style>
    </section>
  );
};
