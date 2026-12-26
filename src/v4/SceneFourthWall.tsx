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

const renderLivePortfolioMirror = (
  device: 'desktop' | 'mobile',
  recursed: boolean,
  onToggleRecursed: () => void
) => (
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

export const SceneFourthWall: React.FC<SceneFourthWallProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const act1Ref = useRef<HTMLDivElement | null>(null);
  const act2Ref = useRef<HTMLDivElement | null>(null);
  const previewScrollRef = useRef<HTMLDivElement | null>(null);

  const [activeWorld, setActiveWorld] = useState(0);
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [pageScrollPct, setPageScrollPct] = useState(0);
  const [showCallouts, setShowCallouts] = useState(false);
  const [tiltEnabled, setTiltEnabled] = useState(true);
  const [tabEggOpen, setTabEggOpen] = useState(false);
  const [recursedMirror, setRecursedMirror] = useState(false);
  const [buildNotesOpen, setBuildNotesOpen] = useState<Record<string, boolean>>({});
  const lastBucketRef = useRef(0);

  const currentSite: FourthWallSite = FOURTH_WALL_SITES[activeWorld] || FOURTH_WALL_SITES[0];

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [buildNotesOpen]);

  // Reset inner site scroll cleanly whenever world or desktop/mobile mode switches
  useEffect(() => {
    setPageScrollPct(0);
    if (previewScrollRef.current) {
      previewScrollRef.current.scrollTop = 0;
    }
  }, [activeWorld, deviceView]);

  // Sync Scrub Slider -> inner preview container scrollTop
  const handleScrubChange = (pct: number) => {
    setPageScrollPct(pct);
    const el = previewScrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollTop = (pct / 100) * maxScroll;
  };

  // Sync user wheel scroll inside the active preview container -> slider value
  const handleViewportScroll = () => {
    const el = previewScrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 100)));
    setPageScrollPct(pct);
  };

  // Cursor-responsive restrained 3D depth tilt inside Act 1 & Act 2 stages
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
        act2Ref.current.style.setProperty('--tx', tiltEnabled ? nx.toFixed(3) : '0');
        act2Ref.current.style.setProperty('--ty', tiltEnabled ? ny.toFixed(3) : '0');
      }
    };

    const onMove = (e: PointerEvent) => {
      if (window.innerWidth <= 900) return;
      nx = (e.clientX / window.innerWidth - 0.5) * 2;
      ny = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(applyTilt);
    };

    applyTilt();
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [tiltEnabled]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      // ACT 1: Narrative Interruption + Viewport Pulls Back Into Browser Window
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

      // ACT 2: Spatial Five-World Showcase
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

  const stepWorld = (dir: -1 | 1) => {
    const next = (activeWorld + dir + FOURTH_WALL_SITES.length) % FOURTH_WALL_SITES.length;
    selectWorld(next, FOURTH_WALL_SITES[next].id);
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
          <div className="fw-wait-layer">
            <h2 id="fw-wait-heading" className="fw-wait-word">
              Wait<span style={{ color: 'var(--m-accent)' }}>.</span>
            </h2>
            <p className="fw-wait-question">Who do you think built this website?</p>
            <span className="fw-wait-aside">No, seriously.</span>
          </div>

          <div className="fw-pullback-grid">
            <div className="fw-pullback-copy">
              <span className="v4-micro fw-tiny-tag">EXHIBIT A · LIVE DOM OBJECT</span>
              <h3 className="fw-yeah-head">Yeah. Me.</h3>
              <p className="fw-yeah-body">
                I figured showing you what I can build would be slightly more convincing than
                putting “website development” in my skills section.
              </p>

              <div className="fw-pointer-note">
                <svg className="fw-arrow-svg" viewBox="0 0 110 34" fill="none" aria-hidden="true">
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
                  {renderLivePortfolioMirror('desktop', recursedMirror, () => {
                    setRecursedMirror((v) => !v);
                    onInteract('fw_easter_recursion');
                  })}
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

      {/* ACT 2: Five Digital Worlds Emerge — Real Live Website Inspection Studio */}
      <div
        ref={act2Ref}
        className={`fw-act2-pinned ${currentSite.hasLedgerLines ? 'has-ledger' : ''} ${tiltEnabled ? 'has-tilt' : ''}`}
        style={
          {
            '--fw-bg': currentSite.theme.bg,
            '--fw-surface': currentSite.theme.surface,
            '--fw-ink': currentSite.theme.ink,
            '--fw-muted': currentSite.theme.muted,
            '--fw-accent': currentSite.theme.accent,
            '--fw-accent-ink': currentSite.theme.accentInk,
            '--fw-line': currentSite.theme.line,
            '--fw-badge-bg': currentSite.theme.badgeBg,
          } as React.CSSProperties
        }
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') stepWorld(1);
          else if (e.key === 'ArrowLeft') stepWorld(-1);
        }}
      >
        <div className="fw-ghost-wall" aria-hidden="true">
          <span>{currentSite.ghostType}</span>
        </div>

        <div className="fw-act2-inner">
          {/* Top World Navigation + Prev/Next */}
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

            <div className="fw-step-arrows">
              <button
                type="button"
                onClick={() => stepWorld(-1)}
                aria-label="Previous website"
                className="fw-step-btn v4-micro"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => stepWorld(1)}
                aria-label="Next website"
                className="fw-step-btn v4-micro"
              >
                →
              </button>
            </div>
          </div>

          <div className="fw-world-grid">
            {/* Left Editorial Narrative Column */}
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
                ) : (
                  <span className="fw-you-are-here v4-micro">● Live inside this tab</span>
                )}

                <button
                  type="button"
                  onClick={() => toggleBuildNote(currentSite.id)}
                  aria-expanded={!!buildNotesOpen[currentSite.id]}
                  className="fw-action-btn v4-micro"
                >
                  {buildNotesOpen[currentSite.id] ? 'Hide build note' : 'Behind the build'}
                </button>
              </div>

              {buildNotesOpen[currentSite.id] && (
                <p className="fw-build-note v4-micro">{currentSite.behindBuildNote}</p>
              )}
            </div>

            {/* Right Interactive Side Preview Stage + Studio Controls */}
            <div className="fw-deck-stage">
              <div className="fw-deck">
                {FOURTH_WALL_SITES.map((site, idx) => {
                  const offset = idx - activeWorld;
                  const isActive = offset === 0;
                  const depthAbs = Math.abs(offset);
                  const activeImg = deviceView === 'mobile' ? site.mobileImage : site.desktopImage;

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
                      {/* Realistic Browser Top Chrome */}
                      <div className="fw-frame-chrome">
                        <div className="fw-dots" aria-hidden="true">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="fw-url-pill v4-micro">
                          <span className="fw-lock-dot" aria-hidden="true" />
                          <span>{site.domainLabel}</span>
                        </div>
                        {site.liveUrl ? (
                          <a
                            href={site.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.stopPropagation();
                              onInteract(`fw_chrome_${site.id}`);
                            }}
                            className="fw-chrome-open v4-micro"
                          >
                            Live ↗
                          </a>
                        ) : (
                          <span className="fw-here-mini v4-micro">You are here</span>
                        )}
                      </div>

                      {/* Real Website Multi-Fold Scrollable Viewport */}
                      <div className="fw-frame-screen">
                        {site.isLiveMirror ? (
                          renderLivePortfolioMirror(
                            isActive ? deviceView : 'desktop',
                            recursedMirror,
                            () => {
                              setRecursedMirror((v) => !v);
                              onInteract('fw_easter_recursion');
                            }
                          )
                        ) : (
                          <div
                            ref={isActive ? previewScrollRef : undefined}
                            onScroll={isActive ? handleViewportScroll : undefined}
                            className={`fw-site-scrollbox ${
                              isActive && deviceView === 'mobile' ? 'is-mobile-view' : ''
                            }`}
                          >
                            <div className="fw-site-imgwrap">
                              {activeImg && (
                                <img
                                  src={activeImg}
                                  alt={site.desktopImageAlt}
                                  loading={idx <= 1 ? 'eager' : 'lazy'}
                                />
                              )}
                            </div>
                          </div>
                        )}
                        {isActive &&
                          showCallouts &&
                          deviceView === 'desktop' &&
                          pageScrollPct < 15 &&
                          site.pins.map((pin, pIdx) => (
                            <div
                              key={pin.label}
                              className="fw-callout-pin v4-micro"
                              style={{ left: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                            >
                              <span className="fw-pin-num">0{pIdx + 1}</span>
                              <span className="fw-pin-text">{pin.label}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Studio Controller Deck beneath the Side Preview */}
              <div className="fw-controls-bar v4-micro">
                <div className="fw-ctrl-left">
                  <div className="fw-device-toggle" role="group" aria-label="Preview viewport size">
                    <button
                      type="button"
                      onClick={() => {
                        setDeviceView('desktop');
                        onInteract('fw_ctrl_desktop');
                      }}
                      aria-pressed={deviceView === 'desktop'}
                      className={`fw-dev-btn ${deviceView === 'desktop' ? 'is-active' : ''}`}
                    >
                      Desktop 1440px
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeviceView('mobile');
                        onInteract('fw_ctrl_mobile');
                      }}
                      aria-pressed={deviceView === 'mobile'}
                      className={`fw-dev-btn ${deviceView === 'mobile' ? 'is-active' : ''}`}
                    >
                      Mobile 390px
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowCallouts((v) => !v);
                      onInteract('fw_ctrl_callouts');
                    }}
                    aria-pressed={showCallouts}
                    className={`fw-ctrl-chip ${showCallouts ? 'is-on' : ''}`}
                  >
                    {showCallouts ? 'Pins: On' : '+ Pins'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTiltEnabled((v) => !v)}
                    aria-pressed={!tiltEnabled}
                    className={`fw-ctrl-chip ${!tiltEnabled ? 'is-on' : ''}`}
                    title="Toggle 3D tilt or flat reading angle"
                  >
                    {tiltEnabled ? '3D Tilt: On' : 'Flat View'}
                  </button>
                </div>

                {!currentSite.isLiveMirror && (
                  <div className="fw-scrub-wrap">
                    <label htmlFor="fw-page-scrub" className="fw-scrub-label">
                      Scroll site ({pageScrollPct}%)
                    </label>
                    <input
                      id="fw-page-scrub"
                      type="range"
                      min={0}
                      max={100}
                      value={pageScrollPct}
                      onChange={(e) => handleScrubChange(Number(e.target.value))}
                      className="fw-scrub-slider"
                    />
                    <button
                      type="button"
                      onClick={() => handleScrubChange(pageScrollPct > 40 ? 0 : 65)}
                      className="fw-ctrl-chip"
                    >
                      {pageScrollPct > 40 ? 'Top ↑' : 'Lower folds ↓'}
                    </button>
                  </div>
                )}

                {currentSite.isLiveMirror && (
                  <span className="fw-edge-tag">{currentSite.edgeTag}</span>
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
          width: 290px;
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
          background-color: var(--fw-bg);
          color: var(--fw-ink);
          border-top: 1px solid var(--fw-line);
          transition: background-color 480ms cubic-bezier(0.22, 1, 0.36, 1), color 320ms ease;
        }
        .fw-act2-pinned.has-ledger {
          background-image: repeating-linear-gradient(
            to bottom,
            transparent 0px,
            transparent 47px,
            rgba(29, 37, 49, 0.055) 47px,
            rgba(29, 37, 49, 0.055) 48px
          );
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
          font-size: clamp(4.2rem, 11.5vw, 11rem);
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
          padding: 18px clamp(20px, 3vw, 44px) 54px;
          display: grid;
          grid-template-rows: auto 1fr;
          gap: clamp(12px, 1.8vw, 24px);
        }

        .fw-world-nav {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          align-items: center;
          gap: 10px;
          padding-right: clamp(280px, 24vw, 350px);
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

        .fw-step-arrows { display: inline-flex; margin-left: 4px; }
        .fw-step-btn {
          appearance: none;
          background: transparent;
          color: var(--fw-ink);
          border: 1px solid var(--fw-line);
          padding: 5px 10px;
          font-size: 11px;
          cursor: pointer;
        }
        .fw-step-btn + .fw-step-btn { border-left: none; }
        .fw-step-btn:hover { border-color: var(--fw-accent); color: var(--fw-accent); }

        .fw-world-grid {
          display: grid;
          grid-template-columns: 0.88fr 1.42fr;
          gap: clamp(22px, 3vw, 44px);
          align-items: center;
          min-height: 0;
        }
        .fw-world-copy { display: grid; gap: 10px; justify-items: start; }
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
          font-size: clamp(1.05rem, 1.4vw, 1.28rem);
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
          color: var(--fw-accent-ink);
          font-weight: 600;
        }
        .fw-action-btn:hover { border-color: var(--fw-accent); }
        .fw-you-are-here { color: var(--fw-accent); font-size: 10.5px; }
        .fw-build-note {
          margin: 2px 0 0;
          padding: 8px 11px;
          border-left: 2px solid var(--fw-accent);
          background: var(--fw-badge-bg);
          color: var(--fw-ink);
          font-size: 11px;
          max-width: 46ch;
        }

        /* Right Side Browser Stage */
        .fw-deck-stage {
          position: relative;
          display: grid;
          gap: 12px;
          perspective: 1400px;
        }
        .fw-deck {
          position: relative;
          height: clamp(330px, 53vh, 480px);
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
            transform 500ms cubic-bezier(0.22, 1, 0.36, 1),
            opacity 400ms ease,
            box-shadow 400ms ease,
            border-color 240ms ease;
        }
        .fw-stack-frame.is-front {
          transform: translate3d(0, 0, 0) scale(1);
          opacity: 1;
          box-shadow: 0 28px 75px rgba(0, 0, 0, 0.28);
          border-color: var(--fw-accent);
        }
        .fw-act2-pinned.has-tilt .fw-stack-frame.is-front {
          transform:
            translate3d(0, 0, 0)
            scale(1)
            rotateY(calc(var(--tx, 0) * 3.2deg))
            rotateX(calc(var(--ty, 0) * -2.2deg));
        }
        .fw-stack-frame.is-behind {
          cursor: pointer;
          opacity: calc(max(0, 0.36 - var(--abs) * 0.14));
          transform:
            translate3d(calc(var(--off) * 42px), calc(var(--abs) * 14px), calc(var(--abs) * -90px))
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
          background: rgba(12, 12, 14, 0.94);
          color: #FFFFFF;
          border-bottom: 1px solid rgba(255, 255, 255, 0.12);
        }
        .fw-url-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 2px 10px;
          background: rgba(255, 255, 255, 0.08);
          font-size: 10px;
          color: rgba(255, 255, 255, 0.88);
        }
        .fw-lock-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--fw-accent); }
        .fw-chrome-open {
          color: #FFFFFF;
          text-decoration: none;
          border: 1px solid rgba(255, 255, 255, 0.25);
          padding: 2px 7px;
          font-size: 9.5px;
        }
        .fw-chrome-open:hover { border-color: var(--fw-accent); color: var(--fw-accent); }
        .fw-here-mini {
          background: #E12D1E;
          color: #FFFFFF;
          padding: 2px 6px;
          font-size: 9px;
        }
        .fw-frame-screen { overflow: hidden; height: 100%; position: relative; background: #0E0E10; }

        /* Real Scrollable Site Container */
        .fw-site-scrollbox {
          height: 100%;
          overflow-y: auto;
          overflow-x: hidden;
          scrollbar-width: thin;
          background: var(--fw-surface);
          transition: width 260ms ease, margin 260ms ease;
        }
        .fw-site-scrollbox.is-mobile-view {
          width: 280px;
          margin: 0 auto;
          border-left: 1px solid rgba(255, 255, 255, 0.2);
          border-right: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 0 0 999px rgba(0, 0, 0, 0.55);
        }
        .fw-site-imgwrap { position: relative; width: 100%; }
        .fw-site-imgwrap img { width: 100%; height: auto; display: block; }

        /* Annotation Pins */
        .fw-callout-pin {
          position: absolute;
          transform: translate(-50%, -50%);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 8px;
          background: #111111;
          color: #FFFFFF;
          border: 1px solid var(--fw-accent);
          font-size: 9.5px;
          white-space: nowrap;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
          pointer-events: none;
        }
        .fw-pin-num { color: var(--fw-accent); font-weight: 700; }

        /* Studio Controller Bar */
        .fw-controls-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          font-size: 10px;
          color: var(--fw-muted);
        }
        .fw-ctrl-left { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .fw-device-toggle { display: inline-flex; }
        .fw-dev-btn {
          appearance: none;
          background: transparent;
          color: var(--fw-muted);
          border: 1px solid var(--fw-line);
          padding: 5px 9px;
          font-size: 10px;
          cursor: pointer;
        }
        .fw-dev-btn + .fw-dev-btn { border-left: none; }
        .fw-dev-btn.is-active {
          background: var(--fw-ink);
          color: var(--fw-bg);
          border-color: var(--fw-ink);
        }
        .fw-ctrl-chip {
          appearance: none;
          background: transparent;
          color: var(--fw-ink);
          border: 1px solid var(--fw-line);
          padding: 5px 9px;
          font-size: 10px;
          cursor: pointer;
        }
        .fw-ctrl-chip.is-on {
          border-color: var(--fw-accent);
          background: var(--fw-badge-bg);
        }
        .fw-scrub-wrap {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .fw-scrub-label { color: var(--fw-ink); min-width: 96px; }
        .fw-scrub-slider { width: 100px; accent-color: var(--fw-accent); cursor: pointer; }
        .fw-edge-tag {
          padding: 4px 8px;
          border-left: 2px solid var(--fw-accent);
          background: var(--fw-badge-bg);
          color: var(--fw-ink);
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
          .fw-pullback-grid { grid-template-columns: 1fr; opacity: 1 !important; }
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
          .fw-callout-pin { display: none; }

          .fw-qa-row { grid-template-columns: 1fr; gap: 8px; }
          .fw-outro-thesis, .fw-outro-foot { padding-left: 0; padding-right: 0; }
        }
      `}</style>
    </section>
  );
};
