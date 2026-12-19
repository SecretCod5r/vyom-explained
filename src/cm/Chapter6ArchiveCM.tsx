import React, { useState } from 'react';

interface Chapter6CMProps {
  onInteract: (id: string) => void;
}

export const Chapter6ArchiveCM: React.FC<Chapter6CMProps> = ({ onInteract }) => {
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setOpen((prev) => ({ ...prev, [id]: !prev[id] }));
    onInteract(`cm6_drawer_${id}`);
  };

  return (
    <section id="chapter-6" className="cm-band cm6-root" aria-labelledby="cm6-heading">
      <div className="cm-container">
        <div style={{ marginBottom: '38px', maxWidth: '780px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <span className="cm-tag">06 // THE WORK NOBODY SEES</span>
            <span className="cm-asked">Asked by: the sceptic</span>
          </div>
          <h2 id="cm6-heading" className="cm-q">
            What is the work nobody sees?
          </h2>
          <p style={{ margin: '14px 0 0', color: 'var(--cm-muted)' }}>
            Nobody posts a screenshot of a properly deduplicated Conversion API event on Instagram.
            Open a drawer.
          </p>
        </div>

        <div className="cm6-list">
          {/* VYRE */}
          <article className="cm6-drawer">
            <div className="cm6-row">
              <div>
                <span className="cm6-code">01 // D2C FASHION</span>
                <h3>VYRE</h3>
                <p>
                  Led the Shopify storefront build and wired the measurement underneath it: GA4,
                  Meta Pixel, Conversion API and performance dashboards. Nobody admires tracking
                  until it breaks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle('vyre')}
                aria-expanded={!!open.vyre}
                className="cm-btn"
              >
                {open.vyre ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>
            {open.vyre && (
              <div className="cm6-inside">
                <div className="cm6-wiring">
                  <div><strong>Shopify Store</strong><span>Frontend &amp; checkout</span></div>
                  <span>→</span>
                  <div><strong>GA4 + Meta Pixel</strong><span>Client events</span></div>
                  <span>→</span>
                  <div><strong>Conversion API</strong><span>Server deduplication</span></div>
                  <span>→</span>
                  <div><strong>Dashboards</strong><span>Clean attribution</span></div>
                </div>
              </div>
            )}
          </article>

          {/* StarrVault */}
          <article className="cm6-drawer">
            <div className="cm6-row">
              <div>
                <span className="cm6-code">02 // SAAS PRODUCTIVITY</span>
                <h3>StarrVault</h3>
                <p>
                  Built a full SaaS growth strategy covering positioning, customer journeys,
                  acquisition funnels and retention loops.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle('starrvault')}
                aria-expanded={!!open.starrvault}
                className="cm-btn"
              >
                {open.starrvault ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>
            {open.starrvault && (
              <div className="cm6-inside">
                <div className="cm6-four-cols">
                  <div><span>01</span><strong>Positioning</strong><p>Sharp category framing before paid clicks.</p></div>
                  <div><span>02</span><strong>Journey</strong><p>First visit to activation milestone.</p></div>
                  <div><span>03</span><strong>Acquisition</strong><p>Intent-matched landing entry points.</p></div>
                  <div><span>04</span><strong>Retention</strong><p>Catching drop-off after trial curiosity fades.</p></div>
                </div>
              </div>
            )}
          </article>

          {/* QOTN */}
          <article className="cm6-drawer">
            <div className="cm6-row">
              <div>
                <span className="cm6-code">03 // D2C APPAREL</span>
                <h3>QOTN</h3>
                <p>
                  Built a 90-day content and brand growth strategy designed to move an apparel
                  brand out of random posting into a coherent brand system.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle('qotn')}
                aria-expanded={!!open.qotn}
                className="cm-btn"
              >
                {open.qotn ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>
            {open.qotn && (
              <div className="cm6-inside">
                <div className="cm6-three-cols">
                  <div><strong>DAYS 01–30</strong><p>Typography, positioning and pillar setup.</p></div>
                  <div><strong>DAYS 31–60</strong><p>Structured reel series and proof angles.</p></div>
                  <div><strong>DAYS 61–90</strong><p>Prune weak hooks; scale top-retaining formats.</p></div>
                </div>
              </div>
            )}
          </article>

          {/* ZENSICK Outbound */}
          <article className="cm6-drawer">
            <div className="cm6-row">
              <div>
                <span className="cm6-code">04 // BUSINESS DEVELOPMENT</span>
                <h3>ZENSICK outbound · 37 D2C brands</h3>
                <p>
                  Researched 37 brands individually before writing a single word—including what they
                  were already running in ads—and tailored every opener around what I found.
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggle('outbound')}
                aria-expanded={!!open.outbound}
                className="cm-btn"
              >
                {open.outbound ? 'Put it back −' : 'Show the working +'}
              </button>
            </div>
            {open.outbound && (
              <div className="cm6-inside">
                <div className="cm6-opener">
                  <p>
                    “Hi <span className="cm6-redacted">Brand Founder</span> — went through your
                    active Meta ads and <span className="cm6-redacted">Category</span> landing flow
                    this morning. Your creatives pitch one angle, but the first mobile screen
                    doesn’t answer the objection your ad just raised...”
                  </p>
                </div>
              </div>
            )}
          </article>
        </div>

        <div className="cm-sceptic-bar">
          <div>
            <span className="cm-sceptic-label">The sceptic, leaning in</span>
            <p className="cm-sceptic-line">“Fine. What do you do when nobody gives you a brief?”</p>
          </div>
          <a href="#chapter-7" className="cm-btn cm-btn--acid">
            Enter the rabbit hole ↓
          </a>
        </div>
      </div>

      <style>{`
        .cm6-root {
          background: #09090C;
        }
        .cm6-list {
          display: grid;
          gap: 14px;
        }
        .cm6-drawer {
          border: 1px solid var(--cm-rule-strong);
          background: #111318;
        }
        .cm6-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: flex-start;
          gap: 20px;
          padding: 24px clamp(18px, 3vw, 28px);
        }
        .cm6-row > div {
          max-width: 70ch;
        }
        .cm6-code {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--cm-acid);
          letter-spacing: 0.08em;
          margin-bottom: 4px;
        }
        .cm6-row h3 {
          margin: 0 0 8px;
          font-family: 'Syne', sans-serif;
          font-size: clamp(1.35rem, 2.2vw, 1.85rem);
        }
        .cm6-row p {
          margin: 0;
          color: #CFCAC0;
        }
        .cm6-inside {
          border-top: 1px dashed var(--cm-rule-strong);
          background: #171A21;
          padding: 20px clamp(18px, 3vw, 28px);
        }
        .cm6-wiring {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.78rem;
        }
        .cm6-wiring > div {
          border: 1px solid var(--cm-rule-strong);
          background: #09090C;
          padding: 10px 14px;
          display: grid;
          gap: 2px;
          flex: 1;
          min-width: 155px;
        }
        .cm6-wiring > div span {
          font-size: 0.68rem;
          color: var(--cm-muted);
        }
        .cm6-four-cols,
        .cm6-three-cols {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 14px;
        }
        .cm6-three-cols {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }
        .cm6-four-cols span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.68rem;
          color: var(--cm-tangerine);
        }
        .cm6-four-cols p,
        .cm6-three-cols p {
          margin: 4px 0 0;
          font-size: 0.9rem;
          color: var(--cm-muted);
        }
        .cm6-opener {
          background: #09090C;
          border-left: 3px solid var(--cm-acid);
          padding: 16px 20px;
          max-width: 64ch;
        }
        .cm6-opener p { margin: 0; }
        .cm6-redacted {
          background: var(--cm-bone);
          color: #09090C;
          padding: 1px 6px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.76rem;
          font-weight: 700;
        }
        @media (max-width: 820px) {
          .cm6-four-cols,
          .cm6-three-cols {
            grid-template-columns: 1fr;
          }
          .cm6-wiring > span { display: none; }
        }
      `}</style>
    </section>
  );
};
