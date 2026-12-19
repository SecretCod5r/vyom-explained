import React from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter8CMProps {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
}

export const Chapter8JobCM: React.FC<Chapter8CMProps> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
}) => {
  return (
    <section
      id="chapter-8"
      className="cm-band"
      style={{ background: '#09090C', paddingBlock: 'clamp(80px, 11vw, 148px)' }}
      aria-labelledby="cm8-heading"
    >
      <div className="cm-container">
        <div className="cm8-grid">
          <div className="cm8-main">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
              <span className="cm-tag">08 // THE OBVIOUS QUESTION</span>
              <span className="cm-asked">Asked by: every hiring manager silently</span>
            </div>
            <h2 id="cm8-heading" className="cm-q" style={{ marginBottom: '16px' }}>
              How do you convince someone to hire you when you’re also, technically, your own boss?
            </h2>
            <p
              style={{
                margin: '0 0 34px',
                fontFamily: 'Instrument Serif, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(1.45rem, 2.3vw, 2rem)',
                color: 'var(--cm-acid)',
              }}
            >
              Apparently, you build a website about it.
            </p>

            <div className="cm8-copy">
              <p>
                To be fair, I have worked inside a company for someone else. From{' '}
                <strong>June to October 2025</strong>, I was full-time remote Head of Marketing at{' '}
                <strong>Veyora</strong>, an early-stage business. Most of the job meant planning
                brand content, running social campaigns, outreach to creators and writing internal
                SOPs so marketing wasn’t run out of random WhatsApp chats.
              </p>
              <p>
                <HighlightableSentence
                  id="cm8-ceiling"
                  chapter="Chapter 8: Why would a founder want a job?"
                  plainText="Running ZENSICK has been brilliant, but I want to work with experienced marketing teams, sharpen my execution on harder growth problems and learn from people who are better at specific crafts than I am."
                  isHighlighted={isHighlighted('cm8-ceiling')}
                  highlighterMode={highlighterMode}
                  onToggle={onToggleHighlight}
                >
                  Running ZENSICK has been brilliant, but I want to work with experienced marketing
                  teams, sharpen my execution on harder growth problems and learn from people who
                  are better at specific crafts than I am.
                </HighlightableSentence>
              </p>
              <p style={{ color: 'var(--cm-muted)' }}>
                What I bring: I investigate the buyer before touching the ad account, I care whether
                the tracking underneath actually works, and I won’t tell you a flattering number is
                proof when it isn’t.
              </p>
            </div>
          </div>

          <aside className="cm8-aside">
            <span>CURRENTLY EXPLORING</span>
            <ul>
              <li>→ Growth Marketing</li>
              <li>→ Marketing &amp; Brand Strategy</li>
              <li>→ Customer Acquisition &amp; Funnels</li>
              <li>→ Founder’s Office / GTM</li>
            </ul>
          </aside>
        </div>
      </div>

      <style>{`
        .cm8-grid {
          display: grid;
          grid-template-columns: 1.25fr 0.75fr;
          gap: clamp(28px, 5vw, 72px);
          align-items: end;
        }
        .cm8-copy p {
          margin-top: 0;
          max-width: 60ch;
          color: #E4DFD5;
        }
        .cm8-aside {
          border-top: 2px solid var(--cm-acid);
          padding-top: 16px;
        }
        .cm8-aside span {
          display: block;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.7rem;
          letter-spacing: 0.09em;
          color: var(--cm-acid);
          margin-bottom: 12px;
        }
        .cm8-aside ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 10px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.82rem;
        }
        @media (max-width: 900px) {
          .cm8-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
};
