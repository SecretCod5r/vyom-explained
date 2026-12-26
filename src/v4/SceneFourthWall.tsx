import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FOURTH_WALL_SITES, FourthWallSite } from '../data/fourthWallData';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

interface SceneFourthWallProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

const renderPreviewContent = (
  site: FourthWallSite,
  device: 'desktop' | 'mobile',
  recursed: boolean,
  onToggleRecursed: () => void
) => {
  if (site.isLiveMirror) {
    return (
      <div className={`fw-mirror-live ${device === 'mobile' ? 'is-mobile-view' : ''}`}>
        <div className="fw-mirror-gridlines" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="fw-mirror-top v4-micro">
          <span>VYOM, EXPLAINED.</span>
          <span className="fw-here-pill">YOU ARE HERE</span>
        </div>
        <div className="fw-mirror-hero">
          <span className="v4-micro fw-mirror-k">LIVE SELF-REFERENCE · #FOURTH-WALL</span>
          <h4>
            Can I make you forget you’re reading a <span>PORTFOLIO</span>
            <span style={{ color: '#E12D1E' }}>?</span>
          </h4>
          <p className="fw-mirror-sub">
            Founder of ZENSICK · Previously Head of Marketing at Veyora · Economics at Hansraj
          </p>
        </div>
        <div className="fw-mirror-strip v4-micro">
          <div>
            <strong>₹30L*</strong>
            <span>Tanish online bulk</span>
          </div>
          <div>
            <strong>3.2x*</strong>
            <span>XY paid ROAS</span>
          </div>
          <div>
            <strong>30 PAGES</strong>
            <span>Big Four audit</span>
          </div>
        </div>
        <div className="fw-mirror-foot">
          <button type="button" onClick={onToggleRecursed} className="fw-recurse-btn v4-micro">
            {recursed ? 'Close inner mirror ×' : 'Try opening the site inside itself'}
          </button>
          {recursed && (
            <div className="fw-recurse-box" aria-label="Recursive miniature window">
              <div className="fw-recurse-chrome v4-micro">
                <i />
                <i />
                <span>vyom-explained (nested)</span>
              </div>
              <div className="fw-recurse-body v4-micro">
                <strong>Wait. Who built the nested window?</strong>
                <span>Alright, stopping before the browser gives up.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (site.desktopImage) {
    return (
      <div className={`fw-real-shot ${device === 'mobile' ? 'is-mobile-view' : ''}`}>
        <img src={site.desktopImage} alt={site.desktopImageAlt} loading="lazy" />
        <div className="fw-shot-caption v4-micro">
          <span>
            {device === 'mobile'
              ? `MOBILE PREVIEW CROP · ${site.domainLabel.toUpperCase()}`
              : `ACTUAL SITE ON WORKSPACE LAPTOP · ${site.domainLabel.toUpperCase()}`}
          </span>
          {site.liveUrl && (
            <a href={site.liveUrl} target="_blank" rel="noopener noreferrer">
              {site.liveUrl.replace('https://', '')} ↗
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fw-capture-slot ${device === 'mobile' ? 'is-mobile-view' : ''}`}
      style={{
        borderColor: site.theme.line,
        color: site.theme.ink,
      }}
    >
      <div className="fw-slot-crosshair" aria-hidden="true" />
      <div className="fw-slot-top v4-micro" style={{ color: site.theme.muted }}>
        <span>DEV PREVIEW SLOT · {device.toUpperCase()}</span>
        <span style={{ color: site.theme.accent }}>AWAITING CAPTURE</span>
      </div>
      <div className="fw-slot-center">
        <span className="v4-micro" style={{ color: site.theme.accent }}>
          {site.category.toUpperCase()}
        </span>
        <h4>{site.name}</h4>
        <p>{site.edgeItems.join(' · ')}</p>
      </div>
      <div className="fw-slot-foot v4-micro" style={{ color: site.theme.muted }}>
        <span>Replaceable slot: {site.dropSlotPath}</span>
      </div>
    </div>
  );
};

export const SceneFourthWall: React.FC<SceneFourthWallProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const act1Ref = useRef<HTMLDivElement | null>(null);
  const act2Ref = useRef<HTMLDivElement | null>(null);

  const [activeWorld, setActiveWorld] = useState(0);
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [tabEggOpen, setTabEggOpen] = useState(false);
  const [recursedMirror, setRecursedMirror] = useState(false);
  const [buildNotesOpen, setBuildNotesOpen] = useState<Record<string, boolean>>({});
  const lastBucketRef = useRef(0);

  const currentSite = FOURTH_WALL_SITES[activeWorld] || FOURTH_WALL_SITES[0];

    useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [buildNotesOpen]);

  // Subtle restrained cursor-responsive 3D depth inside Act 1 & Act 2 stages
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    let nx = 0;
    let ny = 0;
    const applyTilt = () => {
      raf = 0;
      if (act1Ref.current) {
        act1Ref.current.style.setProperty('--tx', nx.toFixed(3));
        act1Ref.current.style.setProperty('--ty', ny.toFixed(3));
      }
      if (act2Ref.current) {
        act2Ref.current.style.setProperty('--tx', nx.toFixed(3));
        act2Ref.current.style.setProperty('--ty', ny.toFixed(3));
      }
    };

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth <= 900) return;
      nx = (e.clientX / window.innerWidth - 0.5) * 2;
      ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(applyTilt);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      // ACT 1: Direct ScrollTrigger progress keeps --fw immune to ScrollTrigger.refresh() resets
      ScrollTrigger.create({
        trigger: '.fw-act1-pinned',
        start: 'top top',
        end: '+=1250',
        scrub: 0.45,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 4,
        onUpdate: (self) => {
          if (act1Ref.current) {
            act1Ref.current.style.setProperty('--fw', self.progress.toFixed(4));
          }
        },
        onRefresh: (self) => {
          if (act1Ref.current) {
            act1Ref.current.style.setProperty('--fw', self.progress.toFixed(4));
          }
        },
      });

      // ACT 2: Spatial Five-World Stage driven directly by ScrollTrigger progress
      ScrollTrigger.create({
        trigger: '.fw-act2-pinned',
        start: 'top top',
        end: '+=1850',
        scrub: 0.45,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 3,
        onUpdate: (self) => {
          if (act2Ref.current) {
            act2Ref.current.style.setProperty('--sp', self.progress.toFixed(4));
          }
          const bucket = Math.min(
            FOURTH_WALL_SITES.length - 1,
            Math.max(0, Math.round(self.progress * (FOURTH_WALL_SITES.length - 1)))
          );
          if (bucket !== lastBucketRef.current) {
            lastBucketRef.current = bucket;
            setActiveWorld(bucket);
          }
        },
        onRefresh: (self) => {
          if (act2Ref.current) {
            act2Ref.current.style.setProperty('--sp', self.progress.toFixed(4));
          }
        },
      });
    });

    mm.add('(max-width: 900px), (prefers-reduced-motion: reduce)', () => {
      if (act1Ref.current) act1Ref.current.style.setProperty('--fw', '1');
      if (act2Ref.current) act2Ref.current.style.setProperty('--sp', '1');
    });

    return () => mm.revert();
  }, []);

  const selectWorld = (idx: number, id: string) => {
    setActiveWorld(idx);
    onInteract(`fw_world_${id}`);
  };

  const toggleBuildNote = (id: string) => {
    setBuildNotesOpen((prev) => ({ ...prev, [id]: !prev[id] }));
    onInteract(`fw_note_${id}`);
  };

  return (
    <section
      id="fourth-wall"
      ref={rootRef}
      className="fw-root"
      aria-labelledby="fw-wait-heading"
    >
      {/* ACT 1: Narrative Interruption + The Website Pulls Back Into a Browser Window */}
      <div ref={act1Ref} className="fw-act1-pinned">
        <div className="fw-act1-darkwash" aria-hidden="true" />

        <div className="fw-act1-stage">
          {/* Phase 1 Prompt */}
          <div className="fw-wait-layer">
            <h2 id="fw-wait-heading" className="fw-wait-word">
              Wait<span style={{ color: 'var(--m-accent)' }}>.</span>
            </h2>
            <p className="fw-wait-question">Who do you think built this website?</p>
            <span className="fw-wait-aside">No, seriously.</span>
          </div>

          {/* Phase 2 Pullback: Left Answer + Right Floating Live Browser Object */}
          <div className="fw-pullback-grid">
            <div className="fw-pullback-copy">
              <span className="v4-micro fw-tiny-tag">EXHIBIT A · LIVE DOM OBJECT</span>
              <h3 className="fw-yeah-head">Yeah. Me.</h3>
              <p className="fw-yeah-body">
                I figured showing you what I can build would be slightly more convincing than
                putting “website development” in my skills section.
              </p>

              <div className="fw-pointer-note">
                <svg
                  className="fw-arrow-svg"
                  viewBox="0 0 110 34"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 26 C 36 8, 72 8, 102 18"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <path d="M95 11 L104 18 L94 23" stroke="currentColor" strokeWidth="1.5" />
                </svg>
                <span>Exhibit A. You’re literally inside it.</span>
              </div>

              {tabEggOpen && (
                <p className="fw-tab-egg v4-micro">
                  Background tab note: yes, this is actually what I build between Economics
                  lectures and ad audits.
                </p>
              )}
            </div>

            <div className="fw-mirror-perspective">
              <div className="fw-mirror-window">
                <div className="fw-browser-bar">
                  <div className="fw-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="fw-tabs">
                    <span className="fw-tab is-active v4-micro">
                      <i className="fw-live-dot" aria-hidden="true" />
                      Vyom, Explained.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setTabEggOpen((v) => !v);
                        onInteract('fw_easter_tab');
                      }}
                      className="fw-tab fw-tab-egg-btn v4-micro"
                      aria-expanded={tabEggOpen}
                    >
                      Another thing Vyom decided to build instead of studying.
                    </button>
                  </div>
                  <span className="fw-here-tag v4-micro">You are here</span>
                </div>

                <div className="fw-url-strip v4-micro">
                  <span>vyom-explained · scroll pulls backwards in Z-space</span>
                  <span>MONOCHROME ENGINE</span>
                </div>

                <div className="fw-mirror-viewport">
                  {renderPreviewContent(
                    FOURTH_WALL_SITES[0],
                    'desktop',
                    recursedMirror,
                    () => {
                      setRecursedMirror((v) => !v);
                      onInteract('fw_easter_recursion');
                    }
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="fw-act1-handoff v4-micro">
            <span>And no, this wasn’t my first attempt.</span>
            <span>Scroll into the rest ↓</span>
          </div>
        </div>
      </div>

      {/* ACT 2: Five Digital Worlds Emerge — Contained Dynamic Environment Showcase */}
      <div
        ref={act2Ref}
        className="fw-act2-pinned"
        style={
          {
            '--fw-bg': currentSite.theme.bg,
            '--fw-surface': currentSite.theme.surface,
            '--fw-ink': currentSite.theme.ink,
            '--fw-muted': currentSite.theme.muted,
            '--fw-accent': currentSite.theme.accent,
            '--fw-line': currentSite.theme.line,
            '--fw-badge-bg': currentSite.theme.badgeBg,
          } as React.CSSProperties
        }
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            selectWorld((activeWorld + 1) % FOURTH_WALL_SITES.length, currentSite.id);
          } else if (e.key === 'ArrowLeft') {
            selectWorld(
              (activeWorld - 1 + FOURTH_WALL_SITES.length) % FOURTH_WALL_SITES.length,
              currentSite.id
            );
          }
        }}
      >
        <div className="fw-ghost-wall" aria-hidden="true">
          <span>{currentSite.ghostType}</span>
        </div>

        <div className="fw-act2-inner">
          {/* Top World Switcher */}
          <div className="fw-world-nav">
            <div className="fw-world-pills" role="tablist" aria-label="Websites built by Vyom">
              {FOURTH_WALL_SITES.map((site, idx) => (
                <button
                  key={site.id}
                  type="button"
                  role="tab"
                  aria-selected={activeWorld === idx}
                  onClick={() => selectWorld(idx, site.id)}
                  className={`fw-world-pill v4-micro ${activeWorld === idx ? 'is-active' : ''}`}
                >
                  <span>{site.index}</span>
                  <strong>{site.id === 'portfolio' ? 'This site' : site.name}</strong>
                </button>
              ))}
            </div>
          </div>

          <div className="fw-world-grid">
            {/* Left Narrative Column */}
            <div className="fw-world-copy">
              <span className="v4-micro fw-world-meta">
                {currentSite.index} / 05 · {currentSite.category.toUpperCase()}
              </span>
              <h3 className="fw-world-title">{currentSite.name}</h3>
              <p className="fw-world-headline">{currentSite.headline}</p>
              {currentSite.subline && <p className="fw-world-subline">{currentSite.subline}</p>}
              <p className="fw-world-body">{currentSite.body}</p>

              <div className="fw-contrib-strip v4-micro">
                <span className="fw-contrib-dot" aria-hidden="true" />
                <span>{currentSite.contribution}</span>
              </div>

              <div className="fw-world-actions">
                {currentSite.liveUrl ? (
                  <a
                    href={currentSite.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onInteract(`fw_visit_${currentSite.id}`)}
                    className="fw-action-btn is-primary v4-micro"
                  >
                    Visit {currentSite.domainLabel} ↗
                  </a>
                ) : currentSite.isLiveMirror ? (
                  <span className="fw-you-are-here v4-micro">● Active right now</span>
                ) : (
                  <span className="fw-pending-url v4-micro">
                    URL / screenshot capture pending verification
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => toggleBuildNote(currentSite.id)}
                  aria-expanded={!!buildNotesOpen[currentSite.id]}
                  className="fw-action-btn v4-micro"
                >
                  {buildNotesOpen[currentSite.id] ? 'Hide note' : 'Behind the build'}
                </button>
              </div>

              {buildNotesOpen[currentSite.id] && (
                <p className="fw-build-note v4-micro">{currentSite.behindBuildNote}</p>
              )}
            </div>

            {/* Right 3D Spatial Depth Browser Stack */}
            <div className="fw-deck-stage">
              <div className="fw-deck">
                {FOURTH_WALL_SITES.map((site, idx) => {
                  const offset = idx - activeWorld;
                  const isActive = offset === 0;
                  const depthAbs = Math.abs(offset);
                  return (
                    <div
                      key={site.id}
                      className={`fw-stack-frame ${isActive ? 'is-front' : 'is-behind'}`}
                      onClick={!isActive ? () => selectWorld(idx, site.id) : undefined}
                      style={
                        {
                          '--off': offset,
                          '--abs': depthAbs,
                          zIndex: 20 - depthAbs,
                          pointerEvents: depthAbs > 2 ? 'none' : 'auto',
                        } as React.CSSProperties
                      }
                      aria-hidden={!isActive}
                    >
                      <div className="fw-frame-chrome">
                        <div className="fw-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span className="fw-frame-url v4-micro">{site.domainLabel}</span>
                        {site.isLiveMirror && (
                          <span className="fw-here-mini v4-micro">You are here</span>
                        )}
                      </div>

                      <div className="fw-frame-screen">
                        {renderPreviewContent(
                          site,
                          isActive ? deviceView : 'desktop',
                          recursedMirror,
                          () => {
                            setRecursedMirror((v) => !v);
                            onInteract('fw_easter_recursion');
                          }
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Project-specific element extending beyond the browser frame + Viewport Switch */}
              <div className="fw-edge-bleed v4-micro">
                <div className="fw-edge-left">
                  <span className="fw-edge-tag">{currentSite.edgeTag}</span>
                  <div className="fw-device-toggle" role="group" aria-label="Preview viewport size">
                    <button
                      type="button"
                      onClick={() => setDeviceView('desktop')}
                      aria-pressed={deviceView === 'desktop'}
                      className={`fw-dev-btn v4-micro ${deviceView === 'desktop' ? 'is-active' : ''}`}
                    >
                      Desktop
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeviceView('mobile')}
                      aria-pressed={deviceView === 'mobile'}
                      className={`fw-dev-btn v4-micro ${deviceView === 'mobile' ? 'is-active' : ''}`}
                    >
                      Mobile
                    </button>
                  </div>
                </div>
                {currentSite.secondaryImage && (
                  <img
                    src={currentSite.secondaryImage}
                    alt="ZENSICK night build workstation"
                    className="fw-edge-thumb"
                    loading="lazy"
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ACT 3: Concluding Narrative & Return Into Chapter 8 */}
      <div className="fw-act3-outro">
        <div className="fw-outro-wrap">
          <div className="fw-qa-pair">
            <div className="fw-qa-row">
              <span className="fw-qa-q">Do I write every line of code myself?</span>
              <strong className="fw-qa-a">No.</strong>
            </div>
            <div className="fw-qa-row">
              <span className="fw-qa-q">
                Can I take an idea from absolutely nothing to a functional website with a clear
                business objective?
              </span>
              <div className="fw-qa-yes-wrap">
                <strong className="fw-qa-a is-red">Yes.</strong>
                <span className="fw-qa-aside">And that’s the part I find interesting.</span>
              </div>
            </div>
          </div>

          <div className="fw-outro-thesis">
            <p className="fw-thesis-line">
              <HighlightableSentence
                id="v4-fw-thesis"
                chapter="Break: Who built this website?"
                plainText="Sometimes I think of a marketing strategy. Sometimes I build the thing that makes it possible."
                isHighlighted={isHighlighted('v4-fw-thesis')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                Sometimes I think of a marketing strategy. Sometimes I build the thing that makes it
                possible.
              </HighlightableSentence>
            </p>
            <p className="fw-honest-build">
              AI-assisted development and modern tools compress the distance between spotting a
              marketing problem and shipping the landing page, tracking setup or interactive demo
              that fixes it. I position that as marketing execution, not software engineering.
            </p>
          </div>

          <div className="fw-outro-foot v4-micro">
            <div className="fw-easter-whisper">
              <span>Apparently, I have a habit of building things.</span>
              <span>Yes, the animation is part of the argument.</span>
            </div>
            <a href="#chapter-8" className="fw-return-link">
              <span className="fw-red-sq" aria-hidden="true" />
              Back to the actual job question ↓
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .fw-root {
          position: relative;
          background: var(--m-light);
          color: var(--m-ink);
        }

        /* ================= ACT 1: PULL-BACK MIRROR ================= */
        .fw-act1-pinned {
          --fw: 0;
          --tx: 0;
          --ty: 0;
          position: relative;
          height: 100vh;
          min-height: 620px;
          overflow: hidden;
          background: var(--m-light);
          border-top: 1px solid var(--m-line-light);
        }
        .fw-act1-darkwash {
          position: absolute;
          inset: 0;
          background: #0C0C0D;
          opacity: clamp(0, calc((var(--fw) - 0.24) * 3.2), 1);
          pointer-events: none;
          z-index: 0;
        }
        .fw-act1-stage {
          position: relative;
          z-index: 1;
          height: 100%;
          padding: clamp(24px, 3vw, 44px) clamp(20px, 3vw, 44px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        /* Phase 1 centered interruption */
        .fw-wait-layer {
          position: absolute;
          inset: 0;
          display: grid;
          place-content: center;
          justify-items: center;
          text-align: center;
          padding: 24px;
          pointer-events: none;
          opacity: clamp(0, calc(1 - (var(--fw) - 0.20) * 5.2), 1);
          transform: translateY(calc(var(--fw) * -60px)) scale(calc(1 - var(--fw) * 0.08));
        }
        .fw-wait-word {
          margin: 0;
          font-size: clamp(4.2rem, 11vw, 9.6rem);
          font-weight: 700;
          line-height: 0.9;
          letter-spacing: -0.055em;
          color: var(--m-ink);
        }
        .fw-wait-question {
          margin: 18px 0 6px;
          font-size: clamp(1.35rem, 2.5vw, 2.2rem);
          font-weight: 600;
          letter-spacing: -0.03em;
          color: var(--m-ink);
          opacity: clamp(0, calc((var(--fw) - 0.04) * 8), 1);
        }
        .fw-wait-aside {
          font-family: Georgia, serif;
          font-style: italic;
          font-size: 1.08rem;
          color: var(--m-muted);
          opacity: clamp(0, calc((var(--fw) - 0.09) * 8), 1);
        }

        /* Phase 2 Pull-back Grid */
        .fw-pullback-grid {
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1.55fr;
          gap: clamp(24px, 3vw, 48px);
          align-items: center;
          padding-top: 12px;
          opacity: clamp(0, calc((var(--fw) - 0.28) * 3.8), 1);
          pointer-events: auto;
        }
        .fw-pullback-copy {
          display: grid;
          gap: 14px;
          justify-items: start;
          color: #F5F5F5;
          transform: translateY(calc((1 - clamp(0, calc((var(--fw) - 0.34) * 3.5), 1)) * 28px));
        }
        .fw-tiny-tag { color: var(--m-accent); font-size: 10.5px; }
        .fw-yeah-head {
          margin: 0;
          font-size: clamp(2.6rem, 4.8vw, 4.6rem);
          font-weight: 700;
          line-height: 0.96;
          letter-spacing: -0.045em;
          color: #FFFFFF;
        }
        .fw-yeah-body {
          margin: 0;
          max-width: 38ch;
          font-size: clamp(0.96rem, 1.15vw, 1.08rem);
          line-height: 1.5;
          color: rgba(255, 255, 255, 0.78);
        }
        .fw-pointer-note {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--m-accent);
          font-family: Georgia, serif;
          font-style: italic;
          font-size: 0.98rem;
        }
        .fw-arrow-svg { width: 78px; height: 26px; flex-shrink: 0; }
        .fw-tab-egg {
          margin: 4px 0 0;
          padding: 8px 10px;
          border-left: 2px solid var(--m-accent);
          background: rgba(255, 255, 255, 0.06);
          color: #E2E2E2;
          max-width: 40ch;
          font-size: 10.5px;
        }

        .fw-mirror-perspective {
          perspective: 1400px;
          display: flex;
          justify-content: center;
        }
        .fw-mirror-window {
          width: 100%;
          max-width: 720px;
          background: #FFFFFF;
          color: #111111;
          border: 1px solid rgba(255, 255, 255, 0.22);
          box-shadow: 0 36px 90px rgba(0, 0, 0, 0.55);
          transform-style: preserve-3d;
          transform:
            scale(calc(1.16 - clamp(0, calc((var(--fw) - 0.30) * 3.0), 1) * 0.16))
            rotateY(calc(-5deg + var(--tx) * 3.5deg))
            rotateX(calc(2deg - var(--ty) * 2.5deg));
          transition: box-shadow 250ms ease;
        }
        .fw-browser-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 8px 12px;
          background: #141414;
          color: #F3F3F3;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .fw-dots { display: inline-flex; gap: 5px; }
        .fw-dots span {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.25);
        }
        .fw-dots span:first-child { background: #E12D1E; }
        .fw-tabs { display: flex; gap: 6px; overflow: hidden; flex: 1; }
        .fw-tab {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          font-size: 9.5px;
          background: rgba(255, 255, 255, 0.06);
          color: rgba(255, 255, 255, 0.68);
          white-space: nowrap;
        }
        .fw-tab.is-active { background: #262626; color: #FFFFFF; }
        .fw-live-dot { width: 6px; height: 6px; background: #E12D1E; display: inline-block; }
        .fw-tab-egg-btn {
          border: none;
          cursor: pointer;
          text-overflow: ellipsis;
          overflow: hidden;
          max-width: 260px;
        }
        .fw-tab-egg-btn:hover { color: #FFFFFF; background: rgba(225, 45, 30, 0.22); }
        .fw-here-tag {
          padding: 3px 7px;
          background: #E12D1E;
          color: #FFFFFF;
          font-size: 9px;
          flex-shrink: 0;
        }
        .fw-url-strip {
          display: flex;
          justify-content: space-between;
          padding: 5px 12px;
          background: #EAEAEA;
          color: #525252;
          border-bottom: 1px solid rgba(17, 17, 17, 0.1);
          font-size: 9.5px;
        }
        .fw-mirror-viewport {
          height: clamp(290px, 44vh, 390px);
          overflow: hidden;
          position: relative;
        }

        /* Live Miniature Replica */
        .fw-mirror-live {
          position: relative;
          height: 100%;
          padding: 18px 22px;
          background: #EFEFEF;
          color: #111111;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 12px;
          transition: width 260ms ease, margin 260ms ease;
        }
        .fw-mirror-live.is-mobile-view {
          width: 270px;
          margin: 0 auto;
          border-left: 1px solid rgba(17, 17, 17, 0.15);
          border-right: 1px solid rgba(17, 17, 17, 0.15);
        }
        .fw-mirror-gridlines {
          position: absolute;
          inset: 0;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          pointer-events: none;
        }
        .fw-mirror-gridlines span { border-right: 1px solid rgba(17, 17, 17, 0.08); }
        .fw-mirror-gridlines span:last-child { border-right: none; }
        .fw-mirror-top {
          position: relative;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 9.5px;
        }
        .fw-here-pill {
          background: #111111;
          color: #FFFFFF;
          padding: 2px 6px;
          font-size: 9px;
        }
        .fw-mirror-hero { position: relative; }
        .fw-mirror-k { color: #E12D1E; font-size: 9px; }
        .fw-mirror-hero h4 {
          margin: 4px 0 6px;
          font-size: clamp(1.1rem, 1.9vw, 1.65rem);
          line-height: 1.04;
          letter-spacing: -0.04em;
          font-weight: 700;
        }
        .fw-mirror-sub { margin: 0; font-size: 11px; color: #575757; }
        .fw-mirror-strip {
          position: relative;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border-top: 1px solid rgba(17, 17, 17, 0.14);
          border-bottom: 1px solid rgba(17, 17, 17, 0.14);
          padding-block: 8px;
          gap: 8px;
        }
        .fw-mirror-strip div { display: grid; gap: 2px; }
        .fw-mirror-strip strong { font-size: 14px; font-weight: 700; color: #111111; }
        .fw-mirror-strip span { font-size: 9px; color: #575757; }
        .fw-mirror-foot { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
        .fw-recurse-btn {
          appearance: none;
          background: #111111;
          color: #FFFFFF;
          border: none;
          padding: 5px 10px;
          font-size: 9.5px;
          cursor: pointer;
        }
        .fw-recurse-btn:hover { background: #E12D1E; }
        .fw-recurse-box {
          border: 1px solid #111111;
          background: #FFFFFF;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
          width: 220px;
        }
        .fw-recurse-chrome {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 3px 6px;
          background: #111111;
          color: #FFFFFF;
          font-size: 8px;
        }
        .fw-recurse-chrome i { width: 5px; height: 5px; background: #E12D1E; display: inline-block; }
        .fw-recurse-body {
          padding: 6px 8px;
          display: grid;
          gap: 2px;
          font-size: 9px;
          color: #111111;
        }
        .fw-recurse-body span { color: #575757; }

        .fw-act1-handoff {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
          color: #FFFFFF;
          font-size: 11px;
          opacity: clamp(0, calc((var(--fw) - 0.72) * 4), 1);
        }

        /* ================= ACT 2: FIVE-WORLD SPATIAL STAGE ================= */
        .fw-act2-pinned {
          --tx: 0;
          --ty: 0;
          position: relative;
          height: 100vh;
          min-height: 640px;
          overflow: hidden;
          background: var(--fw-bg);
          color: var(--fw-ink);
          border-top: 1px solid var(--fw-line);
          transition: background-color 480ms cubic-bezier(0.22, 1, 0.36, 1), color 320ms ease;
        }
        .fw-ghost-wall {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          pointer-events: none;
          overflow: hidden;
          z-index: 0;
        }
        .fw-ghost-wall span {
          font-size: clamp(4.2rem, 12vw, 11.5rem);
          font-weight: 700;
          letter-spacing: -0.06em;
          line-height: 0.9;
          color: var(--fw-ink);
          opacity: 0.055;
          white-space: nowrap;
          transform: translate3d(calc(var(--sp, 0) * -40px), 0, 0);
          transition: color 360ms ease;
        }
        .fw-act2-inner {
          position: relative;
          z-index: 2;
          height: 100%;
          padding: 20px clamp(20px, 3vw, 44px) 58px;
          display: grid;
          grid-template-rows: auto 1fr;
          gap: clamp(16px, 2.5vw, 30px);
        }

        .fw-world-nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          align-items: center;
          gap: 10px;
          padding-right: clamp(280px, 24vw, 340px);
        }
        .fw-world-pills { display: flex; flex-wrap: wrap; gap: 6px; }
        .fw-world-pill {
          appearance: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          background: transparent;
          color: var(--fw-muted);
          border: 1px solid var(--fw-line);
          cursor: pointer;
          font-size: 10px;
          transition: border-color 180ms ease, color 180ms ease, background-color 180ms ease;
        }
        .fw-world-pill.is-active {
          border-color: var(--fw-accent);
          background: var(--fw-badge-bg);
          color: var(--fw-ink);
        }
        .fw-world-pill span { color: var(--fw-accent); }
        .fw-world-pill strong { font-weight: 500; }

        .fw-device-toggle { display: inline-flex; }
        .fw-dev-btn {
          appearance: none;
          background: transparent;
          color: var(--fw-muted);
          border: 1px solid var(--fw-line);
          padding: 6px 10px;
          font-size: 10px;
          cursor: pointer;
        }
        .fw-dev-btn + .fw-dev-btn { border-left: none; }
        .fw-dev-btn.is-active {
          background: var(--fw-ink);
          color: var(--fw-bg);
          border-color: var(--fw-ink);
        }

        .fw-world-grid {
          display: grid;
          grid-template-columns: 0.92fr 1.38fr;
          gap: clamp(22px, 3vw, 48px);
          align-items: center;
          min-height: 0;
        }
        .fw-world-copy { display: grid; gap: 11px; justify-items: start; }
        .fw-world-meta { color: var(--fw-accent); font-size: 10.5px; }
        .fw-world-title {
          margin: 0;
          font-size: clamp(1.85rem, 3.2vw, 3rem);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.04em;
        }
        .fw-world-headline {
          margin: 0;
          font-size: clamp(1.05rem, 1.45vw, 1.32rem);
          font-weight: 500;
          line-height: 1.28;
          letter-spacing: -0.02em;
          max-width: 36ch;
        }
        .fw-world-subline {
          margin: -4px 0 0;
          font-family: Georgia, serif;
          font-style: italic;
          color: var(--fw-accent);
          font-size: 1.05rem;
        }
        .fw-world-body {
          margin: 0;
          color: var(--fw-muted);
          font-size: 0.92rem;
          line-height: 1.5;
          max-width: 44ch;
        }
        .fw-contrib-strip {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 10px;
          border: 1px solid var(--fw-line);
          font-size: 10px;
          color: var(--fw-ink);
        }
        .fw-contrib-dot { width: 6px; height: 6px; background: var(--fw-accent); display: inline-block; flex-shrink: 0; }
        .fw-world-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 4px; }
        .fw-action-btn {
          appearance: none;
          background: transparent;
          color: var(--fw-ink);
          border: 1px solid var(--fw-line);
          padding: 8px 13px;
          font-size: 10.5px;
          cursor: pointer;
          text-decoration: none;
        }
        .fw-action-btn.is-primary {
          background: var(--fw-accent);
          border-color: var(--fw-accent);
          color: #FFFFFF;
        }
        .fw-action-btn:hover { border-color: var(--fw-accent); }
        .fw-you-are-here { color: var(--fw-accent); font-size: 10.5px; }
        .fw-pending-url { color: var(--fw-muted); font-size: 10px; }
        .fw-build-note {
          margin: 2px 0 0;
          padding: 8px 11px;
          border-left: 2px solid var(--fw-accent);
          background: var(--fw-badge-bg);
          color: var(--fw-ink);
          font-size: 11px;
          max-width: 46ch;
        }

        /* 3D Spatial Depth Deck */
        .fw-deck-stage {
          position: relative;
          display: grid;
          gap: 10px;
          perspective: 1400px;
        }
        .fw-deck {
          position: relative;
          height: clamp(320px, 50vh, 450px);
          transform-style: preserve-3d;
        }
        .fw-stack-frame {
          position: absolute;
          inset: 0;
          background: var(--fw-surface);
          border: 1px solid var(--fw-line);
          display: grid;
          grid-template-rows: auto 1fr;
          transform-origin: center center;
          transition:
            transform 520ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 420ms ease,
            box-shadow 420ms ease,
            border-color 240ms ease;
        }
        .fw-stack-frame.is-front {
          transform:
            translate3d(0, 0, 0)
            scale(1)
            rotateY(calc(var(--tx, 0) * 3.5deg))
            rotateX(calc(var(--ty, 0) * -2.5deg));
          opacity: 1;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.36);
          border-color: var(--fw-accent);
        }
        .fw-stack-frame.is-behind {
          cursor: pointer;
          opacity: calc(max(0, 0.38 - var(--abs) * 0.14));
          transform:
            translate3d(calc(var(--off) * 44px), calc(var(--abs) * 14px), calc(var(--abs) * -90px))
            scale(calc(1 - var(--abs) * 0.08))
            rotateY(-7deg);
        }
        .fw-stack-frame.is-behind:hover {
          opacity: 0.72;
          border-color: var(--fw-accent);
        }
        .fw-frame-chrome {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          padding: 8px 12px;
          background: rgba(12, 12, 14, 0.92);
          color: #FFFFFF;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .fw-frame-url { font-size: 10px; color: rgba(255, 255, 255, 0.76); }
        .fw-here-mini {
          background: #E12D1E;
          color: #FFFFFF;
          padding: 2px 6px;
          font-size: 9px;
        }
        .fw-frame-screen { overflow: hidden; height: 100%; position: relative; }

        /* Real Screenshot Plate & Honest Capture Slot */
        .fw-real-shot {
          height: 100%;
          display: grid;
          grid-template-rows: 1fr auto;
          background: #0A0A0A;
          transition: width 260ms ease, margin 260ms ease;
        }
        .fw-real-shot.is-mobile-view { width: 290px; margin: 0 auto; border-inline: 1px solid var(--fw-line); }
        .fw-real-shot img { width: 100%; height: 100%; object-fit: cover; display: block; min-height: 0; }
        .fw-shot-caption {
          display: flex;
          justify-content: space-between;
          padding: 7px 12px;
          background: #121212;
          color: #D4D4D4;
          font-size: 9.5px;
        }
        .fw-shot-caption a { color: var(--fw-accent); text-decoration: none; }

        .fw-capture-slot {
          height: 100%;
          padding: 18px 22px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          position: relative;
          background: var(--fw-surface);
          transition: width 260ms ease, margin 260ms ease;
        }
        .fw-capture-slot.is-mobile-view {
          width: 280px;
          margin: 0 auto;
          border-left: 1px solid var(--fw-line);
          border-right: 1px solid var(--fw-line);
        }
        .fw-slot-crosshair {
          position: absolute;
          inset: 14px;
          border: 1px dashed var(--fw-line);
          pointer-events: none;
        }
        .fw-slot-top, .fw-slot-foot {
          position: relative;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          justify-content: space-between;
          font-size: 9.5px;
          word-break: break-word;
        }
        .fw-slot-center { position: relative; display: grid; gap: 6px; }
        .fw-slot-center h4 {
          margin: 0;
          font-size: clamp(1.7rem, 3vw, 2.7rem);
          font-weight: 700;
          letter-spacing: -0.04em;
        }
        .fw-slot-center p { margin: 0; font-size: 12px; color: var(--fw-muted); }

        .fw-edge-bleed {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          font-size: 10px;
          color: var(--fw-muted);
        }
        .fw-edge-left {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 12px;
        }
        .fw-edge-tag {
          padding: 4px 8px;
          border-left: 2px solid var(--fw-accent);
          background: var(--fw-badge-bg);
          color: var(--fw-ink);
        }
        .fw-edge-thumb {
          width: 96px;
          height: 52px;
          object-fit: cover;
          border: 1px solid var(--fw-line);
          display: block;
        }

        /* ================= ACT 3: OUTRO & RETURN ================= */
        .fw-act3-outro {
          background: var(--m-dark);
          color: var(--m-on-dark);
          border-top: 1px solid var(--m-line-dark);
          padding: clamp(68px, 8vw, 112px) clamp(20px, 3vw, 44px);
        }
        .fw-outro-wrap { display: grid; gap: clamp(32px, 4vw, 52px); }
        .fw-qa-pair { display: grid; border-top: 1px solid var(--m-line-dark); }
        .fw-qa-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 20px;
          align-items: baseline;
          padding-block: 22px;
          border-bottom: 1px solid var(--m-line-dark);
        }
        .fw-qa-q { font-size: clamp(1.08rem, 1.6vw, 1.45rem); color: var(--m-muted-dark); font-weight: 500; }
        .fw-qa-a {
          font-size: clamp(2rem, 4vw, 3.6rem);
          font-weight: 700;
          letter-spacing: -0.045em;
          line-height: 0.95;
          color: var(--m-on-dark);
        }
        .fw-qa-a.is-red { color: var(--m-accent); }
        .fw-qa-yes-wrap { display: grid; gap: 6px; }
        .fw-qa-aside {
          font-family: Georgia, serif;
          font-style: italic;
          color: var(--m-muted-dark);
          font-size: 1rem;
        }

        .fw-outro-thesis {
          padding-left: 25%;
          display: grid;
          gap: 14px;
        }
        .fw-thesis-line {
          margin: 0;
          font-size: clamp(1.65rem, 3.1vw, 2.85rem);
          font-weight: 600;
          line-height: 1.08;
          letter-spacing: -0.035em;
          max-width: 26ch;
        }
        .fw-honest-build {
          margin: 0;
          max-width: 56ch;
          color: var(--m-muted-dark);
          font-size: 0.98rem;
          line-height: 1.55;
        }
        .fw-outro-foot {
          padding-left: 25%;
          padding-right: 170px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
        }
        .fw-easter-whisper {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          color: var(--m-muted);
          font-size: 10.5px;
        }
        .fw-return-link {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          color: var(--m-on-dark);
          text-decoration: underline;
          text-underline-offset: 4px;
          font-weight: 500;
        }
        .fw-return-link:hover { color: var(--m-accent); }
        .fw-red-sq { width: 7px; height: 7px; background: var(--m-accent); display: inline-block; flex-shrink: 0; }

        @media (prefers-reduced-motion: reduce) {
          .fw-act1-pinned, .fw-act2-pinned { height: auto; min-height: auto; overflow: visible; }
          .fw-act1-darkwash { opacity: 1 !important; }
          .fw-wait-layer { position: static; opacity: 1 !important; transform: none !important; margin-bottom: 24px; }
          .fw-wait-word, .fw-wait-question, .fw-wait-aside { color: #FFFFFF !important; opacity: 1 !important; }
          .fw-pullback-grid { opacity: 1 !important; }
          .fw-pullback-copy { transform: none !important; }
          .fw-mirror-window { transform: none !important; }
          .fw-act1-handoff { opacity: 1 !important; margin-top: 20px; }
          .fw-ghost-wall { display: none; }
        }

        @media (max-width: 900px) {
          .fw-act1-pinned, .fw-act2-pinned { height: auto; min-height: auto; overflow: visible; }
          .fw-act1-stage { padding: 52px 20px; gap: 28px; }
          .fw-act1-darkwash { opacity: 1 !important; }
          .fw-wait-layer {
            position: static;
            opacity: 1 !important;
            transform: none !important;
            text-align: left;
            justify-items: start;
            padding: 0;
          }
          .fw-wait-word, .fw-wait-question { color: #FFFFFF !important; opacity: 1 !important; }
          .fw-wait-aside { color: #B5B5B5 !important; opacity: 1 !important; }
          .fw-pullback-grid {
            grid-template-columns: 1fr;
            opacity: 1 !important;
          }
          .fw-pullback-copy { transform: none !important; }
          .fw-mirror-window { transform: none !important; }
          .fw-mirror-viewport { height: auto; min-height: 290px; }
          .fw-tab-egg-btn { display: none; }
          .fw-act1-handoff { opacity: 1 !important; }

          .fw-act2-inner { padding: 48px 20px 64px; height: auto; }
          .fw-world-nav { padding-right: 0; }
          .fw-world-grid { grid-template-columns: 1fr; gap: 24px; }
          .fw-deck { height: 320px; }
          .fw-stack-frame.is-behind { display: none; }
          .fw-stack-frame.is-front { transform: none !important; }
          .fw-ghost-wall { display: none; }

          .fw-qa-row { grid-template-columns: 1fr; gap: 8px; }
          .fw-outro-thesis, .fw-outro-foot { padding-left: 0; padding-right: 0; }
        }
      `}</style>
    </section>
  );
};
