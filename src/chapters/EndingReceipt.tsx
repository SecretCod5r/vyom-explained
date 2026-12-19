import React, { useMemo, useState } from 'react';
import { HighlightItem } from '../hooks/useHighlightCollector';
import { SITE_META } from '../data/siteConfig';
import { analytics } from '../utils/analytics';

interface EndingReceiptProps {
  activeSeconds: number;
  reachedCount: number;
  totalQuestions: number;
  openedExhibitsCount: number;
  highlights: HighlightItem[];
  onClearHighlights: () => void;
  onOpenRecruiterSheet: () => void;
}

function formatDuration(totalSecs: number): string {
  const mins = Math.floor(totalSecs / 60);
  const secs = totalSecs % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const EndingReceipt: React.FC<EndingReceiptProps> = ({
  activeSeconds,
  reachedCount,
  totalQuestions,
  openedExhibitsCount,
  highlights,
  onClearHighlights,
  onOpenRecruiterSheet,
}) => {
  const [verdict, setVerdict] = useState<'yes' | 'no' | null>(null);
  const [questionText, setQuestionText] = useState('');
  const [includeHighlights, setIncludeHighlights] = useState(true);
  const [consentOn, setConsentOn] = useState(() => analytics.hasConsent());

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

  const chooseVerdict = (v: 'yes' | 'no') => {
    setVerdict(v);
    analytics.track('ending_response', v);
  };

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent('Question after reading Vyom, Explained.');
    const lines: string[] = [];
    if (questionText.trim()) {
      lines.push(questionText.trim());
    } else {
      lines.push('Hi Vyom — saw your anti-portfolio and wanted to ask about...');
    }
    if (includeHighlights && highlights.length > 0) {
      lines.push('');
      lines.push('Lines I highlighted while reading:');
      highlights.forEach((h) => {
        lines.push(`- "${h.text}" (${h.chapter})`);
      });
    }
    const body = encodeURIComponent(lines.join('\n'));
    return `mailto:${SITE_META.email}?subject=${subject}&body=${body}`;
  }, [questionText, includeHighlights, highlights]);

  const toggleConsent = () => {
    const next = !consentOn;
    setConsentOn(next);
    analytics.setConsent(next);
  };

  return (
    <>
      <section
        id="ending-receipt"
        className="chapter-band ending-band"
        aria-labelledby="ending-heading"
      >
        <div className="editorial-container">
          <div className="grid-12" style={{ alignItems: 'start', gap: 'clamp(28px, 4vw, 56px)' }}>
            {/* Left Column: Callback & Immediate Actions */}
            <div className="col-span-full-mobile" style={{ gridColumn: '1 / 7' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                The ending // Callback to 00
              </span>
              <h2 id="ending-heading" className="chapter-question" style={{ marginTop: '10px' }}>
                Well? Did it work?
              </h2>
              <p style={{ margin: '14px 0 22px', color: 'var(--ink-secondary)', maxWidth: '48ch' }}>
                Did I make you forget you were reading a portfolio?
              </p>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => chooseVerdict('yes')}
                  aria-pressed={verdict === 'yes'}
                  className={`btn-editorial ${verdict === 'yes' ? 'btn-editorial--primary' : ''}`}
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => chooseVerdict('no')}
                  aria-pressed={verdict === 'no'}
                  className={`btn-editorial ${verdict === 'no' ? 'btn-editorial--primary' : ''}`}
                >
                  Not really
                </button>
              </div>

              {verdict === 'yes' && (
                <p className="ending-verdict font-display">
                  Good. That was the only thing I was testing.
                </p>
              )}
              {verdict === 'no' && (
                <p className="ending-verdict font-display">
                  Fair. You still read all the way down here, which counts for something.
                </p>
              )}

              {/* Immediate Ungated Contact & Conversion Actions */}
              <div className="ending-cta-block">
                <p
                  className="font-display"
                  style={{ fontSize: 'clamp(1.5rem, 2.4vw, 2.1rem)', margin: '0 0 8px' }}
                >
                  Anyway. I’m Vyom.
                </p>
                <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)' }}>
                  Perhaps we should work together.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <a
                    href={`mailto:${SITE_META.email}`}
                    className="btn-editorial btn-editorial--primary"
                    onClick={() => analytics.track('email_click', 'ending')}
                  >
                    Email me ({SITE_META.email})
                  </a>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial"
                    onClick={() => analytics.track('linkedin_click', 'ending')}
                  >
                    Find me on LinkedIn ↗
                  </a>
                  <button
                    type="button"
                    onClick={onOpenRecruiterSheet}
                    className="btn-editorial"
                  >
                    The boring PDF
                  </button>
                </div>
              </div>

              {/* Ask Me Something + Highlighter Integration */}
              <div className="ending-ask-box">
                <label htmlFor="ask-vyom-input" className="font-mono ending-ask-label">
                  ASK ME SOMETHING (OPENS YOUR EMAIL DRAFT — NO FAKE FORM)
                </label>
                <textarea
                  id="ask-vyom-input"
                  rows={3}
                  value={questionText}
                  onChange={(e) => setQuestionText(e.target.value)}
                  placeholder="Ask about Tanish’s leads, XY Essentials, Big Four, or open roles..."
                  className="ending-textarea"
                />

                {highlights.length > 0 && (
                  <div className="ending-highlights-panel">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '8px',
                      }}
                    >
                      <label className="font-mono" style={{ fontSize: '0.74rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <input
                          type="checkbox"
                          checked={includeHighlights}
                          onChange={(e) => setIncludeHighlights(e.target.checked)}
                        />
                        Include {highlights.length} highlighted{' '}
                        {highlights.length === 1 ? 'line' : 'lines'} in email
                      </label>
                      <button
                        type="button"
                        onClick={onClearHighlights}
                        className="font-mono"
                        style={{
                          background: 'none',
                          border: 'none',
                          fontSize: '0.72rem',
                          textDecoration: 'underline',
                          cursor: 'pointer',
                          color: 'var(--ink-muted)',
                        }}
                      >
                        Clear
                      </button>
                    </div>
                    <ul className="ending-hl-list">
                      {highlights.map((h) => (
                        <li key={h.id}>
                          <span className="hl-mark">“{h.text}”</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div style={{ marginTop: '12px' }}>
                  <a
                    href={mailtoHref}
                    className="btn-editorial"
                    onClick={() => analytics.track('email_click', 'ask_me_composer')}
                  >
                    Open draft in email client →
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Locally Computed Attention Receipt */}
            <div className="col-span-full-mobile" style={{ gridColumn: '8 / 13' }}>
              <div className="receipt-shell" aria-label="Local attention receipt">
                <div className="receipt-edge receipt-edge--top" aria-hidden="true" />
                <div className="receipt-paper font-mono">
                  <div className="receipt-head">
                    <span>VYOM, EXPLAINED // DELHI</span>
                    <span>NO. 0001</span>
                  </div>

                  <div className="receipt-title">ATTENTION RECEIPT</div>

                  <div className="receipt-divider" />

                  <div className="receipt-line">
                    <span>ACTIVE READING TIME</span>
                    <strong>{formatDuration(activeSeconds)}</strong>
                  </div>
                  <div className="receipt-line">
                    <span>QUESTIONS REACHED</span>
                    <strong>
                      {reachedCount} / {totalQuestions}
                    </strong>
                  </div>
                  <div className="receipt-line">
                    <span>EXHIBITS OPENED</span>
                    <strong>{openedExhibitsCount}</strong>
                  </div>
                  <div className="receipt-line">
                    <span>HIGHLIGHTS SAVED</span>
                    <strong>{highlights.length}</strong>
                  </div>
                  <div className="receipt-line">
                    <span>VISIT DATE</span>
                    <strong>{visitDate}</strong>
                  </div>

                  <div className="receipt-divider" />

                  <p className="receipt-terms">
                    ITEMS: 8 QUESTIONS · 2 INTERRUPTIONS · 1 RED PEN AUDIT.
                    <br />
                    TERMS: NO REFUNDS, NO HARD FEELINGS.
                    <br />
                    PRIVACY: COUNTED LOCALLY IN YOUR BROWSER (PAUSES WHEN TAB IS HIDDEN) AND SENT
                    NOWHERE.
                  </p>

                  <div className="receipt-stamp-row">
                    <span className="editorial-stamp">PAID IN ATTENTION</span>
                  </div>
                </div>
                <div className="receipt-edge receipt-edge--bottom" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Honest Footer */}
      <footer className="honest-footer">
        <div className="editorial-container honest-footer-inner">
          <div>
            <strong>Vyom, Explained.</strong> · Delhi ·{' '}
            <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a> ·{' '}
            <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </div>
          <div className="honest-footer-meta font-mono">
            <span>
              Yes, I use measurement—I led GA4 and CAPI setup for VYRE, so hiding it here would be
              odd. Active time and chapter reach above stay strictly in your browser.
            </span>
            <button
              type="button"
              onClick={toggleConsent}
              className="consent-pill font-mono"
              aria-pressed={consentOn}
            >
              External analytics consent: {consentOn ? 'Granted (no server configured)' : 'Off'}
            </button>
          </div>
        </div>
      </footer>

      <style>{`
        .ending-band {
          background: var(--paper-linen);
          padding-block: clamp(68px, 10vw, 130px);
        }
        .ending-verdict {
          margin: 16px 0 0;
          font-size: 1.25rem;
          font-style: italic;
          color: var(--stamp-blue);
        }
        .ending-cta-block {
          margin-top: 38px;
          padding-top: 28px;
          border-top: 1px solid var(--ink-rule-strong);
        }
        .ending-ask-box {
          margin-top: 34px;
          background: var(--paper-cream);
          border: 1.5px solid var(--ink-primary);
          padding: 18px 20px;
        }
        .ending-ask-label {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
          margin-bottom: 8px;
        }
        .ending-textarea {
          width: 100%;
          font-family: var(--font-body);
          font-size: 1rem;
          padding: 10px 12px;
          border: 1px solid var(--ink-rule-strong);
          background: #FAF6EC;
          color: var(--ink-primary);
          resize: vertical;
        }
        .ending-highlights-panel {
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px dashed var(--ink-rule-strong);
        }
        .ending-hl-list {
          margin: 0;
          padding-left: 16px;
          display: grid;
          gap: 6px;
          font-size: 0.9rem;
        }
        .receipt-shell {
          max-width: 440px;
          margin-inline: auto;
          filter: drop-shadow(0 6px 18px rgba(28, 27, 25, 0.1));
        }
        .receipt-edge {
          height: 10px;
          background-color: transparent;
          background-size: 16px 10px;
          background-repeat: repeat-x;
        }
        .receipt-edge--top {
          background-image: linear-gradient(135deg, transparent 50%, #FCF9F0 50%),
            linear-gradient(225deg, transparent 50%, #FCF9F0 50%);
          background-position: top left;
        }
        .receipt-edge--bottom {
          background-image: linear-gradient(45deg, transparent 50%, #FCF9F0 50%),
            linear-gradient(315deg, transparent 50%, #FCF9F0 50%);
          background-position: bottom left;
        }
        .receipt-paper {
          background: #FCF9F0;
          border-left: 1px solid rgba(28, 27, 25, 0.14);
          border-right: 1px solid rgba(28, 27, 25, 0.14);
          padding: 24px 26px;
          font-size: 0.78rem;
          color: var(--ink-primary);
        }
        .receipt-head {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--ink-muted);
          margin-bottom: 12px;
        }
        .receipt-title {
          font-size: 1.05rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-align: center;
          margin-bottom: 12px;
        }
        .receipt-divider {
          border-top: 1px dashed var(--ink-rule-strong);
          margin-block: 14px;
        }
        .receipt-line {
          display: flex;
          justify-content: space-between;
          padding-block: 5px;
        }
        .receipt-terms {
          margin: 0;
          font-size: 0.7rem;
          line-height: 1.55;
          color: var(--ink-muted);
        }
        .receipt-stamp-row {
          margin-top: 18px;
          text-align: center;
        }
        .honest-footer {
          background: var(--paper-cream);
          border-top: 1px solid var(--ink-rule);
          padding-block: 28px 80px;
          font-size: 0.92rem;
        }
        .honest-footer-inner {
          display: grid;
          gap: 12px;
        }
        .honest-footer-meta {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          font-size: 0.74rem;
          color: var(--ink-muted);
        }
        .consent-pill {
          appearance: none;
          background: var(--paper-linen);
          border: 1px solid var(--ink-rule-strong);
          padding: 5px 10px;
          font-size: 0.7rem;
          cursor: pointer;
          color: var(--ink-primary);
        }
      `}</style>
    </>
  );
};
