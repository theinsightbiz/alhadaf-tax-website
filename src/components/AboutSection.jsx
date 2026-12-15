import React, { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_STATS, COMPANY, FIRM_PILLARS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function AnimatedStat({ value, suffix, active }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (ratio < 1) requestAnimationFrame(step);
    };

    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, active]);

  return (
    <div className="stat-number">
      {display}
      <span>{suffix}</span>
    </div>
  );
}

export default function AboutSection({ onOpenModal }) {
  const [expandedIdx, setExpandedIdx] = useState(0);
  const [ref, isVisible] = useScrollReveal({ threshold: 0.15 });

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <div className={`section-header-row reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="eyebrow eyebrow--dark">
              <span className="eyebrow-dot" />
              About The Firm
            </span>
            <h2 className="section-title section-title--dark">
              Built for Founders Who Demand <em>Uncompromising</em> Counsel
            </h2>
            <p className="section-lead section-lead--dark">
              {COMPANY.legalName} combines deep UAE Federal Tax Authority fluency with
              modern financial engineering—giving Mainland, Free Zone, and cross-border
              leadership teams one accountable partner.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-dark"
            onClick={() => onOpenModal('Meet Our Advisory Partners')}
          >
            Speak With a Senior Advisor
            <ArrowUpRight size={17} className="btn-arrow" />
          </button>
        </div>

        <div className={`stats-ribbon reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          {ABOUT_STATS.map((stat) => (
            <div key={stat.label} className="stat-card">
              <AnimatedStat
                value={stat.value}
                suffix={stat.suffix}
                active={isVisible}
              />
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div
          className={`pillars-accordion reveal reveal-delay-2 ${
            isVisible ? 'is-visible' : ''
          }`}
        >
          {FIRM_PILLARS.map((pillar, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={pillar.number}
                role="button"
                tabIndex={0}
                className={`pillar-panel ${isExpanded ? 'is-expanded' : ''}`}
                onMouseEnter={() => setExpandedIdx(idx)}
                onClick={() => setExpandedIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setExpandedIdx(idx);
                }}
                data-cursor="EXPAND"
              >
                <div>
                  <span className="pillar-num">PILLAR {pillar.number}</span>
                  <h3 className="pillar-title">{pillar.title}</h3>
                  <div className="pillar-tagline">{pillar.tagline}</div>
                  <p className="pillar-body">{pillar.description}</p>
                </div>
                <span className="pillar-metric">{pillar.metric}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
