import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

export const Scene2Mono: React.FC = () => {
  const rootRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particleState = useRef({
    chaos: 0,
    mouseX: 0,
    mouseY: 0,
    manualOverride: null as number | null,
  });
  const [papaOpen, setPapaOpen] = useState(false);
  const [particleMode, setParticleMode] = useState<'auto' | 'wave' | 'chaos'>('auto');
  const [activeArtifact, setActiveArtifact] = useState<'site' | 'os' | null>(null);
  const [backdropClicks, setBackdropClicks] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [papaOpen, activeArtifact]);

  const toggleParticleMode = (mode: 'wave' | 'chaos') => {
    setParticleMode((prev) => {
      const next = prev === mode ? 'auto' : mode;
      particleState.current.manualOverride = next === 'wave' ? 0 : next === 'chaos' ? 1 : null;
      return next;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    let disposeAll: (() => void) | null = null;

    import('three').then((THREE) => {
      if (!canvasRef.current) return;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.z = 7.5;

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

      const count = 420;
      const positions = new Float32Array(count * 3);
      const ordered = new Float32Array(count * 3);
      const scattered = new Float32Array(count * 3);

      for (let i = 0; i < count; i++) {
        const t = (i / count - 0.5) * 10;
        const yOrder = Math.sin(t * 0.55) * 1.1 + t * 0.18;
        ordered[i * 3] = t;
        ordered[i * 3 + 1] = yOrder;
        ordered[i * 3 + 2] = 0;

        scattered[i * 3] = t + (Math.random() - 0.5) * 5.2;
        scattered[i * 3 + 1] = yOrder + (Math.random() - 0.5) * 4.8;
        scattered[i * 3 + 2] = (Math.random() - 0.5) * 3.5;

        positions[i * 3] = ordered[i * 3];
        positions[i * 3 + 1] = ordered[i * 3 + 1];
        positions[i * 3 + 2] = ordered[i * 3 + 2];
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const mat = new THREE.PointsMaterial({
        color: 0x8a8a8a,
        size: 0.05,
        transparent: true,
        opacity: 0.72,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      const onMove = (e: PointerEvent) => {
        particleState.current.mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        particleState.current.mouseY = (e.clientY / window.innerHeight - 0.5) * 0.4;
      };
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('resize', resize);

      let raf = 0;
      const loop = () => {
        const targetC =
          particleState.current.manualOverride !== null
            ? particleState.current.manualOverride
            : prefersReduced
            ? 0.5
            : particleState.current.chaos;
        const attr = geo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < count * 3; i++) {
          attr.array[i] =
            attr.array[i] +
            (ordered[i] + (scattered[i] - ordered[i]) * targetC - attr.array[i]) * 0.14;
        }
        attr.needsUpdate = true;
        points.rotation.y += (particleState.current.mouseX - points.rotation.y) * 0.05;
        points.rotation.x += (particleState.current.mouseY - points.rotation.x) * 0.05;
        renderer?.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();

      disposeAll = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('resize', resize);
        geo.dispose();
        mat.dispose();
        renderer?.dispose();
      };
    });

    return () => {
      if (disposeAll) disposeAll();
    };
  }, []);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.m2-question',
        { clipPath: 'inset(0 100% 0 0)', opacity: 0.2 },
        {
          clipPath: 'inset(0 0% 0 0)',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.m2-pinned',
            start: 'top 92%',
            end: 'top 15%',
            scrub: 0.5,
            refreshPriority: 18,
          },
        }
      );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.m2-pinned',
          start: 'top top',
          end: '+=1180',
          scrub: 0.65,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 17,
        },
      });

      tl.to(particleState.current, { chaos: 1, duration: 0.85 }, 0)
        .fromTo('.m2-escalate', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.28 }, 0.1)
        .fromTo('.m2-zensick-backdrop', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.42 }, 0.14)
        .fromTo('.m2-photo-a', { y: 56, clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 }, { y: 0, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.4, ease: 'power3.out' }, 0.2)
        .fromTo('.m2-photo-b', { y: 80, clipPath: 'inset(14% 0% 0% 0%)', opacity: 0 }, { y: -10, clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.42, ease: 'power3.out' }, 0.28)
        .fromTo('.m2-headache', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34 }, 0.34);

      gsap.fromTo(
        '.m2-papa-convo',
        { y: 26, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.m2-papa-convo',
            start: 'top 84%',
            end: 'top 44%',
            scrub: 0.5,
            refreshPriority: 16,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="chapter-1" ref={rootRef} className="m2-root" aria-labelledby="m2-heading">
      {/* PART A: Origin -> ZENSICK Escalation */}
      <div className="m2-pinned">
        <canvas ref={canvasRef} className="m2-canvas" aria-hidden="true" />

        <div className="m2-zensick-backdrop" aria-hidden="true">
          ZENSICK
        </div>

        <div className="m2-inner">
          <div className="m2-top-row">
            <div className="m2-idx-col">
              <span className="v4-micro m2-idx">01. THE ORIGIN</span>
              <div className="m2-mode-switch" role="group" aria-label="Particle state">
                <button
                  type="button"
                  onClick={() => toggleParticleMode('wave')}
                  className={`m2-mode-btn v4-micro ${particleMode === 'wave' ? 'is-active' : ''}`}
                >
                  Econometrics
                </button>
                <button
                  type="button"
                  onClick={() => toggleParticleMode('chaos')}
                  className={`m2-mode-btn v4-micro ${particleMode === 'chaos' ? 'is-active' : ''}`}
                >
                  Escalation
                </button>
              </div>
            </div>
            <h2 id="m2-heading" className="m2-question">
              What happens when an economics student gets a little too interested in marketing?
            </h2>
          </div>

          <p className="m2-escalate">Things escalate.</p>

          <div className="m2-bottom-grid">
            <div className="m2-headache">
              <h3>
                Meet my beautiful little headache<span style={{ color: 'var(--m-accent)' }}>.</span>{' '}
                ZENSICK.
              </h3>
              <p>
                CUET prep introduced me to econometrics, where you use old data to guess what
                happens next. I wondered if that worked on marketing. In May 2025, instead of
                applying for a summer internship like a sensible adult, I started a company.
              </p>
            </div>

            <div className="m2-photo-pair">
              <figure className={`m2-photo m2-photo-a ${activeArtifact === 'site' ? 'is-open' : ''}`}>
                <img
                  src="/assets/zensick-cafe.jpg"
                  alt="Working on ZENSICK positioning at a cafe"
                  loading="lazy"
                />
                <figcaption className="m2-cap-row v4-micro">
                  <span>01 · SITE BUILD (HOVER FOR COLOUR)</span>
                  <button
                    type="button"
                    className="m2-inspect-btn v4-micro"
                    onClick={() => setActiveArtifact((a) => (a === 'site' ? null : 'site'))}
                    aria-expanded={activeArtifact === 'site'}
                  >
                    {activeArtifact === 'site' ? 'Close' : '+ Note'}
                  </button>
                </figcaption>
                {activeArtifact === 'site' && (
                  <p className="m2-photo-note">
                    “We Don’t Guess. We Predict.” Confident homepage copy typed between coffees before
                    even surviving my first real client deadline.
                  </p>
                )}
              </figure>
              <figure className={`m2-photo m2-photo-b ${activeArtifact === 'os' ? 'is-open' : ''}`}>
                <img
                  src="/assets/zensick-os-desk.jpg"
                  alt="ZENSICK Notion delivery OS on desk"
                  loading="lazy"
                />
                <figcaption className="m2-cap-row v4-micro">
                  <span>02 · DELIVERY OS (HOVER FOR COLOUR)</span>
                  <button
                    type="button"
                    className="m2-inspect-btn v4-micro"
                    onClick={() => setActiveArtifact((a) => (a === 'os' ? null : 'os'))}
                    aria-expanded={activeArtifact === 'os'}
                  >
                    {activeArtifact === 'os' ? 'Close' : '+ Note'}
                  </button>
                </figcaption>
                {activeArtifact === 'os' && (
                  <p className="m2-photo-note">
                    Built ZENSICK OS in Notion so deadlines stopped living inside fifteen chaotic
                    WhatsApp threads.
                  </p>
                )}
              </figure>
            </div>
          </div>
        </div>
      </div>

      {/* PART B: Smooth Full-Bleed Contrast Interruption — Papa's Question */}
      <div id="chapter-2" className="m2-papa-band">
        <div className="m2-papa-convo">
          <div className="m2-papa-gutter">
            <span className="v4-micro m2-papa-kicker">MY FATHER, WALKING PAST AT 1 AM</span>
            <button
              type="button"
              onClick={() => setBackdropClicks((c) => c + 1)}
              className="m2-easter-tiny v4-micro"
              title="Random honesty"
            >
              {backdropClicks >= 2
                ? 'Easter egg: my laptop brightness stays at 100% at 3 AM too.'
                : '02. What I actually do'}
            </button>
          </div>

          <div className="m2-papa-dialogue">
            <h3 className="m2-papa-big">“Kya karta rehta hai pura din laptop pe?”</h3>
            <p className="m2-papa-aside">
              Which roughly translates to: “What do you keep doing on that laptop all day?” Fair
              question. My parents have been trying to figure that out for a while too.
            </p>
            <button
              type="button"
              onClick={() => setPapaOpen((v) => !v)}
              aria-expanded={papaOpen}
              className="m2-papa-btn v4-micro"
            >
              {papaOpen ? 'Put away the evidence' : 'Show him what I actually do'}
            </button>

            {papaOpen && (
              <div className="m2-papa-fan">
                <figure className="m2-papa-photo">
                  <img
                    src="/assets/desk-night.jpg"
                    alt="Late-night ZENSICK laptop workspace at 4:44 AM"
                  />
                  <figcaption className="v4-micro">4:44 AM · This is an addiction, not a hobby</figcaption>
                </figure>
                <div className="m2-papa-facts">
                  <p>
                    ZENSICK (incubated under MHCIIE, Hansraj College) works across B2B, D2C and SaaS
                    growth strategy, acquisition, creative direction and tracking:
                  </p>
                  <div className="m2-papa-chips v4-micro">
                    <span>B2B Textiles (Tanish)</span>
                    <span>D2C Skincare (XY Essentials)</span>
                    <span>Storefront &amp; Tracking (VYRE)</span>
                    <span>SaaS Strategy (StarrVault)</span>
                    <span>Brand Plan (QOTN)</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* PART C: Reality Check & Sceptic Hand-off */}
      <div className="m2-rows-band">
        <div className="m2-steps">
          <div className="m2-step-row">
            <div className="m2-step-left v4-micro">
              <span className="m2-sq" />
              SO, WHAT DO YOU DO?
            </div>
            <div className="m2-step-right">
              <p>
                Incubated under MHCIIE at Hansraj College, ZENSICK connects business problems to
                marketing decisions across growth strategy, paid campaigns, landing pages and
                analytics tracking.
              </p>
            </div>
          </div>

          <div className="m2-step-row">
            <div className="m2-step-left v4-micro">
              <span className="m2-sq" />
              THE CATCH
            </div>
            <div className="m2-step-right">
              <p>
                <strong>
                  I thought getting clients would be the hardest part of running a business. Then I
                  got clients.
                </strong>{' '}
                Managing specialists, hitting commercial deadlines, and turning tidy strategy slides
                into things customers actually buy taught me faster than any college textbook.
              </p>
            </div>
          </div>

          <div className="m2-step-row">
            <div className="m2-step-left v4-micro">
              <span className="m2-sq" />
              OFF CLOCK
            </div>
            <div className="m2-step-right">
              <p>
                Outside client work, I run, pick apart random hobbies purely out of curiosity, and
                occasionally start unnecessarily elaborate research projects nobody asked for.
              </p>
            </div>
          </div>
        </div>

        <div className="m2-sceptic-foot v4-micro">
          <span>
            <span className="m2-red-sq" aria-hidden="true" />
            (Sceptic) Charming. Did anyone actually pay you?
          </span>
          <a href="#chapter-3" className="m2-link">
            Next question: who is actually buying ↓
          </a>
        </div>
      </div>

      <style>{`
        .m2-root { background: var(--m-dark); color: var(--m-on-dark); }
        .m2-pinned {
          position: relative;
          height: 100vh;
          min-height: 680px;
          overflow: hidden;
          padding: 40px clamp(20px, 3vw, 44px) 84px;
        }
        .m2-canvas { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 0; }
        .m2-zensick-backdrop {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: clamp(5.5rem, 19vw, 18rem);
          font-weight: 700;
          letter-spacing: -0.06em;
          color: var(--m-dark-backdrop);
          pointer-events: none;
          user-select: none;
          z-index: 1;
        }
        .m2-inner {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .m2-top-row { display: grid; grid-template-columns: 1fr 3fr; align-items: start; }
        .m2-idx-col { display: grid; gap: 12px; justify-items: start; padding-top: 6px; }
        .m2-idx { color: var(--m-muted); }
        .m2-mode-switch { display: flex; flex-wrap: wrap; gap: 6px; }
        .m2-mode-btn {
          appearance: none;
          background: transparent;
          color: var(--m-muted);
          border: 1px solid var(--m-line-dark);
          padding: 4px 9px;
          font-size: 10.5px;
          cursor: pointer;
          transition: color 140ms ease, border-color 140ms ease;
        }
        .m2-mode-btn:hover,
        .m2-mode-btn.is-active { color: var(--m-on-dark); border-color: var(--m-accent); }
        .m2-question {
          margin: 0;
          font-size: clamp(1.9rem, 3.8vw, 3.7rem);
          font-weight: 600;
          line-height: 1.02;
          letter-spacing: -0.04em;
          max-width: 22ch;
        }
        .m2-escalate {
          margin: 0;
          padding-left: 25%;
          font-size: clamp(1.4rem, 2.2vw, 2rem);
          font-weight: 500;
          color: var(--m-accent);
          letter-spacing: -0.02em;
        }
        .m2-bottom-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; align-items: end; }
        .m2-headache { max-width: 520px; }
        .m2-headache h3 { margin: 0 0 10px; font-size: clamp(1.35rem, 2.1vw, 1.85rem); font-weight: 600; letter-spacing: -0.02em; }
        .m2-headache p { margin: 0; color: var(--m-muted-dark); font-size: 0.96rem; }

        .m2-photo-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .m2-photo {
          position: relative;
          margin: 0;
          background: var(--m-dark-surface);
          border: 1px solid var(--m-line-dark);
          padding: 6px;
          transition: border-color 180ms ease;
        }
        .m2-photo:hover,
        .m2-photo.is-open { border-color: var(--m-accent); }
        .m2-photo img {
          width: 100%;
          height: 168px;
          object-fit: cover;
          display: block;
          filter: grayscale(100%) contrast(1.12);
          transition: filter 320ms ease, transform 320ms ease;
          margin-bottom: 6px;
        }
        .m2-photo:hover img,
        .m2-photo.is-open img {
          filter: grayscale(0%) contrast(1.04);
          transform: scale(1.015);
        }
        .m2-cap-row { display: flex; justify-content: space-between; align-items: center; color: var(--m-muted); font-size: 9.5px; }
        .m2-inspect-btn {
          appearance: none;
          background: transparent;
          border: none;
          color: var(--m-on-dark);
          cursor: pointer;
          padding: 2px 4px;
          font-size: 10px;
        }
        .m2-inspect-btn:hover { color: var(--m-accent); }
        .m2-photo-note {
          margin: 8px 0 2px;
          padding-top: 8px;
          border-top: 1px solid var(--m-line-dark);
          font-size: 11.5px;
          line-height: 1.45;
          color: var(--m-muted-dark);
        }

        /* Full-bleed Contrast Conversational Interruption */
        .m2-papa-band {
          background: var(--m-light);
          color: var(--m-ink);
          border-top: 2px solid var(--m-accent);
          border-bottom: 1px solid var(--m-line-light);
          padding: clamp(54px, 6.5vw, 88px) clamp(20px, 3vw, 44px);
        }
        .m2-papa-convo {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 24px;
          align-items: start;
        }
        .m2-papa-gutter { display: grid; gap: 10px; justify-items: start; padding-top: 8px; }
        .m2-papa-kicker { color: var(--m-accent); font-size: 10.5px; font-weight: 600; }
        .m2-easter-tiny {
          appearance: none;
          background: none;
          border: none;
          padding: 0;
          color: var(--m-muted);
          text-align: left;
          cursor: pointer;
          font-size: 10.5px;
        }
        .m2-easter-tiny:hover { color: var(--m-ink); }
        .m2-papa-dialogue { display: grid; gap: 14px; justify-items: start; }
        .m2-papa-big {
          margin: 0;
          font-size: clamp(1.9rem, 3.6vw, 3.3rem);
          font-weight: 700;
          line-height: 1.02;
          letter-spacing: -0.04em;
          color: var(--m-ink);
        }
        .m2-papa-aside {
          margin: 0;
          max-width: 56ch;
          color: var(--m-muted);
          font-size: 0.98rem;
        }
        .m2-papa-btn {
          appearance: none;
          background: var(--m-ink);
          color: var(--m-light);
          border: 1px solid var(--m-ink);
          padding: 9px 16px;
          font-size: 11px;
          cursor: pointer;
          transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
        }
        .m2-papa-btn:hover { background: var(--m-accent); border-color: var(--m-accent); color: #FFFFFF; }

        .m2-papa-fan {
          margin-top: 10px;
          padding-top: 18px;
          border-top: 1px dashed var(--m-line-light);
          display: grid;
          grid-template-columns: 200px 1fr;
          gap: 20px;
          align-items: center;
          width: 100%;
        }
        .m2-papa-photo { margin: 0; display: grid; gap: 5px; }
        .m2-papa-photo img { width: 100%; height: 118px; object-fit: cover; display: block; border: 1px solid var(--m-line-light); }
        .m2-papa-photo figcaption { font-size: 9.5px; color: var(--m-muted); }
        .m2-papa-facts p { margin: 0 0 10px; font-size: 0.92rem; color: var(--m-ink); }
        .m2-papa-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .m2-papa-chips span { border: 1px solid var(--m-line-light); background: var(--m-surface); padding: 4px 9px; font-size: 10.5px; color: var(--m-ink); }

        .m2-rows-band {
          padding: clamp(44px, 5vw, 72px) clamp(20px, 3vw, 44px) 72px;
          display: grid;
          gap: 48px;
        }

        .m2-steps { display: grid; }
        .m2-step-row {
          display: grid;
          grid-template-columns: 1fr 2fr;
          padding-block: 24px;
          border-top: 1px solid var(--m-line-dark);
          align-items: start;
        }
        .m2-step-row:last-child { border-bottom: 1px solid var(--m-line-dark); }
        .m2-step-left { display: inline-flex; align-items: center; gap: 10px; color: var(--m-muted); }
        .m2-step-row:hover .m2-sq { background: var(--m-accent); }
        .m2-sq { width: 7px; height: 7px; background: var(--m-on-dark); transition: background-color 150ms ease; }
        .m2-step-right p { margin: 0; max-width: 58ch; color: var(--m-muted-dark); }
        .m2-link { color: var(--m-on-dark); text-decoration: underline; text-underline-offset: 4px; }
        .m2-link:hover { color: var(--m-accent); }
        .m2-sceptic-foot {
          padding-left: 25%;
          padding-right: 190px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 14px;
          color: var(--m-on-dark);
        }
        .m2-sceptic-foot > span { display: inline-flex; align-items: center; gap: 10px; }
        .m2-red-sq { width: 7px; height: 7px; background: var(--m-accent); display: inline-block; flex-shrink: 0; }

        @media (prefers-reduced-motion: reduce) {
          .m2-pinned { height: auto; }
          .m2-escalate, .m2-photo-a, .m2-photo-b, .m2-headache, .m2-papa-convo { opacity: 1 !important; clip-path: none !important; transform: none !important; }
        }
        @media (max-width: 900px) {
          .m2-top-row, .m2-bottom-grid, .m2-step-row, .m2-papa-fan, .m2-papa-convo { grid-template-columns: 1fr; gap: 16px; }
          .m2-escalate, .m2-sceptic-foot { padding-left: 0; padding-right: 0; }
          .m2-photo-pair { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
