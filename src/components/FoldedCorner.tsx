import React, { useEffect } from 'react';
import { RESUME_DATA } from '../data/resumeData';
import { SITE_META } from '../data/siteConfig';
import { analytics } from '../utils/analytics';

interface FoldedCornerProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}

export const FoldedCorner: React.FC<FoldedCornerProps> = ({ isOpen, onOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleOpen = () => {
    analytics.track('folded_corner_open');
    onOpen();
  };

  return (
    <>
      {/* Desktop Folded Corner */}
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        aria-controls="recruiter-sheet"
        className="folded-corner-btn no-print"
        title="Open concise resume and contact details"
      >
        <span className="folded-corner-ear" aria-hidden="true" />
        <span className="folded-corner-label">
          Short on time? <strong>Here’s the boring PDF.</strong>
        </span>
      </button>

      {/* Mobile Fixed Pill */}
      <button
        type="button"
        onClick={handleOpen}
        aria-expanded={isOpen}
        aria-controls="recruiter-sheet"
        className="mobile-pdf-pill no-print"
      >
        The boring PDF
      </button>

      {/* Unfolded Recruiter Express Sheet */}
      {isOpen && (
        <div
          id="recruiter-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Concise resume and recruiter shortcut"
          className="recruiter-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <div className="recruiter-sheet">
            <div className="recruiter-sheet-header">
              <div>
                <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                  Short route · plain version
                </span>
                <h2
                  className="font-display"
                  style={{ margin: '4px 0 2px', fontSize: '2rem', lineHeight: 1.1 }}
                >
                  {RESUME_DATA.name}
                </h2>
                <p
                  className="font-mono"
                  style={{ margin: 0, fontSize: '0.8rem', color: 'var(--ink-muted)' }}
                >
                  {RESUME_DATA.headline}
                </p>
              </div>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
                <a
                  href={SITE_META.resumePdfPath}
                  download="Vyom-Resume.pdf"
                  className="btn-editorial btn-editorial--primary"
                  onClick={() => analytics.track('resume_download', 'folded_corner')}
                >
                  Download PDF ↓
                </a>
                <button type="button" onClick={onClose} className="btn-editorial">
                  Close ×
                </button>
              </div>
            </div>

            {/* Direct Contact Strip */}
            <div className="recruiter-contact-strip">
              <a
                href={`mailto:${RESUME_DATA.contact.email}`}
                onClick={() => analytics.track('email_click', 'recruiter_sheet')}
              >
                {RESUME_DATA.contact.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={`mailto:${RESUME_DATA.contact.workEmail}`}
                onClick={() => analytics.track('email_click', 'recruiter_sheet_work')}
              >
                {RESUME_DATA.contact.workEmail}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={RESUME_DATA.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => analytics.track('linkedin_click', 'recruiter_sheet')}
              >
                {RESUME_DATA.contact.linkedin} ↗
              </a>
            </div>

            <div className="recruiter-body">
              <section style={{ marginBottom: '26px' }}>
                <h3 className="recruiter-h3">Summary</h3>
                <p style={{ margin: 0 }}>{RESUME_DATA.summary}</p>
              </section>

              <section style={{ marginBottom: '26px' }}>
                <h3 className="recruiter-h3">Experience</h3>
                {RESUME_DATA.experience.map((job) => (
                  <div key={job.organisation} style={{ marginBottom: '20px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '8px',
                        alignItems: 'baseline',
                      }}
                    >
                      <strong style={{ fontSize: '1.1rem' }}>
                        {job.role} · {job.organisation}
                      </strong>
                      <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {job.period}
                      </span>
                    </div>
                    {job.context && (
                      <div
                        className="font-mono"
                        style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginBottom: '8px' }}
                      >
                        {job.context}
                      </div>
                    )}
                    <ul style={{ margin: '8px 0 0', paddingLeft: '18px' }}>
                      {job.bullets.map((b, i) => (
                        <li key={i} style={{ marginBottom: '6px', fontSize: '0.98rem' }}>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </section>

              <section style={{ marginBottom: '26px' }}>
                <h3 className="recruiter-h3">Education</h3>
                {RESUME_DATA.education.map((ed) => (
                  <div key={ed.degree} style={{ marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                      <strong>
                        {ed.degree} — {ed.institution}
                      </strong>
                      <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                        {ed.period}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>{ed.detail}</div>
                  </div>
                ))}
              </section>

              <section style={{ marginBottom: '26px' }}>
                <h3 className="recruiter-h3">Core competencies &amp; tools</h3>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {RESUME_DATA.competencies.map((c) => (
                    <div key={c.group} style={{ fontSize: '0.96rem' }}>
                      <strong className="font-mono" style={{ fontSize: '0.8rem' }}>
                        {c.group}:{' '}
                      </strong>
                      <span>{c.items}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="recruiter-h3">Leadership &amp; additional</h3>
                <ul style={{ margin: '0 0 10px', paddingLeft: '18px', fontSize: '0.96rem' }}>
                  {RESUME_DATA.leadership.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
                <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--ink-secondary)' }}>
                  {RESUME_DATA.development}
                </p>
              </section>

              <p
                className="font-mono"
                style={{
                  marginTop: '24px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--ink-rule)',
                  fontSize: '0.74rem',
                  color: 'var(--ink-muted)',
                }}
              >
                {RESUME_DATA.contact.note}
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .folded-corner-btn {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 80;
          background: var(--paper-linen);
          border: none;
          border-left: 1px solid var(--ink-rule-strong);
          border-bottom: 1px solid var(--ink-rule-strong);
          padding: 12px 18px 12px 28px;
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          color: var(--ink-primary);
          display: flex;
          align-items: center;
          gap: 10px;
          transition: background-color 180ms ease, padding 180ms ease;
        }
        .folded-corner-btn:hover {
          background: var(--highlighter-yellow);
          padding-right: 22px;
        }
        .folded-corner-ear {
          position: absolute;
          top: 0;
          left: 0;
          width: 0;
          height: 0;
          border-style: solid;
          border-width: 18px 18px 0 0;
          border-color: var(--notebook-orange) transparent transparent transparent;
        }
        .folded-corner-label strong {
          color: var(--stamp-blue);
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .mobile-pdf-pill {
          display: none;
        }
        @media (max-width: 720px) {
          .folded-corner-btn {
            display: none;
          }
          .mobile-pdf-pill {
            display: inline-flex;
            position: fixed;
            bottom: 12px;
            right: 12px;
            z-index: 85;
            background: var(--ink-primary);
            color: var(--paper-cream);
            border: 1.5px solid var(--notebook-orange);
            font-family: var(--font-mono);
            font-size: 0.72rem;
            padding: 9px 12px;
            cursor: pointer;
            box-shadow: 0 4px 16px rgba(28, 27, 25, 0.22);
          }
        }
        .recruiter-backdrop {
          position: fixed;
          inset: 0;
          z-index: 150;
          background: rgba(28, 27, 25, 0.62);
          display: flex;
          justify-content: flex-end;
        }
        .recruiter-sheet {
          width: min(760px, 100vw);
          height: 100%;
          overflow-y: auto;
          background: var(--paper-cream);
          color: var(--ink-primary);
          border-left: 4px solid var(--notebook-orange);
          padding: clamp(24px, 4vw, 44px);
        }
        .recruiter-sheet-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1.5px solid var(--ink-primary);
        }
        .recruiter-contact-strip {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          padding: 12px 0 22px;
          font-family: var(--font-mono);
          font-size: 0.8rem;
          border-bottom: 1px solid var(--ink-rule);
          margin-bottom: 24px;
        }
        .recruiter-h3 {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          color: var(--notebook-orange-ink);
          margin: 0 0 10px;
        }
      `}</style>
    </>
  );
};
