import React, { useState } from 'react';
import {
  ArrowUpRight,
  BookOpenCheck,
  Compass,
  FileCheck2,
  Flame,
  Globe2,
  Landmark,
  Receipt,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const ICON_MAP = {
  Landmark,
  Receipt,
  Flame,
  Globe2,
  BookOpenCheck,
  ShieldCheck,
  Scale,
  FileCheck2,
  Compass,
};

export default function Services({ onSelectService }) {
  const [activeCategory, setActiveCategory] = useState('All Services');
  const [sectionRef, isVisible] = useScrollReveal();

  const filteredServices =
    activeCategory === 'All Services'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-header-row reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Practice Areas
            </span>
            <h2 className="section-title">
              Comprehensive <em>UAE Tax</em> &amp; Financial Practices
            </h2>
            <p className="section-lead">
              Click any practice dossier to inspect deliverables, statutory deadlines,
              and required documentation.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter Services">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="services-grid">
          {filteredServices.map((service, index) => {
            const IconComponent = ICON_MAP[service.icon] || Landmark;
            return (
              <button
                key={service.id}
                type="button"
                className={`service-card reveal ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${(index % 3) * 0.08}s` }}
                onMouseMove={handlePointerMove}
                onClick={() => onSelectService(service)}
                data-cursor="VIEW"
              >
                <div>
                  <div className="service-card-top">
                    <div className="service-icon-wrap">
                      <IconComponent size={22} />
                    </div>
                    <span className="service-code">PRACTICE / {service.code}</span>
                  </div>
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-desc">{service.shortDesc}</p>
                </div>

                <div className="service-footer">
                  <span className="service-pill">{service.highlight}</span>
                  <span className="service-open-cta">
                    View Details
                    <ArrowUpRight size={15} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
