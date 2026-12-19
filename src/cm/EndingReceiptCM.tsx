import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightItem } from '../hooks/useHighlightCollector';
import { SITE_META } from '../data/siteConfig';
import { analytics } from '../utils/analytics';

gsap.registerPlugin(ScrollTrigger);

interface EndingReceiptCMProps {
  activeSeconds: number;
  reachedCount: number;
  totalQuestions: number;
  openedExhibitsCount: number;
  highlights: HighlightItem[];
  onClearHighlights: () => void;
  onOpenRecruiterSheet: () => void;
}

function fmt(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const EndingReceiptCM: React.FC<EndingReceiptCMProps> = ({
  activeSeconds,
  reachedCount,
  totalQuestions,
  openedExhibitsCount,
  highlights,
  onClearHighlights,
  onOpenRecruiterSheet,
}) => {
  const rootRef = useRef<HTMLElement | null>(null);
  const [verdict, setVerdict] = useState<'yes' | 'no' | null>(null);
  const [question, setQuestion] = useState('');
  const [includeHL, setIncludeHL] = useState(true);
  const [consent, setConsent] = useState(() => analytics.hasConsent());

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cm-receipt-paper',
        { yPercent: -68 },
        {
          yPercent: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.cm-printer-wrap',
            start: 'top 82%',
            end: 'top 36%',
            scrub: 0.7,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const visitDate = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }).format(new Date());
    } catch {
      return 'Today';
    }
  }, []);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('Question after reading Vyom, Explained.');
    const lines = [
      question.trim() || 'Hi Vyom — saw your anti-portfolio and wanted to ask about...',
    ];
    if (includeHL && highlights.length > 0) {
      lines.push('', 'Lines highlighted while reading:');
      highlights.forEach((h) => lines.push(`- "${h.text}" (${h.chapter})`));
    }
    return `mailto:${SITE_META.email}?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [question, includeHL, highlights]);

  return (
    <>
      <section
        id="ending-receipt"
        ref={rootRef}
        className="cm-band cm-end-root"
        aria-labelledby="cm-end-heading"
      >
        <div className="cm-container">
          <div className="cm-end-grid">
            {/* Left: Callback & Direct Conversion */}
            <div>
              <span className="cm-tag" style={{ color: 'var(--cm-acid)' }}>
                THE ENDING // CALLBACK TO 00
              </span>
              <h2 id="cm-end-heading" className="cm-q" style={{ marginBottom: '12px' }}>
                Well? Did it work?
              </h2>
              <p style={{ margin: '0 0 20px', color: 'var(--cm-muted)' }}>
                Did I make you forget you were reading a portfolio?
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    setVerdict('yes');
                    analytics.track('ending_response', 'yes');
                  }}
                  aria-pressed={verdict === 'yes'}
                  className={`cm-btn ${verdict === 'yes' ? 'cm-btn--acid' : ''}`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVerdict('no');
                    analytics.track('ending_response', 'no');
                  }}
                  aria-pressed={verdict === 'no'}
                  className={`cm-btn ${verdict === 'no' ? 'cm-btn--acid' : ''}`}
                >
                  Not really
                </button>
              </div>

              {verdict === 'yes' && (
                <p className="cm-verdict">Good. That was the only thing I was testing.</p>
              )}
              {verdict === 'no' && (
                <p className="cm-verdict">
                  Fair. You still scrolled all the way to the bottom, which counts for something.
                </p>
              )}

              <div className="cm-cta-wrap">
                <p className="cm-signoff">Anyway. I’m Vyom.</p>
                <p style={{ margin: '0 0 18px', color: 'var(--cm-muted)' }}>
                  Perhaps we should work together.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="cm-btn cm-btn--acid"
                    onClick={() => analytics.track('email_click', 'ending')}
                  >
                    Email me ({SITE_META.email})
                  </a>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cm-btn"
                    onClick={() => analytics.track('linkedin_click', 'ending')}
                  >
                    LinkedIn ↗
                  </a>
                  <button type="button" onClick={onOpenRecruiterSheet} className="cm-btn">
                    The boring PDF
                  </button>
                </div>
              </div>

              <div className="cm-ask-box">
                <label htmlFor="cm-ask-input">
                  ASK ME SOMETHING (OPENS YOUR EMAIL CLIENT)
                </label>
                <textarea
                  id="cm-ask-input"
                  rows={3}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="Ask about Tanish's leads, XY Essentials, Big Four, or open roles..."
                />

                {highlights.length > 0 && (
                  <div className="cm-hl-attach">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <input
                          type="checkbox"
                          checked={includeHL}
                          onChange={(e) => setIncludeHL(e.target.checked)}
                        />
                        Include {highlights.length} highlighted{' '}
                        {highlights.length === 1 ? 'line' : 'lines'}
                      </label>
                      <button type="button" onClick={onClearHighlights} className="cm-clear-btn">
                        Clear
                      </button>
                    </div>
                  </div>
                )}

                <div style={{ marginTop: '12px' }}>
                  <a href={mailtoHref} className="cm-btn">
                    Open email draft →
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Scroll-Printed Thermal Attention Receipt */}
            <div className="cm-printer-wrap" aria-label="Local attention receipt">
              <div className="cm-printer-slot" aria-hidden="true">
                <span>THERMAL RECEIPT // PRINTING</span>
                <span className="cm-slot-led" />
              </div>
              <div className="cm-printer-clip">
                <div className="cm-receipt-paper">
                  <div className="cm-r-head">
                    <span>VYOM, EXPLAINED // DELHI</span>
                    <span>#0001</span>
                  </div>
                  <div className="cm-r-title">ATTENTION RECEIPT</div>
                  <div className="cm-r-rule" />
                  <div className="cm-r-row">
                    <span>ACTIVE READING TIME</span>
                    <strong>{fmt(activeSeconds)}</strong>
                  </div>
                  <div className="cm-r-row">
                    <span>QUESTIONS REACHED</span>
                    <strong>
                      {reachedCount} / {totalQuestions}
                    </strong>
                  </div>
                  <div className="cm-r-row">
                    <span>EXHIBITS OPENED</span>
                    <strong>{openedExhibitsCount}</strong>
                  </div>
                  <div className="cm-r-row">
                    <span>HIGHLIGHTS SAVED</span>
                    <strong>{highlights.length}</strong>
                  </div>
                  <div className="cm-r-row">
                    <span>VISIT DATE</span>
                    <strong>{visitDate}</strong>
                  </div>
                  <div className="cm-r-rule" />
                  <p className="cm-r-terms">
                    ITEMS: 8 QUESTIONS · 2 INTERRUPTIONS · 1 RED PEN AUDIT.
                    <br />
                    TERMS: NO REFUNDS, NO HARD FEELINGS.
                    <br />
                    PRIVACY: COUNTED LOCALLY IN YOUR BROWSER (PAUSES WHEN TAB IS HIDDEN). SENT
                    NOWHERE.
                  </p>
                  <div className="cm-r-stamp">PAID IN ATTENTION</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="cm-footer">
        <div className="cm-container cm-footer-inner">
          <div>
            <strong>Vyom, Explained.</strong> · Delhi ·{' '}
            <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a> ·{' '}
            <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <div className="cm-footer-right">
            <span>
              Yes, I use measurement—I wired GA4 &amp; CAPI for VYRE. Active time above never leaves
              your browser.
            </span>
            <button
              type="button"
              onClick={() => {
                const next = !consent;
                setConsent(next);
                analytics.setConsent(next);
              }}
              aria-pressed={consent}
              className="cm-consent-btn"
            >
              External analytics: {consent ? 'Consent on (no endpoint)' : 'Off'}
            </button>
          </div>
        </div>
      </footer>

      <style>{`
        .cm-end-root {
          background: #111318;
        }
        .cm-end-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: clamp(28px, 5vw, 64px);
          align-items: start;
        }
        .cm-verdict {
          margin: 14px 0 0;
          font-family: 'Instrument Serif', serif;
          font-style: italic;
          font-size: 1.35rem;
          color: var(--cm-acid);
        }
        .cm-cta-wrap {
          margin-top: 34px;
          padding-top: 26px;
          border-top: 1px solid var(--cm-rule);
        }
        .cm-signoff {
          margin: 0 0 4px;
          font-family: 'Syne', sans-serif;
          font-weight: 700;
          font-size: clamp(1.5rem, 2.5vw, 2.1rem);
        }
        .cm-ask-box {
          margin-top: 28px;
          border: 1px solid var(--cm-rule-strong);
          background: #09090C;
          padding: 18px;
        }
        .cm-ask-box label {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--cm-tangerine);
          margin-bottom: 8px;
        }
        .cm-ask-box textarea {
          width: 100%;
          background: #141720;
          border: 1px solid var(--cm-rule);
          color: var(--cm-bone);
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.96rem;
          padding: 10px 12px;
        }
        .cm-hl-attach {
          margin-top: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: var(--cm-acid);
        }
        .cm-hl-attach label { color: var(--cm-acid); margin: 0; }
        .cm-clear-btn {
          background: none;
          border: none;
          color: var(--cm-muted);
          text-decoration: underline;
          cursor: pointer;
          font: inherit;
        }
        .cm-printer-wrap {
          max-width: 430px;
          margin-inline: auto;
          width: 100%;
        }
        .cm-printer-slot {
          background: #1B1E26;
          border: 1.5px solid rgba(245, 242, 235, 0.25);
          border-bottom: 4px solid #050507;
          padding: 10px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          letter-spacing: 0.09em;
          color: var(--cm-muted);
          position: relative;
          z-index: 3;
        }
        .cm-slot-led {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--cm-acid);
        }
        .cm-printer-clip {
          overflow: hidden;
          padding: 0 12px 16px;
        }
        .cm-receipt-paper {
          background: #F5F2EB;
          color: #0E0E10;
          padding: 24px 22px 28px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45);
          border-bottom: 4px dashed #0E0E10;
        }
        .cm-r-head {
          display: flex;
          justify-content: space-between;
          font-size: 0.66rem;
          color: #555148;
          margin-bottom: 10px;
        }
        .cm-r-title {
          font-size: 1rem;
          font-weight: 700;
          text-align: center;
          letter-spacing: 0.1em;
        }
        .cm-r-rule {
          border-top: 1px dashed rgba(14, 14, 16, 0.35);
          margin-block: 14px;
        }
        .cm-r-row {
          display: flex;
          justify-content: space-between;
          padding-block: 4px;
        }
        .cm-r-terms {
          margin: 0;
          font-size: 0.66rem;
          line-height: 1.55;
          color: #4D4A42;
        }
        .cm-r-stamp {
          margin: 18px auto 0;
          width: fit-content;
          border: 1.5px solid #2952FF;
          color: #2952FF;
          padding: 4px 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          transform: rotate(-2deg);
        }
        .cm-footer {
          background: #09090C;
          border-top: 1px solid var(--cm-rule);
          padding-block: 26px 86px;
          font-size: 0.88rem;
        }
        .cm-footer-inner {
          display: grid;
          gap: 10px;
        }
        .cm-footer-right {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.72rem;
          color: var(--cm-muted);
        }
        .cm-consent-btn {
          appearance: none;
          background: #141720;
          border: 1px solid var(--cm-rule-strong);
          color: var(--cm-bone);
          padding: 5px 10px;
          font: inherit;
          font-size: 0.68rem;
          cursor: pointer;
        }
        @media (max-width: 900px) {
          .cm-end-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
};
