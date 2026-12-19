import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightableSentence } from '../components/HighlightableSentence';

gsap.registerPlugin(ScrollTrigger);

interface Scene8MonoProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
}

export const Scene8Mono: React.FC<Scene8MonoProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [honestReply, setHonestReply] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [honestReply]);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.m8-quiet-fade',
        { y: 20, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.m8-root',
            start: 'top 78%',
            end: 'top 30%',
            scrub: 0.5,
            refreshPriority: 2,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="chapter-8" ref={rootRef} className="m8-root" aria-labelledby="m8-heading">
      <div className="m8-wrap">
        <div className="m8-grid">
          <div className="m8-label-col">
            <span className="v4-micro m8-idx">08. THE OBVIOUS QUESTION</span>
            <span className="v4-micro m8-asked">Asked silently by every hiring manager</span>
            <button
              type="button"
              onClick={() => setHonestReply((v) => !v)}
              aria-expanded={honestReply}
              className="m8-blunt-btn v4-micro"
            >
              {honestReply ? 'Hide honest note' : 'The short honest version'}
            </button>
            {honestReply && (
              <p className="m8-blunt-note">
                Sitting inside your own head stops teaching you what working next to sharper teams
                does.
              </p>
            )}
          </div>

          <div className="m8-main">
            <h2 id="m8-heading" className="m8-headline m8-quiet-fade">
              How do you convince someone to hire you when you’re also, technically, your own boss?
            </h2>

            <p className="m8-quip m8-quiet-fade">
              Apparently, you spend an unreasonable number of hours designing a website about it.
            </p>

            <div className="m8-letter m8-quiet-fade">
              <p>
                Fair question. And yes, I have worked inside a team before. From{' '}
                <strong>June to October 2025</strong>, I was remote Head of Marketing at{' '}
                <strong>Veyora</strong>, an early-stage business. Most days involved brand content
                planning, social campaigns, creator outreach, and building SOPs so marketing stopped
                living inside disconnected WhatsApp messages.
              </p>

              <p>
                <HighlightableSentence
                  id="v4-ch8-reason"
                  chapter="Chapter 8: Why would a founder want a job?"
                  plainText="Running ZENSICK taught me how to think like an owner. Now I want to work inside experienced marketing teams, solve harder growth problems alongside sharper specialists, and contribute properly to what the company is building."
                  isHighlighted={isHighlighted('v4-ch8-reason')}
                  highlighterMode={highlighterMode}
                  onToggle={onToggleHighlight}
                >
                  Running ZENSICK taught me how to think like an owner. Now I want to work inside
                  experienced marketing teams, solve harder growth problems alongside sharper
                  specialists, and contribute properly to what the company is building.
                </HighlightableSentence>
              </p>

              <p className="m8-subtle">
                What you actually get: someone who investigates the buyer before opening Ads
                Manager, checks whether tracking is telling the truth, and refuses to call a pretty
                dashboard metric commercial growth when it isn’t.
              </p>
            </div>
          </div>

          <aside className="m8-aside m8-quiet-fade">
            <span className="v4-micro m8-aside-k">EXPLORING ROLES IN</span>
            <ul>
              <li>Growth Marketing</li>
              <li>Marketing &amp; Brand Strategy</li>
              <li>Customer Acquisition &amp; Funnels</li>
              <li>Founder’s Office &amp; GTM</li>
            </ul>
            <p className="m8-aside-quip v4-micro">
              Yes, I still get annoyed when a button sits 2px off center on mobile.
            </p>
          </aside>
        </div>
      </div>

      <style>{`
        .m8-root { background: var(--m-dark); color: var(--m-on-dark); border-top: 1px solid var(--m-line-dark); }
        .m8-wrap { padding: clamp(84px, 11vw, 148px) clamp(20px, 3vw, 44px); }
        .m8-grid { display: grid; grid-template-columns: 1fr 2.1fr 0.9fr; gap: clamp(24px, 4vw, 56px); align-items: start; }
        .m8-label-col { display: grid; gap: 6px; padding-top: 6px; justify-items: start; }
        .m8-idx { color: var(--m-accent); }
        .m8-asked { color: var(--m-muted); font-size: 10.5px; }
        .m8-blunt-btn {
          margin-top: 12px;
          appearance: none;
          background: transparent;
          color: var(--m-on-dark);
          border: 1px solid var(--m-line-dark);
          padding: 6px 10px;
          font-size: 10.5px;
          cursor: pointer;
        }
        .m8-blunt-btn:hover { border-color: var(--m-accent); color: var(--m-accent); }
        .m8-blunt-note { margin: 6px 0 0; font-size: 0.85rem; color: var(--m-accent); max-width: 28ch; }
        .m8-headline { margin: 0; font-size: clamp(2rem, 3.8vw, 3.6rem); font-weight: 700; line-height: 0.98; letter-spacing: -0.045em; max-width: 19ch; }
        .m8-quip { margin: 18px 0 30px; color: var(--m-accent); font-size: clamp(1.1rem, 1.8vw, 1.45rem); font-weight: 500; letter-spacing: -0.02em; }
        .m8-letter { display: grid; gap: 18px; max-width: 58ch; }
        .m8-letter p { margin: 0; font-size: 1rem; color: var(--m-on-dark); line-height: 1.65; }
        .m8-subtle { color: var(--m-muted-dark) !important; }
        .m8-aside { border-top: 2px solid var(--m-accent); padding-top: 16px; display: grid; gap: 14px; }
        .m8-aside-k { color: var(--m-muted); font-size: 10.5px; }
        .m8-aside ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; }
        .m8-aside li { padding-bottom: 8px; border-bottom: 1px solid var(--m-line-dark); }
        .m8-aside-quip { margin: 0; font-size: 10.5px; color: var(--m-muted); }
        @media (max-width: 900px) { .m8-grid { grid-template-columns: 1fr; } }
      `}</style>
    </section>
  );
};
