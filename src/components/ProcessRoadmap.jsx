import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ProcessRoadmap({ onOpenModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [ref, isVisible] = useScrollReveal();
  const current = PROCESS_STEPS[activeIndex];

  return (
    <section id="process" className="process-section" ref={ref}>
      <div className="container">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Engagement Methodology
          </span>
          <h2 className="section-title">
            How We Engineer <em>Zero-Friction</em> Compliance
          </h2>
          <p className="section-lead">
            Select any phase below to explore how Alhadaf Almutmyez transitions your
            company from raw records to ironclad FTA readiness.
          </p>
        </div>

        <div className={`process-grid reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          <div className="process-steps-list">
            {PROCESS_STEPS.map((item, idx) => (
              <button
                key={item.step}
                type="button"
                className={`process-step-btn ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                data-cursor="STEP"
              >
                <div className="process-num">{item.step}</div>
                <div>
                  <strong style={{ display: 'block', fontSize: '1.03rem' }}>
                    {item.title}
                  </strong>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-light-muted)' }}>
                    {item.subtitle} · {item.duration}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div key={current.step} className="process-detail-card">
            <div>
              <span className="process-duration-tag">
                Phase {current.step} · {current.duration}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2.3rem',
                  lineHeight: 1.1,
                }}
              >
                {current.title}
              </h3>
              <p
                style={{
                  marginTop: 16,
                  color: 'var(--text-light-muted)',
                  fontSize: '0.98rem',
                  lineHeight: 1.72,
                }}
              >
                {current.description}
              </p>

              <div className="process-outputs">
                <span className="eyebrow">Key Client Deliverables</span>
                {current.outputs.map((output) => (
                  <div key={output} className="process-output-item">
                    <CheckCircle2 size={18} />
                    <span>{output}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 28 }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onOpenModal(`Start ${current.title}`)}
              >
                Begin Phase 01 Diagnostic
                <ArrowUpRight size={17} className="btn-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
