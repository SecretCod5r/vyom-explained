import React, { useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export const Prototype2Spatial: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageState = useRef({
    cameraZ: 9.5,
    meshTiltX: 0.35,
    meshTwist: 0,
    mouseX: 0,
    mouseY: 0,
  });

  // Live Three.js WebGL Econometric & Spatial Monolith Field
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return; // Graceful fallback to dark background if WebGL disabled
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.4, 9.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    // Sculptural 3D regression grid mesh
    const planeGeo = new THREE.PlaneGeometry(16, 10, 38, 24);
    const pos = planeGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = Math.sin(x * 0.45) * Math.cos(y * 0.55) * 0.95;
      pos.setZ(i, z);
    }
    planeGeo.computeVertexNormals();

    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x2952ff,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    });
    const gridMesh = new THREE.Mesh(planeGeo, wireMat);
    gridMesh.rotation.x = -0.78;
    gridMesh.position.y = -1.1;
    scene.add(gridMesh);

    // Floating architectural monolith frames
    const boxGeo = new THREE.BoxGeometry(2.2, 3.1, 0.08);
    const edgesGeo = new THREE.EdgesGeometry(boxGeo);
    const edgeMat = new THREE.LineBasicMaterial({ color: 0xeae6df, transparent: true, opacity: 0.45 });
    const slab1 = new THREE.LineSegments(edgesGeo, edgeMat);
    slab1.position.set(-3.4, 0.5, 1.2);
    const slab2 = new THREE.LineSegments(edgesGeo, new THREE.LineBasicMaterial({ color: 0xff3b1d, transparent: true, opacity: 0.65 }));
    slab2.position.set(3.6, -0.3, 0.2);
    scene.add(slab1, slab2);

    const onPointerMove = (e: PointerEvent) => {
      stageState.current.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      stageState.current.mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderLoop = () => {
      const t = prefersReduced ? 0 : clock.getElapsedTime();
      const s = stageState.current;
      camera.position.z += (s.cameraZ - camera.position.z) * 0.1;
      camera.position.x += (s.mouseX * 0.45 - camera.position.x) * 0.06;
      camera.position.y += (-s.mouseY * 0.35 + 0.3 - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      gridMesh.rotation.z = s.meshTwist + t * 0.03;
      gridMesh.rotation.x = -0.78 + s.meshTiltX * 0.25;
      slab1.rotation.y = 0.25 + s.mouseX * 0.15 + t * 0.08;
      slab2.rotation.y = -0.3 + s.mouseX * 0.18 - t * 0.06;

      renderer?.render(scene, camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      planeGeo.dispose();
      wireMat.dispose();
      boxGeo.dispose();
      edgesGeo.dispose();
      edgeMat.dispose();
      renderer?.dispose();
    };
  }, []);

  // GSAP ScrollTrigger spatial choreography
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // ACT 1: Dolly through the word PORTFOLIO
      const tl1 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p2-act1',
          start: 'top top',
          end: '+=1400',
          scrub: 0.75,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl1
        .to(
          stageState.current,
          { cameraZ: 3.1, meshTwist: 0.55, duration: 0.9, ease: 'power2.inOut' },
          0
        )
        .to(
          '.p2-hero-question',
          { y: -60, opacity: 0, duration: 0.35 },
          0.05
        )
        .to(
          '.p2-portfolio-slab',
          {
            scale: 2.9,
            letterSpacing: '0.35em',
            opacity: 0,
            duration: 0.55,
            ease: 'power3.in',
          },
          0.05
        )
        .fromTo(
          '.p2-ring-reveal',
          { clipPath: 'circle(0% at 50% 50%)' },
          { clipPath: 'circle(95% at 50% 50%)', duration: 0.65, ease: 'power2.inOut' },
          0.28
        )
        .fromTo(
          '.p2-lets-find-out',
          { scale: 0.85, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'power3.out' },
          0.48
        );

      // ACT 2: Things Escalate (Equation -> Photo Collage -> Cobalt Sceptic -> Titanium Proof)
      const tl2 = gsap.timeline({
        scrollTrigger: {
          trigger: '.p2-act2',
          start: 'top top',
          end: '+=1950',
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
        },
      });

      tl2
        .to('.p2-econ-eq', { scale: 0.78, y: -140, opacity: 0.18, duration: 0.35 }, 0.05)
        .fromTo(
          '.p2-zensick-giant',
          { scale: 0.7, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' },
          0.12
        )
        .fromTo(
          '.p2-artefact-1',
          { x: -160, y: 180, rotation: -12, opacity: 0 },
          { x: 0, y: 0, rotation: -4, opacity: 1, duration: 0.45 },
          0.16
        )
        .fromTo(
          '.p2-artefact-2',
          { x: 180, y: 200, rotation: 10, opacity: 0 },
          { x: 0, y: 0, rotation: 3.5, opacity: 1, duration: 0.45 },
          0.24
        )
        .fromTo(
          '.p2-artefact-3',
          { y: 240, scale: 0.85, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.45 },
          0.32
        )
        // Cobalt Sceptic Wipe -> Titanium Work Monolith
        .fromTo(
          '.p2-sceptic-gate',
          { yPercent: 100 },
          { yPercent: 0, duration: 0.35, ease: 'power3.inOut' },
          0.56
        )
        .fromTo(
          '.p2-titanium-proof',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power3.inOut' },
          0.74
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="p2-root">
      {/* Persistent WebGL Canvas Behind Act 1 */}
      <canvas ref={canvasRef} className="p2-webgl-canvas" aria-hidden="true" />

      {/* ACT 1: SPATIAL DOLLY OPEN */}
      <section className="p2-act1" aria-label="Prototype 2 opening">
        <div className="p2-topbar">
          <span>VYOM, EXPLAINED // CONCEPT 02: SPATIAL WebGL</span>
          <span>FOUNDER OF ZENSICK · EX-VEYORA · HANSRAJ ECONOMICS</span>
        </div>

        <div className="p2-hero-center">
          <p className="p2-hero-question">
            <span>Quick experiment before you read anything.</span>
            Can I make you forget you’re reading a
          </p>
          <h1 className="p2-portfolio-slab">PORTFOLIO?</h1>
        </div>

        <div className="p2-bottom-cue">
          <span>MOVE CURSOR OR SCROLL TO ENTER THE FIELD ↓</span>
          <span>WebGL + GSAP</span>
        </div>

        <div className="p2-ring-reveal">
          <div className="p2-lets-find-out">
            <span className="p2-cobalt-tag">APERTURE OPENED</span>
            <h2>Let’s find out.</h2>
            <p>
              Econometrics gave me the bug for finding patterns in past data. In May 2025, I
              pointed it at marketing.
            </p>
          </div>
        </div>
      </section>

      {/* ACT 2: THINGS ESCALATE -> SCEPTIC -> TITANIUM WORK MONOLITH */}
      <section className="p2-act2" aria-label="Prototype 2 escalation and work scene">
        {/* Layer 1: Econometrics -> ZENSICK Chaos */}
        <div className="p2-escalate-stage">
          <div className="p2-econ-eq">
            <span>CUET PREP // ECONOMETRICS</span>
            <code>Y = β₀ + β₁X + ε</code>
          </div>

          <h2 className="p2-zensick-giant">ZENSICK</h2>

          <div className="p2-artefact p2-artefact-1">
            <img src="/assets/zensick-cafe.jpg" alt="Working on ZENSICK positioning" />
            <span>01 // POSITIONING</span>
          </div>

          <div className="p2-artefact p2-artefact-2">
            <img src="/assets/zensick-os-desk.jpg" alt="ZENSICK OS Notion dashboard" />
            <span>02 // DELIVERY OS</span>
          </div>

          <div className="p2-artefact p2-artefact-3">
            <img src="/assets/notebook-zensick-skit.jpg" alt="Notebook handwriting" />
            <span>03 // DELHI DESK NOTEBOOK</span>
          </div>
        </div>

        {/* Layer 2: Electric Cobalt Sceptic Gate */}
        <div className="p2-sceptic-gate">
          <span>THE SCEPTIC INTERRUPTS</span>
          <h2>“Cool collage. Has anyone actually paid you?”</h2>
        </div>

        {/* Layer 3: Warm Titanium Dual-Client Proof */}
        <div className="p2-titanium-proof">
          <div className="p2-titanium-inner">
            <div className="p2-titanium-head">
              <span>PROVEN COMMERCIAL WORK // TWO OPPOSITE BUYERS</span>
              <h2>Same agency. Different purchase psychology.</h2>
            </div>

            <div className="p2-dual-cards">
              <article className="p2-work-monolith">
                <span className="p2-work-idx">01 // B2B WHOLESALE TEXTILES</span>
                <h3>Tanish Creation</h3>
                <p>
                  Three-month engagement on ₹12,000/mo* ad budget. Built presence from 0 to 1,300+*
                  followers and supported wholesale buyer acquisition, including FirstCry India*.
                </p>
                <div className="p2-work-stat">
                  <strong>₹30 lakh*</strong>
                  <span>Client-reported bulk order (not independently attributed to ads)</span>
                </div>
              </article>

              <article className="p2-work-monolith p2-work-monolith--dark">
                <span className="p2-work-idx">02 // D2C MEN’S SKINCARE</span>
                <h3>XY Essentials</h3>
                <p>
                  Contributed to funnel optimisation, festive landing pages and conversion tracking.
                  Our performance marketing team built and ran the paid ads.
                </p>
                <div className="p2-work-stat">
                  <strong>3.2x*</strong>
                  <span>Team-led paid ROAS (shared credit, verified in Ch. 05)</span>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .p2-root {
          position: relative;
          background: #0D0F14;
          color: #EAE6DF;
          font-family: 'Space Grotesk', sans-serif;
          overflow-x: clip;
        }
        .p2-webgl-canvas {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 0;
        }
        .p2-act1 {
          position: relative;
          z-index: 2;
          height: 100vh;
          min-height: 680px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 24px clamp(20px, 4vw, 56px) 72px;
        }
        .p2-topbar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 12px;
          padding-right: 260px;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: rgba(234, 230, 223, 0.65);
        }
        .p2-hero-center {
          text-align: center;
          margin-block: auto;
        }
        .p2-hero-question {
          margin: 0 0 12px;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(1.75rem, 3.6vw, 3.4rem);
          line-height: 1.15;
        }
        .p2-hero-question span {
          display: block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: #FF3B1D;
          margin-bottom: 12px;
        }
        .p2-portfolio-slab {
          margin: 0;
          font-size: clamp(3.5rem, 12vw, 12rem);
          font-weight: 700;
          letter-spacing: -0.04em;
          line-height: 0.9;
          will-change: transform, opacity;
        }
        .p2-bottom-cue {
          display: flex;
          justify-content: space-between;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          color: rgba(234, 230, 223, 0.56);
        }
        .p2-ring-reveal {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(41, 82, 255, 0.96) 0%, #0D0F14 74%);
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 40px 24px;
          clip-path: circle(0% at 50% 50%);
        }
        .p2-cobalt-tag {
          display: inline-block;
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.74rem;
          letter-spacing: 0.12em;
          border: 1px solid rgba(234, 230, 223, 0.5);
          padding: 4px 12px;
          margin-bottom: 16px;
        }
        .p2-lets-find-out h2 {
          margin: 0 0 16px;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(3.6rem, 8.5vw, 8.5rem);
          font-weight: 400;
          line-height: 0.92;
        }
        .p2-lets-find-out p {
          margin: 0 auto;
          max-width: 46ch;
          font-size: 1.15rem;
          color: rgba(234, 230, 223, 0.88);
        }

        /* ACT 2 */
        .p2-act2 {
          position: relative;
          z-index: 3;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
          background: #101218;
        }
        .p2-escalate-stage {
          position: relative;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .p2-econ-eq {
          position: absolute;
          text-align: center;
          display: grid;
          gap: 10px;
        }
        .p2-econ-eq span {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.75rem;
          letter-spacing: 0.1em;
          color: #2952FF;
        }
        .p2-econ-eq code {
          font-family: 'IBM Plex Mono', monospace;
          font-size: clamp(1.5rem, 3.2vw, 3rem);
          color: #EAE6DF;
        }
        .p2-zensick-giant {
          margin: 0;
          font-size: clamp(4.5rem, 15vw, 15rem);
          font-weight: 700;
          letter-spacing: -0.05em;
          color: rgba(234, 230, 223, 0.14);
          pointer-events: none;
        }
        .p2-artefact {
          position: absolute;
          width: clamp(210px, 22vw, 320px);
          background: #EAE6DF;
          color: #101218;
          padding: 8px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.68rem;
        }
        .p2-artefact img {
          width: 100%;
          height: 170px;
          object-fit: cover;
          display: block;
          margin-bottom: 6px;
        }
        .p2-artefact-1 { top: 14%; left: 10%; }
        .p2-artefact-2 { top: 20%; right: 10%; }
        .p2-artefact-3 { bottom: 14%; left: 38%; }

        .p2-sceptic-gate {
          position: absolute;
          inset: 0;
          z-index: 6;
          background: #2952FF;
          color: #EAE6DF;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px clamp(24px, 6vw, 96px);
        }
        .p2-sceptic-gate span {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.78rem;
          letter-spacing: 0.1em;
          margin-bottom: 12px;
        }
        .p2-sceptic-gate h2 {
          margin: 0;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: clamp(2.6rem, 6vw, 5.8rem);
          line-height: 1;
          font-weight: 400;
          max-width: 18ch;
        }

        .p2-titanium-proof {
          position: absolute;
          inset: 0;
          z-index: 8;
          background: #EAE6DF;
          color: #101218;
          display: flex;
          align-items: center;
          padding: 40px clamp(20px, 4vw, 64px) 74px;
        }
        .p2-titanium-inner {
          width: 100%;
          max-width: 1280px;
          margin-inline: auto;
        }
        .p2-titanium-head span {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          color: #FF3B1D;
          font-weight: 600;
        }
        .p2-titanium-head h2 {
          margin: 8px 0 28px;
          font-size: clamp(1.9rem, 3.6vw, 3.4rem);
          letter-spacing: -0.03em;
          line-height: 1.04;
        }
        .p2-dual-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }
        .p2-work-monolith {
          border: 1.5px solid #101218;
          background: #F6F4EE;
          padding: clamp(22px, 3vw, 34px);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .p2-work-monolith--dark {
          background: #101218;
          color: #EAE6DF;
        }
        .p2-work-idx {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.7rem;
          color: #2952FF;
          letter-spacing: 0.08em;
        }
        .p2-work-monolith--dark .p2-work-idx {
          color: #FF3B1D;
        }
        .p2-work-monolith h3 {
          margin: 10px 0 12px;
          font-family: 'Instrument Serif', serif;
          font-size: clamp(1.8rem, 2.8vw, 2.5rem);
          font-weight: 400;
        }
        .p2-work-monolith p {
          margin: 0 0 24px;
          line-height: 1.5;
          opacity: 0.88;
        }
        .p2-work-stat {
          padding-top: 16px;
          border-top: 1px solid currentColor;
        }
        .p2-work-stat strong {
          display: block;
          font-size: clamp(2.1rem, 3.5vw, 3.2rem);
          line-height: 1;
        }
        .p2-work-stat span {
          font-family: 'IBM Plex Mono', monospace;
          font-size: 0.72rem;
          opacity: 0.72;
        }

        @media (prefers-reduced-motion: reduce) {
          .p2-act1,
          .p2-act2 {
            height: auto;
            min-height: 100vh;
          }
          .p2-ring-reveal,
          .p2-sceptic-gate,
          .p2-titanium-proof {
            position: relative;
            clip-path: none !important;
            transform: none !important;
          }
        }
        @media (max-width: 900px) {
          .p2-topbar { padding-right: 0; }
          .p2-dual-cards { grid-template-columns: 1fr; }
          .p2-artefact-2, .p2-artefact-3 { display: none; }
        }
      `}</style>
    </div>
  );
};
