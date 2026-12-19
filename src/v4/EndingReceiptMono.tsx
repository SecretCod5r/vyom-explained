import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HighlightItem } from '../hooks/useHighlightCollector';
import { SITE_META } from '../data/siteConfig';
import { analytics } from '../utils/analytics';

gsap.registerPlugin(ScrollTrigger);

interface EndingReceiptMonoProps {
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

export const EndingReceiptMono: React.FC<EndingReceiptMonoProps> = ({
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
  const [visitorEmail, setVisitorEmail] = useState('');
  const [question, setQuestion] = useState('');
  const [includeHL, setIncludeHL] = useState(true);
  const [sendState, setSendState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [sendError, setSendError] = useState('');
  const [copied, setCopied] = useState(false);
  const [consent, setConsent] = useState(() => analytics.hasConsent());
  const [footerEgg, setFooterEgg] = useState(false);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.m9-receipt-paper',
        { yPercent: -50 },
        {
          yPercent: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.m9-printer',
            start: 'top 85%',
            end: 'top 35%',
            scrub: 0.55,
            refreshPriority: 1,
          },
        }
      );
    });

    return () => mm.revert();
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
    const subject = encodeURIComponent('Hi Vyom (after reading Vyom, Explained.)');
    const lines = [
      question.trim() || 'Hi Vyom, just went through your anti-portfolio and wanted to talk about...',
    ];
    if (includeHL && highlights.length > 0) {
      lines.push('', 'Lines I highlighted while scrolling:');
      highlights.forEach((h) => lines.push(`- "${h.text}" (${h.chapter})`));
    }
    return `mailto:${SITE_META.email}?subject=${subject}&body=${encodeURIComponent(lines.join('\n'))}`;
  }, [question, includeHL, highlights]);

  // Direct Mail Form Delivery via FormSubmit AJAX endpoint -> vyomyadav84@gmail.com
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) {
      setSendState('error');
      setSendError('Write a quick note or question first before sending.');
      return;
    }

    setSendState('sending');
    setSendError('');
    const metaEnv = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    const endpoint =
      metaEnv?.VITE_CONTACT_ENDPOINT ||
      `https://formsubmit.co/ajax/${SITE_META.email}`;

    const payload: Record<string, string> = {
      _subject: 'New note from Vyom, Explained.',
      _captcha: 'false',
      message: question.trim(),
      reply_to: visitorEmail.trim() || 'not provided',
      verdict: verdict ? (verdict === 'yes' ? 'Yes, worked' : 'Not really') : 'unanswered',
    };
    if (includeHL && highlights.length > 0) {
      payload.highlighted_passages = highlights.map((h) => `${h.chapter}: "${h.text}"`).join(' | ');
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      analytics.track('email_click', 'direct_form_submit');
      setSendState('sent');
      setQuestion('');
    } catch {
      setSendState('error');
      setSendError(
        'Direct delivery hit a network block or ad blocker. Use "Open in email app" below as an instant fallback.'
      );
    }
  };

  const copySummary = async () => {
    const summary = [
      `VYOM, EXPLAINED. (${visitDate})`,
      `Active attention: ${fmt(activeSeconds)}`,
      `Questions reached: ${reachedCount} of ${totalQuestions}`,
      `Exhibits clicked: ${openedExhibitsCount}`,
      verdict ? `Verdict: ${verdict === 'yes' ? 'Forgot it was a portfolio' : 'Not really'}` : '',
      highlights.length > 0
        ? `Highlighted notes:\n${highlights.map((h) => `- ${h.text}`).join('\n')}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="ending-receipt" ref={rootRef} className="m9-root" aria-labelledby="m9-heading">
        <div className="m9-wrap">
          <div className="m9-grid">
            {/* Left: Callback to Opening Hook + Live Email Form */}
            <div className="m9-left">
              <span className="v4-micro m9-idx">09. CALLBACK TO OPENING</span>
              <h2 id="m9-heading" className="m9-headline">
                Well
                <a
                  href="#cold-open"
                  className="m9-return-q"
                  title="Return to opening question"
                  aria-label="Wandering question mark — jump to opening question"
                >
                  ?
                </a>{' '}
                Did it work?
              </h2>
              <p className="m9-sub">Did I make you forget you were reading a portfolio?</p>

              <div className="m9-verdict-row">
                <button
                  type="button"
                  onClick={() => {
                    setVerdict('yes');
                    analytics.track('ending_response', 'yes');
                  }}
                  aria-pressed={verdict === 'yes'}
                  className={`v4-btn ${verdict === 'yes' ? 'v4-btn--solid' : ''}`}
                >
                  Yes, actually
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVerdict('no');
                    analytics.track('ending_response', 'no');
                  }}
                  aria-pressed={verdict === 'no'}
                  className={`v4-btn ${verdict === 'no' ? 'v4-btn--solid' : ''}`}
                >
                  Not really
                </button>
              </div>

              {verdict === 'yes' && (
                <p className="m9-verdict-msg">
                  You actually made it all the way down here. Either the storytelling worked or you
                  are wonderfully stubborn. Both are good signs.
                </p>
              )}
              {verdict === 'no' && (
                <p className="m9-verdict-msg">
                  Fair enough. At least you skipped a wall of skill bars and saved twenty minutes.
                </p>
              )}

              {/* Direct Form -> vyomyadav84@gmail.com */}
              <form className="m9-contact-box" onSubmit={handleFormSubmit} noValidate>
                <span className="v4-micro m9-box-k">
                  SEND A NOTE STRAIGHT TO {SITE_META.email.toUpperCase()}
                </span>

                <label htmlFor="m9-email-input" className="sr-only">
                  Your email (optional, for reply)
                </label>
                <input
                  id="m9-email-input"
                  type="email"
                  value={visitorEmail}
                  onChange={(e) => setVisitorEmail(e.target.value)}
                  placeholder="Your email (optional, if you want a reply)"
                  className="m9-input"
                />

                <label htmlFor="m9-q-input" className="sr-only">
                  Ask Vyom a question or send a note
                </label>
                <textarea
                  id="m9-q-input"
                  rows={3}
                  value={question}
                  onChange={(e) => {
                    setQuestion(e.target.value);
                    if (sendState !== 'idle') setSendState('idle');
                  }}
                  placeholder="Ask me a question, drop a role, or roast a marketing take..."
                  className="m9-textarea"
                  required
                />

                {highlights.length > 0 && (
                  <div className="m9-hl-bar v4-micro">
                    <label>
                      <input
                        type="checkbox"
                        checked={includeHL}
                        onChange={(e) => setIncludeHL(e.target.checked)}
                      />{' '}
                      Include {highlights.length} highlighted passage
                      {highlights.length > 1 ? 's' : ''}
                    </label>
                    <button type="button" onClick={onClearHighlights} className="m9-clear-btn">
                      Clear
                    </button>
                  </div>
                )}

                {sendState === 'sent' && (
                  <p className="m9-send-ok v4-micro">
                    Sent directly to {SITE_META.email}. First-time FormSubmit setup sends a
                    one-click activation check to Vyom’s inbox if not activated yet.
                  </p>
                )}
                {sendState === 'error' && (
                  <p className="m9-send-err v4-micro">{sendError}</p>
                )}

                <div className="m9-cta-row">
                  <button
                    type="submit"
                    disabled={sendState === 'sending'}
                    className="v4-btn v4-btn--solid"
                  >
                    {sendState === 'sending' ? 'Sending...' : 'Send directly to Vyom'}
                  </button>
                  <a
                    href={mailtoHref}
                    onClick={() => analytics.track('email_click', 'ending_mailto')}
                    className="v4-btn"
                  >
                    Open in email app
                  </a>
                  <a
                    href={SITE_META.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => analytics.track('linkedin_click', 'ending')}
                    className="v4-btn"
                  >
                    LinkedIn
                  </a>
                  <button type="button" onClick={onOpenRecruiterSheet} className="v4-btn">
                    The boring PDF
                  </button>
                  <button type="button" onClick={copySummary} className="v4-btn">
                    {copied ? 'Copied receipt' : 'Copy receipt'}
                  </button>
                </div>

                <label className="m9-consent v4-micro">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setConsent(next);
                      analytics.setConsent(next);
                    }}
                  />
                  <span>
                    Optional local analytics toggle (this attention receipt stays strictly inside
                    your browser).
                  </span>
                </label>
              </form>
            </div>

            {/* Right: Scroll-Printed Receipt */}
            <div className="m9-printer" aria-label="Your locally calculated attention receipt">
              <div className="m9-slot v4-micro">
                <span>LOCAL BROWSER TELEMETRY</span>
                <span>NEVER SENT TO A SERVER</span>
              </div>

              <div className="m9-paper-mask">
                <div className="m9-receipt-paper">
                  <div className="m9-r-head">
                    <strong>VYOM, EXPLAINED.</strong>
                    <span>THE ANTI-PORTFOLIO · RECEIPT</span>
                  </div>

                  {verdict && (
                    <div className="m9-verdict-stamp v4-micro">
                      {verdict === 'yes' ? 'STAMPED: IT WORKED' : 'STAMPED: FAIR ENOUGH'}
                    </div>
                  )}

                  <div className="m9-r-rows v4-micro">
                    <div>
                      <span>DATE</span>
                      <span>{visitDate}</span>
                    </div>
                    <div>
                      <span>ACTIVE TIME READING</span>
                      <span>{fmt(activeSeconds)}</span>
                    </div>
                    <div>
                      <span>QUESTIONS REACHED</span>
                      <span>
                        {reachedCount} OF {totalQuestions}
                      </span>
                    </div>
                    <div>
                      <span>EXHIBITS CLICKED</span>
                      <span>{openedExhibitsCount}</span>
                    </div>
                    <div>
                      <span>HIGHLIGHTS SAVED</span>
                      <span>{highlights.length}</span>
                    </div>
                  </div>

                  <div className="m9-r-signoff">
                    <strong>Anyway. I’m Vyom.</strong>
                    <span>Perhaps we should work together.</span>
                    <small className="v4-micro">
                      Timer pauses automatically when tab is hidden or unfocused.
                    </small>
                  </div>

                  <svg
                    className="m9-teeth"
                    viewBox="0 0 360 14"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <polygon
                      fill="var(--m-light)"
                      points="0,14 10,0 20,14 30,0 40,14 50,0 60,14 70,0 80,14 90,0 100,14 110,0 120,14 130,0 140,14 150,0 160,14 170,0 180,14 190,0 200,14 210,0 220,14 230,0 240,14 250,0 260,14 270,0 280,14 290,0 300,14 310,0 320,14 330,0 340,14 350,0 360,14"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="m9-footer v4-micro">
        <div className="m9-foot-left">
          <button
            type="button"
            className="m9-egg-dot"
            onClick={() => setFooterEgg((e) => !e)}
            title="Secret badge"
            aria-label="Toggle footer easter egg"
          />
          <span>
            {footerEgg
              ? 'Achievement unlocked: you scrolled all the way down a stranger’s website. Go drink water.'
              : 'Vyom, Explained · Built by Vyom · Every number kept honest.'}
          </span>
        </div>
        <div className="m9-footer-links">
          <a href={`mailto:${SITE_META.email}`}>{SITE_META.email}</a>
          <a href={SITE_META.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
      </footer>

      <style>{`
        .m9-root { background: var(--m-light); color: var(--m-ink); border-top: 1px solid var(--m-line-light); }
        .m9-wrap { padding: clamp(68px, 9vw, 128px) clamp(20px, 3vw, 44px) 64px; }
        .m9-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: clamp(32px, 5vw, 72px); align-items: start; }
        .m9-idx { display: block; color: var(--m-muted); margin-bottom: 10px; }
        .m9-headline { margin: 0; font-size: clamp(2.4rem, 4.8vw, 4.6rem); font-weight: 700; line-height: 0.94; letter-spacing: -0.05em; }
        .m9-return-q { color: var(--m-accent); text-decoration: none; display: inline-block; transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1); }
        .m9-return-q:hover { transform: rotate(16deg) scale(1.08); }
        .m9-sub { margin: 12px 0 22px; color: var(--m-muted); font-size: 1.02rem; }
        .m9-verdict-row { display: flex; gap: 10px; flex-wrap: wrap; }
        .m9-verdict-msg { margin: 16px 0 0; color: var(--m-accent); font-weight: 500; max-width: 52ch; }

        .m9-contact-box { margin-top: 32px; padding-top: 24px; border-top: 1px solid var(--m-line-light); display: grid; gap: 12px; max-width: 600px; }
        .m9-box-k { color: var(--m-muted); font-size: 10.5px; }
        .m9-input,
        .m9-textarea {
          width: 100%;
          padding: 11px 14px;
          background: var(--m-surface);
          color: var(--m-ink);
          border: 1px solid var(--m-line-light);
          font-family: inherit;
          font-size: 0.94rem;
        }
        .m9-textarea { resize: vertical; }
        .m9-input:focus,
        .m9-textarea:focus { outline: none; border-color: var(--m-accent); }
        .m9-hl-bar { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
        .m9-clear-btn { appearance: none; background: none; border: none; color: var(--m-accent); cursor: pointer; font: inherit; text-decoration: underline; }
        .m9-send-ok { margin: 0; color: var(--m-ink); border-left: 3px solid var(--m-ink); padding-left: 10px; font-size: 11px; }
        .m9-send-err { margin: 0; color: var(--m-accent); border-left: 3px solid var(--m-accent); padding-left: 10px; font-size: 11px; }
        .m9-cta-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .m9-consent { display: flex; gap: 8px; align-items: flex-start; color: var(--m-muted); font-size: 10.5px; cursor: pointer; }

        .m9-printer { display: grid; justify-items: center; }
        .m9-slot {
          width: 100%;
          max-width: 390px;
          background: var(--m-ink);
          color: var(--m-surface);
          padding: 10px 16px;
          display: flex;
          justify-content: space-between;
          font-size: 9.5px;
          border-bottom: 2px solid var(--m-accent);
          z-index: 3;
        }
        .m9-paper-mask { width: 100%; max-width: 372px; overflow: hidden; }
        .m9-receipt-paper {
          background-color: var(--m-surface);
          background-image:
            radial-gradient(circle, var(--m-light) 3px, transparent 3.5px),
            radial-gradient(circle, var(--m-light) 3px, transparent 3.5px);
          background-size: 16px 18px;
          background-position: 0 0, 100% 0;
          background-repeat: repeat-y;
          color: var(--m-ink);
          border-left: 1px solid var(--m-line-light);
          border-right: 1px solid var(--m-line-light);
          padding: 24px 28px 26px;
          position: relative;
        }
        .m9-r-head { display: grid; gap: 2px; text-align: center; padding-bottom: 14px; border-bottom: 1px dashed var(--m-line-light); }
        .m9-r-head strong { font-size: 1.05rem; letter-spacing: -0.02em; }
        .m9-r-head span { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--m-muted); }

        .m9-verdict-stamp {
          margin: 12px auto 0;
          width: fit-content;
          border: 1.5px solid var(--m-accent);
          color: var(--m-accent);
          padding: 3px 10px;
          font-size: 10px;
          font-weight: 600;
          transform: rotate(-2deg);
          animation: stampSlam 260ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes stampSlam {
          from { transform: scale(1.7) rotate(-8deg); opacity: 0; }
          to { transform: scale(1) rotate(-2deg); opacity: 1; }
        }

        .m9-r-rows { padding-block: 16px; border-bottom: 1px dashed var(--m-line-light); display: grid; gap: 10px; font-size: 11px; }
        .m9-r-rows > div { display: flex; justify-content: space-between; gap: 8px; }
        .m9-r-rows span:first-child { color: var(--m-muted); }
        .m9-r-rows span:last-child { font-weight: 600; font-variant-numeric: tabular-nums; }
        .m9-r-signoff { padding-top: 16px; display: grid; gap: 4px; text-align: center; }
        .m9-r-signoff span { font-size: 0.9rem; color: var(--m-muted); }
        .m9-r-signoff small { margin-top: 8px; color: var(--m-muted); font-size: 9.5px; }
        .m9-teeth { position: absolute; left: 0; bottom: 0; width: 100%; height: 12px; display: block; }

        .m9-footer {
          border-top: 1px solid var(--m-line-light);
          padding: 22px clamp(190px, 16vw, 220px) 28px clamp(160px, 13vw, 190px);
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 14px;
          color: var(--m-muted);
          font-size: 11px;
        }
        .m9-foot-left { display: inline-flex; align-items: center; gap: 8px; }
        .m9-egg-dot {
          width: 7px;
          height: 7px;
          background: var(--m-accent);
          border: none;
          padding: 0;
          cursor: pointer;
          flex-shrink: 0;
        }
        .m9-footer-links { display: flex; gap: 18px; }
        .m9-footer a { color: var(--m-ink); text-decoration: underline; text-underline-offset: 4px; }

        @media (prefers-reduced-motion: reduce) {
          .m9-receipt-paper { transform: none !important; }
          .m9-verdict-stamp { animation: none; }
        }
        @media (max-width: 960px) {
          .m9-grid { grid-template-columns: 1fr; }
          .m9-footer { padding: 20px 20px 76px; }
        }
      `}</style>
    </>
  );
};
