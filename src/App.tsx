import React, { Suspense, lazy, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './v4/v4.css';
import './v3/v3.css';
import './cm/cm.css';
import { FoldedCorner } from './components/FoldedCorner';
import { NotFoundPage } from './components/NotFoundPage';
import { QuestionsNavigator } from './components/QuestionsNavigator';
import { useHighlightCollector } from './hooks/useHighlightCollector';
import { useLocalTelemetry } from './hooks/useLocalTelemetry';

import { CHAPTERS } from './data/siteConfig';

// Full Monochrome Controlled Madness Experience (/)
import { Scene1Mono } from './v4/Scene1Mono';
import { Scene2Mono } from './v4/Scene2Mono';
import { Scene3Mono } from './v4/Scene3Mono';
import { Scene4Mono } from './v4/Scene4Mono';
import { Scene5Mono } from './v4/Scene5Mono';
import { Scene6Mono } from './v4/Scene6Mono';
import { Scene7Mono } from './v4/Scene7Mono';
import { SceneFourthWall } from './v4/SceneFourthWall';
import { Scene8Mono } from './v4/Scene8Mono';
import { EndingReceiptMono } from './v4/EndingReceiptMono';

// Recoverable v3 chalk/vermilion benchmark (/v3)
import { Scene1Open } from './v3/Scene1Open';
import { Scene2OriginZensick } from './v3/Scene2OriginZensick';
import { Scene3Tanish } from './v3/Scene3Tanish';

// Recoverable Controlled Madness full build (/cm-v2)
import { ColdOpenCM } from './cm/ColdOpenCM';
import { Chapter2ZensickCM } from './cm/Chapter2ZensickCM';
import { Chapter3FabricCM } from './cm/Chapter3FabricCM';
import { MeanwhileNovelCM } from './cm/MeanwhileNovelCM';
import { Chapter4SkincareCM } from './cm/Chapter4SkincareCM';
import { Chapter5RedPenCM } from './cm/Chapter5RedPenCM';
import { MeanwhileMusicCM } from './cm/MeanwhileMusicCM';
import { Chapter6ArchiveCM } from './cm/Chapter6ArchiveCM';
import { Chapter7BigFourCM } from './cm/Chapter7BigFourCM';
import { Chapter8JobCM } from './cm/Chapter8JobCM';
import { EndingReceiptCM } from './cm/EndingReceiptCM';
const Chapter1OriginCM = lazy(() =>
  import('./cm/Chapter1OriginCM').then((m) => ({ default: m.Chapter1OriginCM }))
);

// Recoverable Prototype Studio (/prototypes, /proto/1..3)
import { PrototypeChrome, ProtoRoute } from './prototypes/PrototypeChrome';
import { PrototypeHub } from './prototypes/PrototypeHub';
const Prototype1Kinetic = lazy(() =>
  import('./prototypes/Prototype1Kinetic').then((m) => ({ default: m.Prototype1Kinetic }))
);
const Prototype2Spatial = lazy(() =>
  import('./prototypes/Prototype2Spatial').then((m) => ({ default: m.Prototype2Spatial }))
);
const Prototype3Broadcast = lazy(() =>
  import('./prototypes/Prototype3Broadcast').then((m) => ({ default: m.Prototype3Broadcast }))
);

type AppRoute = 'v4' | 'v3' | 'cm-v2' | 'hub' | 'proto1' | 'proto2' | 'proto3' | '404';

function parseRoute(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/index.html') return 'v4';
  if (clean === '/v3') return 'v3';
  if (clean === '/cm-v2') return 'cm-v2';
  if (clean === '/prototypes') return 'hub';
  if (clean === '/proto/1') return 'proto1';
  if (clean === '/proto/2') return 'proto2';
  if (clean === '/proto/3') return 'proto3';
  return '404';
}

export const App: React.FC = () => {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [recruiterOpen, setRecruiterOpen] = useState(false);
  const [inverted, setInverted] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [scrollTelemetry, setScrollTelemetry] = useState({ pct: 0, sceneLabel: 'Open' });

  const {
    activeSeconds,
    reachedChapters,
    totalQuestions,
    openedExhibits,
    currentChapterId,
    recordExhibit,
  } = useLocalTelemetry();

  const {
    highlights,
    highlighterMode,
    setHighlighterMode,
    toggleHighlight,
    isHighlighted,
    clearHighlights,
  } = useHighlightCollector();

  useEffect(() => {
    const onPop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (document?.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
  }, [pathname]);

  useEffect(() => {
    if (parseRoute(pathname) !== 'v4') return;
    const landmarks: Array<[string, string]> = [
      ['cold-open', '00. Open'],
      ['chapter-1', '01. Origin'],
      ['chapter-2', '02. Reality'],
      ['chapter-3', '03. Tanish'],
      ['chapter-4', '04. XY'],
      ['chapter-5', '05. Audit'],
      ['chapter-6', '06. Wiring'],
      ['chapter-7', '07. Big Four'],
      ['fourth-wall', '07+. Built'],
      ['chapter-8', '08. Job'],
      ['ending-receipt', '09. Receipt'],
    ];
    let raf = 0;
    const updateHud = () => {
      raf = 0;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const y = window.scrollY;
      const pct = Math.min(100, Math.max(0, Math.round((y / max) * 100)));
      let sceneLabel = '00. Open';
      for (const [id, label] of landmarks) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + y - 220;
          if (y >= top) sceneLabel = label;
        }
      }
      setScrollTelemetry((prev) =>
        prev.pct === pct && prev.sceneLabel === sceneLabel ? prev : { pct, sceneLabel }
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateHud);
    };
    updateHud();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname]);

  const navigateProto = (r: ProtoRoute) => {
    const map: Record<ProtoRoute, string> = {
      hub: '/prototypes',
      proto1: '/proto/1',
      proto2: '/proto/2',
      proto3: '/proto/3',
      v1: '/',
    };
    const target = map[r];
    window.history.pushState({}, '', target);
    setPathname(target);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setTimeout(() => ScrollTrigger.refresh(), 80);
  };

  const route = parseRoute(pathname);

  if (route === '404') {
    return (
      <NotFoundPage
        onReturnHome={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
        }}
      />
    );
  }

  // Primary Route (/): Full Monochrome Experience
  if (route === 'v4') {
    const jumpToSection = (id: string) => {
      setIndexOpen(false);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    return (
      <div className={`v4-shell ${inverted ? 'is-inverted' : ''}`}>
        <a href="#chapter-1" className="skip-link">
          Skip to story
        </a>

        {/* Permanent 4-column Swiss 1px hairline overlay */}
        <div className="v4-gridlines" aria-hidden="true">
          <div className="v4-gridline" />
          <div className="v4-gridline" />
          <div className="v4-gridline" />
          <div className="v4-gridline" />
        </div>

        {/* Top Signal Red hairline scroll progress */}
        <div
          className="v4-progress-bar no-print"
          style={{ transform: `scaleX(${scrollTelemetry.pct / 100})` }}
          aria-hidden="true"
        />

        {/* Bottom-left Invert Color utility */}
        <button
          type="button"
          onClick={() => setInverted((v) => !v)}
          aria-pressed={inverted}
          className="v4-invert-btn no-print"
        >
          <span className="v4-invert-dot" aria-hidden="true" />
          Invert color
        </button>

        {/* Bottom-right Clickable Monochrome Index & Coordinate HUD */}
        <button
          type="button"
          onClick={() => setIndexOpen((o) => !o)}
          aria-expanded={indexOpen}
          aria-controls="v4-chapter-drawer"
          className="v4-coord-hud no-print"
        >
          <span>{scrollTelemetry.sceneLabel}</span>
          <span className="v4-coord-pct">{reachedChapters.length} of {totalQuestions}</span>
          <strong>{String(scrollTelemetry.pct).padStart(3, '0')}%</strong>
        </button>

        {indexOpen && (
          <nav
            id="v4-chapter-drawer"
            aria-label="Chapter index"
            className="v4-index-drawer no-print"
          >
            <div className="v4-index-head v4-micro">
              <span>QUESTIONS REACHED: {reachedChapters.length} OF {totalQuestions}</span>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => {
                    setHighlighterMode((m) => !m);
                    recordExhibit('v4_highlighter_toggle');
                  }}
                  style={{
                    background: highlighterMode ? 'var(--m-accent)' : 'transparent',
                    color: highlighterMode ? '#FFFFFF' : 'var(--m-ink)',
                    border: '1px solid currentColor',
                    padding: '3px 7px',
                    cursor: 'pointer',
                    fontSize: '10px',
                    fontFamily: 'inherit',
                  }}
                >
                  {highlighterMode ? 'Highlighter: On' : 'Highlight'}
                </button>
                <button
                  type="button"
                  onClick={() => setIndexOpen(false)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--m-ink)',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                    fontSize: '11px',
                  }}
                >
                  Close ×
                </button>
              </div>
            </div>
            <ol className="v4-index-list">
              {CHAPTERS.map((ch) => (
                <React.Fragment key={ch.id}>
                  <li>
                    <button
                      type="button"
                      onClick={() => jumpToSection(ch.id)}
                      className={`v4-index-item ${currentChapterId === ch.id ? 'is-current' : ''}`}
                    >
                      <span className="v4-micro" style={{ color: 'var(--m-accent)' }}>
                        {ch.number}
                      </span>
                      <span>{ch.question}</span>
                      <span className="v4-micro" style={{ color: 'var(--m-muted)', fontSize: '10px' }}>
                        {reachedChapters.includes(ch.id) ? 'READ' : ''}
                      </span>
                    </button>
                  </li>
                  {ch.id === 'chapter-7' && (
                    <li>
                      <button
                        type="button"
                        onClick={() => jumpToSection('fourth-wall')}
                        className="v4-index-item"
                      >
                        <span className="v4-micro" style={{ color: 'var(--m-accent)' }}>
                          !
                        </span>
                        <span>Wait. Who do you think built this website?</span>
                        <span className="v4-micro" style={{ color: 'var(--m-accent)', fontSize: '10px' }}>
                          BREAK
                        </span>
                      </button>
                    </li>
                  )}
                </React.Fragment>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => jumpToSection('ending-receipt')}
                  className="v4-index-item"
                >
                  <span className="v4-micro" style={{ color: 'var(--m-accent)' }}>
                    09
                  </span>
                  <span>Attention receipt &amp; contact</span>
                  <span className="v4-micro" />
                </button>
              </li>
            </ol>
          </nav>
        )}

        <FoldedCorner
          isOpen={recruiterOpen}
          onOpen={() => setRecruiterOpen(true)}
          onClose={() => setRecruiterOpen(false)}
        />

        <Scene1Mono />

        <main id="main-content">
          <Scene2Mono />
          <Scene3Mono />
          <Scene4Mono
            highlighterMode={highlighterMode}
            isHighlighted={isHighlighted}
            onToggleHighlight={toggleHighlight}
            onInteract={recordExhibit}
          />
          <Scene5Mono
            highlighterMode={highlighterMode}
            isHighlighted={isHighlighted}
            onToggleHighlight={toggleHighlight}
            onInteract={recordExhibit}
          />
          <Scene6Mono onInteract={recordExhibit} />
          <Scene7Mono
            highlighterMode={highlighterMode}
            isHighlighted={isHighlighted}
            onToggleHighlight={toggleHighlight}
            onInteract={recordExhibit}
          />
          <SceneFourthWall
            highlighterMode={highlighterMode}
            isHighlighted={isHighlighted}
            onToggleHighlight={toggleHighlight}
            onInteract={recordExhibit}
          />
          <Scene8Mono
            highlighterMode={highlighterMode}
            isHighlighted={isHighlighted}
            onToggleHighlight={toggleHighlight}
          />
          <EndingReceiptMono
            activeSeconds={activeSeconds}
            reachedCount={reachedChapters.length}
            totalQuestions={totalQuestions}
            openedExhibitsCount={openedExhibits.length}
            highlights={highlights}
            onClearHighlights={clearHighlights}
            onOpenRecruiterSheet={() => setRecruiterOpen(true)}
          />
        </main>
      </div>
    );
  }

  // Recoverable v3 chalk/vermilion benchmark
  if (route === 'v3') {
    return (
      <div className="v3-shell">
        <FoldedCorner
          isOpen={recruiterOpen}
          onOpen={() => setRecruiterOpen(true)}
          onClose={() => setRecruiterOpen(false)}
        />
        <Scene1Open />
        <main id="main-content">
          <Scene2OriginZensick />
          <Scene3Tanish onOpenResume={() => setRecruiterOpen(true)} />
        </main>
      </div>
    );
  }

  // Recoverable Prototype Routes
  if (route !== 'cm-v2') {
    const activeProto: ProtoRoute = route === 'hub' ? 'hub' : route;
    return (
      <>
        <FoldedCorner
          isOpen={recruiterOpen}
          onOpen={() => setRecruiterOpen(true)}
          onClose={() => setRecruiterOpen(false)}
        />
        {route !== 'hub' && (
          <PrototypeChrome
            active={activeProto}
            onNavigate={navigateProto}
            theme={route === 'proto3' ? 'light' : 'dark'}
          />
        )}
        {route === 'hub' && <PrototypeHub onLaunch={navigateProto} />}
        <Suspense fallback={null}>
          {route === 'proto1' && <Prototype1Kinetic />}
          {route === 'proto2' && <Prototype2Spatial />}
          {route === 'proto3' && <Prototype3Broadcast />}
        </Suspense>
      </>
    );
  }

  // Recoverable Previous Controlled Madness Full Build (/cm-v2)
  return (
    <div className="cm-shell">
      <a href="#chapter-1" className="skip-link">
        Skip to first question
      </a>
      <FoldedCorner
        isOpen={recruiterOpen}
        onOpen={() => setRecruiterOpen(true)}
        onClose={() => setRecruiterOpen(false)}
      />
      <QuestionsNavigator
        reachedCount={reachedChapters.length}
        totalQuestions={totalQuestions}
        reachedChapters={reachedChapters}
        currentChapterId={currentChapterId}
        highlighterMode={highlighterMode}
        onToggleHighlighter={() => {
          setHighlighterMode((m) => !m);
          recordExhibit('cm_highlighter_toggle');
        }}
        highlightCount={highlights.length}
      />
      <ColdOpenCM onInteract={recordExhibit} />
      <main id="main-content">
        <div id="chapter-1">
          <Suspense fallback={<section style={{ minHeight: '100vh', background: '#0D0F14' }} />}>
            <Chapter1OriginCM
              highlighterMode={highlighterMode}
              isHighlighted={isHighlighted}
              onToggleHighlight={toggleHighlight}
            />
          </Suspense>
        </div>
        <Chapter2ZensickCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
          onInteract={recordExhibit}
        />
        <Chapter3FabricCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
          onInteract={recordExhibit}
        />
        <MeanwhileNovelCM />
        <Chapter4SkincareCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
          onInteract={recordExhibit}
        />
        <Chapter5RedPenCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
          onInteract={recordExhibit}
        />
        <MeanwhileMusicCM onInteract={recordExhibit} />
        <Chapter6ArchiveCM onInteract={recordExhibit} />
        <Chapter7BigFourCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
          onInteract={recordExhibit}
        />
        <Chapter8JobCM
          highlighterMode={highlighterMode}
          isHighlighted={isHighlighted}
          onToggleHighlight={toggleHighlight}
        />
        <EndingReceiptCM
          activeSeconds={activeSeconds}
          reachedCount={reachedChapters.length}
          totalQuestions={totalQuestions}
          openedExhibitsCount={openedExhibits.length}
          highlights={highlights}
          onClearHighlights={clearHighlights}
          onOpenRecruiterSheet={() => setRecruiterOpen(true)}
        />
      </main>
    </div>
  );
};

export default App;
