import React from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter8Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
}

export const Chapter8Job: React.FC<Chapter8Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
}) => {
  return (
    <section
      id="chapter-8"
      className="chapter-band"
      style={{ paddingBlock: 'clamp(76px, 11vw, 150px)' }}
      aria-labelledby="ch8-heading"
    >
      <div className="editorial-container">
        <div className="grid-12">
          <div className="col-span-full-mobile" style={{ gridColumn: '2 / 10' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
                08 // The obvious question
              </span>
              <span className="eyebrow">Asked by: every hiring manager silently</span>
            </div>
            <h2 id="ch8-heading" className="chapter-question" style={{ marginBottom: '20px' }}>
              How do you convince someone to hire you when you’re also, technically, your own boss?
            </h2>
            <p
              className="font-display"
              style={{
                margin: '0 0 38px',
                fontSize: 'clamp(1.3rem, 2vw, 1.7rem)',
                fontStyle: 'italic',
                color: 'var(--stamp-blue)',
              }}
            >
              Apparently, you build a website about it.
            </p>
          </div>

          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '2 / 8' }}>
            <p>
              To be fair, I have worked inside a company for someone else. From{' '}
              <span className="hl-mark">June to October 2025</span>, I was full-time remote Head of
              Marketing at <strong>Veyora</strong>, an early-stage business. Most of the day-to-day
              work involved brand content, social media campaign planning, influencer outreach,
              creator partnerships and writing internal SOPs to standardise marketing operations.
            </p>
            <p>
              Running ZENSICK taught me how to take a blank brief, talk to a founder, build a plan
              and ship it. It also showed me the ceiling of learning mostly by trial and error.
            </p>
            <p>
              <HighlightableSentence
                id="ch8-why-job"
                chapter="Chapter 8: The job question"
                plainText="I want to work inside experienced marketing teams, build stronger execution discipline, tackle harder growth problems and learn from people who are genuinely better at specific parts of this craft than I am."
                isHighlighted={isHighlighted('ch8-why-job')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I want to work inside experienced marketing teams, build stronger execution
                discipline, tackle harder growth problems and learn from people who are genuinely
                better at specific parts of this craft than I am.
              </HighlightableSentence>
            </p>
            <p>
              What I bring to the table is simple: I investigate the buyer before touching the
              campaign, I care whether the measurement underneath a storefront actually works, and I
              would rather tell a team when a number is flattering us than pretend it is proof.
            </p>
          </div>

          <aside
            className="col-span-full-mobile"
            style={{
              gridColumn: '9 / 12',
              alignSelf: 'start',
              borderTop: '2px solid var(--notebook-orange)',
              paddingTop: '16px',
            }}
          >
            <span className="eyebrow" style={{ color: 'var(--notebook-orange-ink)' }}>
              Roles I am exploring
            </span>
            <ul
              style={{
                listStyle: 'none',
                margin: '12px 0 0',
                padding: 0,
                display: 'grid',
                gap: '8px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem',
              }}
            >
              <li>→ Growth Marketing</li>
              <li>→ Marketing &amp; Brand Strategy</li>
              <li>→ Customer Acquisition &amp; Funnels</li>
              <li>→ Founder’s Office / GTM</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
};
