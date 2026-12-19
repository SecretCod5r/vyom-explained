import React, { useState } from 'react';
import { HighlightableSentence } from '../components/HighlightableSentence';

interface Chapter4Props {
  highlighterMode: boolean;
  isHighlighted: (id: string) => boolean;
  onToggleHighlight: (id: string, text: string, chapter: string) => void;
  onInteract: (id: string) => void;
}

const FUNNEL_STEPS = [
  {
    step: '01',
    stage: 'Paid Ad Click',
    question: 'What promise earned the click?',
    diagnosis:
      'In D2C men’s skincare, nobody picks up the phone to talk to a sales rep. Someone is alone with a mobile screen, deciding in seconds whether a product looks worth trying.',
  },
  {
    step: '02',
    stage: 'Mobile Landing Page',
    question: 'Does the page match the ad immediately?',
    diagnosis:
      'We built campaign-specific landing experiences rather than dumping paid traffic onto a generic catalogue—checking above-the-fold clarity on a phone screen first.',
  },
  {
    step: '03',
    stage: 'Trust & Product Proof',
    question: 'Why trust this brand with your skin?',
    diagnosis:
      'A prospect looking at skincare needs differentiated ingredient clarity, social proof and a clear reason why this formulation earns its price.',
  },
  {
    step: '04',
    stage: 'Add to Cart & Checkout',
    question: 'Where does intent stall before payment?',
    diagnosis:
      'Tracing conversion tracking from click to cart to checkout exposes whether the leak is a weak product pitch, unexpected friction, or a broken tracking event.',
  },
];

export const Chapter4Skincare: React.FC<Chapter4Props> = ({
  highlighterMode,
  isHighlighted,
  onToggleHighlight,
  onInteract,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  const selectStep = (idx: number) => {
    setActiveStep(idx);
    onInteract(`ch4_funnel_step_${idx + 1}`);
  };

  return (
    <section
      id="chapter-4"
      className="chapter-band chapter-band--dark surface-dark"
      aria-labelledby="ch4-heading"
    >
      <div className="editorial-container">
        <div className="grid-12" style={{ marginBottom: '44px', alignItems: 'end' }}>
          <div className="col-span-full-mobile" style={{ gridColumn: '1 / 9' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
              <span className="eyebrow" style={{ color: '#F6D743' }}>
                04 // The skincare problem · XY Essentials
              </span>
              <span className="eyebrow" style={{ color: 'var(--dark-muted)' }}>
                Asked by: the sceptic
              </span>
            </div>
            <h2 id="ch4-heading" className="chapter-question" style={{ color: 'var(--dark-text)' }}>
              Why aren’t they buying?
            </h2>
          </div>

          {/* Monolithic 3.2x with immediate attribution */}
          <div className="col-span-full-mobile ch4-roas-monolith" style={{ gridColumn: '9 / 13' }}>
            <div className="font-display ch4-roas-num">3.2x*</div>
            <div className="font-mono ch4-roas-note">
              TEAM-LED PAID CAMPAIGN ROAS
              <br />
              <span>(Not a solo claim — see Ch. 05)</span>
            </div>
          </div>
        </div>

        {/* Prose + Conceptual Funnel Investigation */}
        <div className="grid-12" style={{ alignItems: 'start' }}>
          <div className="prose-column col-span-full-mobile" style={{ gridColumn: '1 / 6' }}>
            <p>
              A D2C men’s skincare buyer is the exact opposite of a bulk textile buyer. Nobody rings
              a mill. Someone is alone with a phone, deciding in seconds whether to trust a brand
              with their face.
            </p>
            <p>
              <HighlightableSentence
                id="ch4-role-honesty"
                chapter="Chapter 4: The skincare problem"
                plainText="I didn't sit there building every ad myself. My part was figuring out what we should do, why we should do it, and whether it was actually working. Our performance marketing team handled the ads."
                isHighlighted={isHighlighted('ch4-role-honesty')}
                highlighterMode={highlighterMode}
                onToggle={onToggleHighlight}
              >
                I didn’t sit there building every ad myself. My part was figuring out what we should
                do, why we should do it, and whether it was actually working. Our performance
                marketing team handled the ads.
              </HighlightableSentence>
            </p>
            <p style={{ color: 'var(--dark-muted)' }}>
              The work I enjoyed most wasn’t the 3.2x headline—it was tracing the conversion journey
              backwards to find where mobile intent was leaking between click and checkout.
            </p>
          </div>

          {/* Interactive Conceptual Funnel Walkthrough */}
          <div className="col-span-full-mobile ch4-funnel-box" style={{ gridColumn: '6 / 13' }}>
            <div className="ch4-funnel-top font-mono">
              <span>CONVERSION JOURNEY INVESTIGATION</span>
              <span style={{ color: 'var(--dark-muted)' }}>
                CONCEPTUAL DIAGRAM (NO FABRICATED ANALYTICS)
              </span>
            </div>

            <div className="ch4-step-buttons" role="tablist" aria-label="Conversion funnel stages">
              {FUNNEL_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === idx}
                  onClick={() => selectStep(idx)}
                  className={`ch4-step-btn font-mono ${activeStep === idx ? 'is-active' : ''}`}
                >
                  <span className="ch4-step-num">{item.step}</span>
                  <span>{item.stage}</span>
                </button>
              ))}
            </div>

            <div className="ch4-step-detail">
              <span className="font-mono" style={{ fontSize: '0.72rem', color: '#F6D743' }}>
                QUESTION AT STAGE {FUNNEL_STEPS[activeStep].step}
              </span>
              <h3 className="font-display" style={{ margin: '6px 0 12px', fontSize: '1.65rem' }}>
                {FUNNEL_STEPS[activeStep].question}
              </h3>
              <p style={{ margin: 0, color: '#DDD6C7', maxWidth: '58ch' }}>
                {FUNNEL_STEPS[activeStep].diagnosis}
              </p>
            </div>
          </div>
        </div>

        {/* Sceptic Banner styled cleanly on dark background */}
        <div
          style={{
            marginTop: '48px',
            paddingTop: '24px',
            borderTop: '1px dashed rgba(242, 236, 224, 0.28)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: '16px',
          }}
        >
          <div>
            <span className="font-mono" style={{ fontSize: '0.7rem', color: '#8CA3FF', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              The sceptic, interrupting
            </span>
            <p
              className="font-display"
              style={{ margin: '4px 0 0', fontStyle: 'italic', fontSize: '1.5rem', color: '#B4C3FF' }}
            >
              “Those numbers look good. What did you get wrong?”
            </p>
          </div>
          <a
            href="#chapter-5"
            className="btn-editorial"
            style={{ borderColor: '#B4C3FF', color: '#B4C3FF', fontSize: '0.76rem', padding: '7px 14px' }}
          >
            Read the red pen audit ↓
          </a>
        </div>
      </div>

      <style>{`
        .ch4-roas-monolith {
          border-left: 2px solid #F6D743;
          padding-left: 20px;
        }
        .ch4-roas-num {
          font-size: clamp(3rem, 5.5vw, 5.2rem);
          font-weight: 600;
          line-height: 0.95;
          color: #F6D743;
        }
        .ch4-roas-note {
          margin-top: 8px;
          font-size: 0.72rem;
          letter-spacing: 0.06em;
          color: var(--dark-text);
          line-height: 1.45;
        }
        .ch4-roas-note span {
          color: var(--dark-muted);
        }
        .ch4-funnel-box {
          border: 1px solid var(--dark-rule);
          background: rgba(255, 255, 255, 0.03);
        }
        .ch4-funnel-top {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 8px;
          padding: 12px 18px;
          border-bottom: 1px solid var(--dark-rule);
          font-size: 0.72rem;
          letter-spacing: 0.06em;
        }
        .ch4-step-buttons {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          border-bottom: 1px solid var(--dark-rule);
        }
        .ch4-step-btn {
          appearance: none;
          background: transparent;
          border: none;
          border-right: 1px solid var(--dark-rule);
          padding: 14px 12px;
          color: var(--dark-muted);
          font-size: 0.75rem;
          text-align: left;
          cursor: pointer;
          display: grid;
          gap: 4px;
        }
        .ch4-step-btn:last-child {
          border-right: none;
        }
        .ch4-step-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          color: var(--dark-text);
        }
        .ch4-step-btn.is-active {
          background: #F6D743;
          color: #171614;
          font-weight: 600;
        }
        .ch4-step-num {
          font-size: 0.68rem;
          opacity: 0.8;
        }
        .ch4-step-detail {
          padding: 24px 22px;
        }
        @media (max-width: 780px) {
          .ch4-step-buttons {
            grid-template-columns: 1fr 1fr;
          }
          .ch4-step-btn {
            border-bottom: 1px solid var(--dark-rule);
          }
        }
      `}</style>
    </section>
  );
};
