import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { COMPANY, HERO_METRICS } from '../data/siteData';

export default function Hero({ ready, onOpenModal, onSelectServiceById }) {
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 10 });
  };

  const handleCardLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="overview"
      className={`hero ${ready ? 'is-ready' : ''}`}
      onMouseMove={handleHeroMouseMove}
    >
      <div className="hero-grid-bg" />
      <div
        className="hero-spotlight"
        style={{
          background: `radial-gradient(620px circle at ${spot.x}% ${spot.y}%, rgba(201, 164, 92, 0.13), transparent 58%)`,
        }}
      />

      <div className="container hero-layout">
        <div>
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>{COMPANY.licenseBadge}</span>
          </div>

          <h1 className="hero-headline">
            <span className="hero-line-mask">
              <span className="hero-line-inner">Architectural Clarity</span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line-inner">
                for <em>UAE Tax</em> &amp;
              </span>
            </span>
            <span className="hero-line-mask">
              <span className="hero-line-inner">Financial Strategy.</span>
            </span>
          </h1>

          <p className="hero-subtitle">
            <strong>{COMPANY.legalName}</strong> partners with UAE Mainland, Free Zone,
            and international enterprises to engineer FTA-ready Corporate Tax, VAT,
            Transfer Pricing, and IFRS accounting frameworks—built to protect margins
            and withstand scrutiny.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenModal('Strategic UAE Tax Assessment')}
              data-cursor="START"
            >
              Schedule Advisory Call
              <ArrowUpRight size={18} className="btn-arrow" />
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => scrollToSection('calculator')}
              data-cursor="CALC"
            >
              <Calculator size={17} />
              Estimate UAE Tax Now
            </button>
          </div>

          <div className="hero-trust-strip">
            <div className="hero-trust-item">
              <ShieldCheck size={18} />
              <span>EmaraTax &amp; FTA Compliant</span>
            </div>
            <div className="hero-trust-item">
              <CheckCircle2 size={18} />
              <span>Mainland &amp; All UAE Free Zones</span>
            </div>
            <div className="hero-trust-item">
              <CheckCircle2 size={18} />
              <span>Fixed Transparent Retainers</span>
            </div>
          </div>
        </div>

        <div className="hero-monolith-wrap">
          <div
            className="hero-monolith"
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
          >
            <div className="monolith-header">
              <div>
                <span className="eyebrow">UAE Statutory Brief</span>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.45rem',
                    marginTop: 4,
                  }}
                >
                  Tax Command Desk
                </div>
              </div>
              <div className="monolith-status">
                <span className="status-pulse" />
                Live Advisory
              </div>
            </div>

            <div className="monolith-metrics">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="monolith-metric-box">
                  <div className="monolith-val">{item.value}</div>
                  <div className="monolith-lbl">{item.label}</div>
                  <div className="monolith-note">{item.note}</div>
                </div>
              ))}
            </div>

            <div className="monolith-quick-list">
              <button
                type="button"
                className="monolith-quick-btn"
                onClick={() => onSelectServiceById('corporate-tax')}
                data-cursor="OPEN"
              >
                <div>
                  <strong>Corporate Tax &amp; 0% QFZP Review</strong>
                  <span>Federal Decree-Law No. 47 structuring &amp; filing</span>
                </div>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="monolith-quick-btn"
                onClick={() => onSelectServiceById('vat-consultancy')}
                data-cursor="OPEN"
              >
                <div>
                  <strong>VAT Registration, Returns &amp; Refunds</strong>
                  <span>Quarterly &amp; monthly FTA EmaraTax execution</span>
                </div>
                <ArrowRight size={18} />
              </button>

              <button
                type="button"
                className="monolith-quick-btn"
                onClick={() => onSelectServiceById('fta-disputes')}
                data-cursor="OPEN"
              >
                <div>
                  <strong>FTA Penalty Waivers &amp; Audit Defense</strong>
                  <span>Reconsideration dossiers &amp; statutory defense</span>
                </div>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
