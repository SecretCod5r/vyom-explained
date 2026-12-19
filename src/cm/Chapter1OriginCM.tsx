import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

interface Chapter1CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
}

export const Chapter1OriginCM: React.FC<Chapter1CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const camState = useRef({ z: 9.2, twist: 0, mx: 0, my: 0 });

  // WebGL 3D Econometric Wireframe Field behind Chapter 1
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.4, 9.2);

    const resize = () => {
      if (!renderer || !rootRef.current) return;
      const w = rootRef.current.clientWidth || window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
    };
    resize();

    const geo = new THREE.PlaneGeometry(16, 10, 34, 22);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      pos.setZ(i, Math.sin(x * 0.45) * Math.cos(y * 0.55) * 0.9);
    }
    const mat = new THREE.MeshBasicMaterial({
      color: 0x2952ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -0.82;
    mesh.position.y = -1.0;
    scene.add(mesh);

    const onMove = (e: PointerEvent) => {
      camState.current.mx = (e.clientX / window.innerWidth - 0.5) * 2;
      camState.current.my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);

    let raf = 0;
    const clock = new THREE.Clock();
    const loop = () => {
      const t = prefersReduced ? 0 : clock.getElapsedTime();
      const s = camState.current;
      camera.position.z += (s.z - camera.position.z) * 0.1;
      camera.position.x += (s.mx * 0.4 - camera.position.x) * 0.06;
      camera.position.y += (-s.my * 0.25 + 0.35 - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);
      mesh.rotation.z = s.twist + t * 0.03;
      renderer?.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      geo.dispose();
      mat.dispose();
      renderer?.dispose();
    };
  }, []);

  // Scroll-scrubbed Econometrics -> ZENSICK Escalation
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.cm1-pinned',
          start: 'top top',
          end: '+=1350',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl.to(camState.current, { z: 4.8, twist: 0.42, duration: 0.9 }, 0)
        .to('.cm1-econ-badge', { y: -32, opacity: 0.35, duration: 0.35 }, 0.08)
        .fromTo(
          '.cm1-zensick-bg',
          { scale: 0.75, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.1
        )
        .fromTo(
          '.cm1-card-1',
          { x: -120, y: 120, rotation: -10, opacity: 0 },
          { x: 0, y: 0, rotation: -3, opacity: 1, duration: 0.45 },
          0.18
        )
        .fromTo(
          '.cm1-card-2',
          { x: 140, y: 150, rotation: 9, opacity: 0 },
          { x: 0, y: 0, rotation: 2.5, opacity: 1, duration: 0.45 },
          0.28
        )
        .fromTo(
          '.cm1-story-card',
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power2.out' },
          0.42
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="cm1-root" aria-labelledby="cm1-heading">
      <div className="cm1-pinned">
        <canvas ref={canvasRef} className="cm1-canvas" aria-hidden="true" />

        <div className="cm-container cm1-inner">
          <div className="cm1-header">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag">01 // THE ORIGIN</span>
              <span className="cm-asked">Asked by: nobody. I made this one up.</span>
            </div>
            <h2 id="cm1-heading" className="cm-q">
              What happens when an economics student gets a little too interested in marketing?
            </h2>
          </div>

          <div className="cm1-stage">
            <div className="cm1-econ-badge">
              <span>CUET PREP → ECONOMETRICS</span>
              <code>Y = β₀ + β₁X + ε</code>
              <em>“Wait… could this work on marketing?”</em>
            </div>

            <div className="cm1-zensick-bg" aria-hidden="true">
              ZENSICK
            </div>

            <figure className="cm1-card cm1-card-1">
              <img
                src="/assets/desk-night.jpg"
                alt="Late night desk with ZENSICK presentation"
                loading="lazy"
              />
              <figcaption>04:44 // EARLY DECK</figcaption>
            </figure>

            <figure className="cm1-card cm1-card-2">
              <img
                src="/assets/zensick-os-desk.jpg"
                alt="ZENSICK OS workspace on laptop"
                loading="lazy"
              />
              <figcaption>MAY 2025 // NO INTERNSHIP APPLIED FOR</figcaption>
            </figure>

            <div className="cm1-story-card">
              <strong className="cm1-escalate">Things escalate.</strong>
              <p>
                I study Economics at Hansraj College. During CUET prep, I stumbled on econometrics—using
                past data to spot patterns and predict what happens next. Instead of applying for a
                summer internship like a sensible person, I started <strong>ZENSICK</strong> in May
                2025.
              </p>
              <p style={{ marginBottom: 0 }}>
                <HighlightableSentence
                  id="cm1-messy"
                  chapter="Chapter 1: The origin"
                  plainText="The first weeks were pure chaos: teaching myself analytics, conversion tracking and how to talk to founders who had actual money on the line."
                  isHighlighted={isHighlighted('cm1-messy')}
                  highlighterMode={highlighterMode}
                  onToggle={onToggleHighlight}
                >
                  The first weeks were pure chaos: teaching myself analytics, conversion tracking
                  and how to talk to founders who had actual money on the line.
                </HighlightableSentence>
              </p>

              <div className="cm-sceptic-bar" style={{ marginTop: '18px', paddingTop: '14px' }}>
                <div>
                  <span className="cm-sceptic-label">Margin · the sceptic</span>
                  <p className="cm-sceptic-line" style={{ fontSize: '1.25rem' }}>
                    “Right. But what do you actually do all day?”
                  </p>
                </div>
                <a href="#chapter-2" className="cm-btn" style={{ padding: '7px 12px', fontSize: '0.72rem' }}>
                  Ask Papa ↓
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cm1-root {
          position: relative;
          background: #0D0F14;
          border-top: 1px solid var(--cm-rule);
        }
        .cm1-pinned {
          position: relative;
          height: 100vh;
          min-height: 700px;
          overflow: hidden;
          display: flex;
          align-items: stretch;
        }
        .cm1-canvas {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        .cm1-inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding-top: clamp(28px, 4vw, 48px);
          padding-bottom: 72px;
        }
        .cm1-header {
          max-width: 980px;
        }
        .cm1-stage {
          position: relative;
          flex: 1;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-top: 16px;
        }
        .cm1-econ-badge {
          position: absolute;
          top: 6%;
          left: 0;
          display: grid;
          gap: 4px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.74rem;
          color: #7D98FF;
        }
        .cm1-econ-badge code {
          font-size: clamp(1.3rem, 2.4vw, 2.1rem);
          color: #F5F2EB;
        }
        .cm1-econ-badge em {
          font-family: 'Instrument Serif', serif;
          font-size: 1.15rem;
          color: #A9A49A;
        }
        .cm1-zensick-bg {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Syne', sans-serif;
          font-weight: 800;
          font-size: clamp(5rem, 17vw, 17rem);
          letter-spacing: -0.05em;
          color: rgba(245, 242, 235, 0.08);
          pointer-events: none;
          user-select: none;
        }
        .cm1-card {
          position: absolute;
          margin: 0;
          background: #F5F2EB;
          color: #09090C;
          padding: 7px;
          width: clamp(210px, 21vw, 300px);
          box-shadow: 0 22px 50px rgba(0, 0, 0, 0.55);
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.66rem;
        }
        .cm1-card img {
          width: 100%;
          height: 145px;
          object-fit: cover;
          display: block;
          margin-bottom: 5px;
        }
        .cm1-card-1 { top: 4%; right: 20%; }
        .cm1-card-2 { top: 20%; right: 2%; }

        .cm1-story-card {
          position: relative;
          z-index: 4;
          max-width: 600px;
          background: rgba(17, 19, 24, 0.92);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(245, 242, 235, 0.22);
          border-left: 4px solid var(--cm-acid);
          padding: clamp(18px, 2.6vw, 28px);
        }
        .cm1-escalate {
          display: block;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: 1.75rem;
          font-weight: 400;
          color: var(--cm-acid);
          margin-bottom: 8px;
        }
        .cm1-story-card p {
          margin: 0 0 12px;
          font-size: 0.98rem;
          color: #DFDBD2;
        }
        @media (prefers-reduced-motion: reduce) {
          .cm1-pinned { height: auto; }
          .cm1-story-card { margin-top: 120px; }
        }
        @media (max-width: 900px) {
          .cm1-card-1, .cm1-card-2 { display: none; }
          .cm1-econ-badge { position: static; margin-bottom: 16px; }
          .cm1-stage { flex-direction: column; align-items: stretch; justify-content: flex-end; }
        }
      `}</style>
    </section>
  );
};
