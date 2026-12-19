import React, { useState } from 'react';
import { ScepticMargin } from '../components/ScepticMargin';

interface Chapter6Props {
  onInteract: (id: string) => void;
}

export const Chapter6Archive: React.FC<Chapter6Props> = ({ onInteract }) => {
  const [openDrawers, setOpenDrawers] = useState<Record<string, boolean>>({});

  const toggleDrawer = (id: string) => {
    setOpenDrawers((prev) => ({ ...prev, [id]: !prev[id] }));
    onInteract(`ch6_drawer_${id}`);
  };

  return (
    <section
      id="chapter-6"
      className="chapter-band"
      aria-labelledby="ch6-heading"
    >
      <div className="editorial-container">
        <div className="grid-12" style={{ marginBottom: '40px', alignItems: 'end' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 8' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                06 // Archive drawers
              </span>
              <span className="eyebrow">Asked by: the sceptic</span>
            </div>
            <h2 id="ch6-heading" className="chapter-question">
              What is the work nobody sees?
            </h2>
            <p style={{ margin: '18px 0 0', maxWidth: '58ch', color: 'var(--ink-secondary)' }}>
              Most of marketing is not photogenic. It is tracking wired properly beneath a store, a
              strategy document written before any ad goes live, and research done before sending a
              single cold message. Open a drawer.
            </p>
          </div>

          <figure
            className="artefact-frame col-span-full-mobile"
            style={{ gridColumn: '8 / 13', transform: 'rotate(1deg)', margin: 0 }}
          >
            <div className="artefact-tape" aria-hidden="true" />
            <img
              src="/assets/zensick-cafe.jpg"
              alt="Laptop on a cafe table displaying ZENSICK website headline We Don't Guess. We Predict."
              loading="lazy"
              width={1024}
              height={578}
              style={{ maxHeight: '250px', objectFit: 'cover' }}
            />
            <figcaption className="artefact-caption">
              Field note — Working session outside college, refining positioning and client packs.
            </figcaption>
          </figure>
        </div>

        {/* Four Distinct Drawers (not uniform cards) */}
        <div className="ch6-drawers">
          {/* DRAWER 1: VYRE (Infrastructure Schematic) */}
          <article className="ch6-drawer">
            <div className="ch6-drawer-bar">
              <div className="ch6-drawer-meta">
                <span className="font-mono ch6-code">DRAWER 01 // D2C FASHION</span>
                <h3 className="font-display ch6-name">VYRE</h3>
                <p className="ch6-summary">
                  Led the Shopify storefront build and oversaw the measurement infrastructure beneath
                  it: GA4, Meta Pixel, Conversion API and performance dashboards. Nobody admires
                  tracking until it breaks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleDrawer('vyre')}
                aria-expanded={!!openDrawers.vyre}
                className="btn-editorial ch6-btn"
              >
                {openDrawers.vyre ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>

            {openDrawers.vyre && (
              <div className="ch6-inside ch6-inside--schematic font-mono">
                <div className="ch6-schematic-label">MEASUREMENT WIRING DIAGRAM (FOUNDATION)</div>
                <div className="ch6-nodes">
                  <div className="ch6-node">
                    <strong>Shopify Storefront</strong>
                    <span>Product &amp; checkout architecture</span>
                  </div>
                  <span className="ch6-arrow" aria-hidden="true">→</span>
                  <div className="ch6-node">
                    <strong>GA4 + Meta Pixel</strong>
                    <span>Browser-side event capture</span>
                  </div>
                  <span className="ch6-arrow" aria-hidden="true">→</span>
                  <div className="ch6-node">
                    <strong>Conversion API (CAPI)</strong>
                    <span>Server-side event deduplication</span>
                  </div>
                  <span className="ch6-arrow" aria-hidden="true">→</span>
                  <div className="ch6-node">
                    <strong>Performance Dashboards</strong>
                    <span>Decision-ready attribution view</span>
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* DRAWER 2: STARRVAULT (SaaS Customer Journey) */}
          <article className="ch6-drawer">
            <div className="ch6-drawer-bar">
              <div className="ch6-drawer-meta">
                <span className="font-mono ch6-code">DRAWER 02 // SAAS PRODUCTIVITY</span>
                <h3 className="font-display ch6-name">StarrVault</h3>
                <p className="ch6-summary">
                  Built a SaaS growth strategy covering market positioning, end-to-end customer
                  journeys, acquisition funnels and retention systems.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleDrawer('starrvault')}
                aria-expanded={!!openDrawers.starrvault}
                className="btn-editorial ch6-btn"
              >
                {openDrawers.starrvault ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>

            {openDrawers.starrvault && (
              <div className="ch6-inside ch6-inside--loop">
                <div className="ch6-loop-grid">
                  <div>
                    <span className="font-mono ch6-mini-tag">01. POSITIONING</span>
                    <p>Defining who the product is built for before paying for clicks.</p>
                  </div>
                  <div>
                    <span className="font-mono ch6-mini-tag">02. CUSTOMER JOURNEY</span>
                    <p>Mapping first touch → onboarding friction → activation milestone.</p>
                  </div>
                  <div>
                    <span className="font-mono ch6-mini-tag">03. ACQUISITION FUNNEL</span>
                    <p>Matching channel intent to landing clarity and trial entry points.</p>
                  </div>
                  <div>
                    <span className="font-mono ch6-mini-tag">04. RETENTION SYSTEMS</span>
                    <p>Preventing silent churn after initial sign-up curiosity wears off.</p>
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* DRAWER 3: QOTN (90-Day Planning Sheet) */}
          <article className="ch6-drawer">
            <div className="ch6-drawer-bar">
              <div className="ch6-drawer-meta">
                <span className="font-mono ch6-code">DRAWER 03 // D2C APPAREL</span>
                <h3 className="font-display ch6-name">QOTN</h3>
                <p className="ch6-summary">
                  Developed a 90-day content and brand growth strategy designed to move an apparel
                  label from scattered posting to structured brand positioning.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleDrawer('qotn')}
                aria-expanded={!!openDrawers.qotn}
                className="btn-editorial ch6-btn"
              >
                {openDrawers.qotn ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>

            {openDrawers.qotn && (
              <div className="ch6-inside ch6-inside--calendar">
                <div className="ch6-cal-cols font-mono">
                  <div className="ch6-cal-col">
                    <strong>DAYS 01–30 // FOUNDATION</strong>
                    <p>Positioning language, visual typography discipline, content pillar setup.</p>
                  </div>
                  <div className="ch6-cal-col">
                    <strong>DAYS 31–60 // CADENCE</strong>
                    <p>Structured short-form series, creator proof integration, brand story.</p>
                  </div>
                  <div className="ch6-cal-col">
                    <strong>DAYS 61–90 // COMPOUNDING</strong>
                    <p>Audit top-retaining formats, prune weak hooks, align organic with site.</p>
                  </div>
                </div>
              </div>
            )}
          </article>

          {/* DRAWER 4: ZENSICK OUTBOUND (Redacted 37-Brand Research Opener) */}
          <article className="ch6-drawer">
            <div className="ch6-drawer-bar">
              <div className="ch6-drawer-meta">
                <span className="font-mono ch6-code">DRAWER 04 // BUSINESS DEVELOPMENT</span>
                <h3 className="font-display ch6-name">ZENSICK outbound · 37 D2C brands</h3>
                <p className="ch6-summary">
                  Ran a research-led outbound campaign to 37 D2C brands. Every brand was audited
                  before a word was written—including what it was already running in paid ads—and
                  each opener was personalised around those findings.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleDrawer('outbound')}
                aria-expanded={!!openDrawers.outbound}
                className="btn-editorial ch6-btn"
              >
                {openDrawers.outbound ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>

            {openDrawers.outbound && (
              <div className="ch6-inside ch6-inside--letter">
                <div className="font-mono ch6-letter-meta">
                  <span>SPECIMEN OPENER STRUCTURE (BRAND DETAILS REDACTED)</span>
                  <span>NO REPLY/DEAL METRICS CLAIMED HERE</span>
                </div>
                <div className="ch6-redacted-letter">
                  <p>
                    “Hi <span className="ch6-redact">[Founder Name]</span> — I went through{' '}
                    <span className="ch6-redact">[Brand Name]</span>’s active Meta ad library and
                    your <span className="ch6-redact">[Product Category]</span> landing flow this
                    morning.”
                  </p>
                  <p>
                    “Your current creatives lean heavily on{' '}
                    <span className="ch6-redact">[Specific Creative Angle]</span>, but once a mobile
                    visitor clicks through to <span className="ch6-redact">[Specific Page]</span>,
                    the first screen doesn’t answer the objection your ad just raised.”
                  </p>
                  <p style={{ marginBottom: 0 }}>
                    “Put together a short three-point note on what I’d test first—happy to send it
                    over if useful.”
                  </p>
                </div>
              </div>
            )}
          </article>
        </div>

        <ScepticMargin
          variant="banner"
          question="Fine. What do you do when nobody gives you a brief?"
          nextChapterId="chapter-7"
        />
      </div>

      <style>{`
        .ch6-drawers {
          display: grid;
          gap: 18px;
        }
        .ch6-drawer {
          border: 1.5px solid var(--ink-primary);
          background: #FAF5E8;
        }
        .ch6-drawer-bar {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 20px;
          padding: clamp(20px, 2.6vw, 28px);
        }
        .ch6-drawer-meta {
          max-width: 72ch;
        }
        .ch6-code {
          display: block;
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--notebook-orange-ink);
          margin-bottom: 6px;
        }
        .ch6-name {
          margin: 0 0 8px;
          font-size: clamp(1.45rem, 2.3vw, 2rem);
          font-weight: 500;
        }
        .ch6-summary {
          margin: 0;
          color: var(--ink-secondary);
        }
        .ch6-btn {
          flex-shrink: 0;
          font-size: 0.76rem;
          padding: 9px 15px;
        }
        .ch6-inside {
          border-top: 1px dashed var(--ink-rule-strong);
          background: var(--paper-linen);
          padding: 22px clamp(20px, 2.6vw, 28px);
        }
        .ch6-schematic-label {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          color: var(--stamp-blue);
          margin-bottom: 14px;
        }
        .ch6-nodes {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
        }
        .ch6-node {
          background: var(--paper-cream);
          border: 1px solid var(--ink-primary);
          padding: 10px 14px;
          display: grid;
          gap: 3px;
          font-size: 0.78rem;
          min-width: 170px;
          flex: 1;
        }
        .ch6-node span {
          font-size: 0.7rem;
          color: var(--ink-muted);
        }
        .ch6-arrow {
          font-size: 1rem;
          color: var(--notebook-orange-ink);
        }
        .ch6-loop-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }
        .ch6-loop-grid p {
          margin: 6px 0 0;
          font-size: 0.94rem;
        }
        .ch6-mini-tag {
          font-size: 0.68rem;
          color: var(--notebook-orange-ink);
          letter-spacing: 0.06em;
        }
        .ch6-cal-cols {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 16px;
          font-size: 0.78rem;
        }
        .ch6-cal-col {
          background: var(--paper-cream);
          border-left: 3px solid var(--notebook-orange);
          padding: 12px 14px;
        }
        .ch6-cal-col p {
          margin: 6px 0 0;
          font-family: var(--font-body);
          font-size: 0.94rem;
        }
        .ch6-letter-meta {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          font-size: 0.7rem;
          color: var(--ink-muted);
          margin-bottom: 12px;
        }
        .ch6-redacted-letter {
          background: var(--paper-cream);
          border: 1px solid var(--ink-rule-strong);
          padding: 18px 20px;
          max-width: 66ch;
          font-size: 1rem;
        }
        .ch6-redact {
          background: var(--ink-primary);
          color: var(--paper-cream);
          padding: 1px 6px;
          font-family: var(--font-mono);
          font-size: 0.78rem;
        }
        @media (max-width: 860px) {
          .ch6-loop-grid,
          .ch6-cal-cols {
            grid-template-columns: 1fr;
          }
          .ch6-arrow {
            display: none;
          }
        }
      `}</style>
    </section>
  );
};
