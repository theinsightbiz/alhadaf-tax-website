import React from 'react';
import { COMPANY, NAV_LINKS, SERVICES } from '../data/siteData';

export default function Footer({ onSelectService }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="brand-lockup" style={{ marginBottom: 16 }}>
              <div className="brand-emblem">{COMPANY.shortTag}</div>
              <div className="brand-text">
                <span className="brand-name">{COMPANY.name}</span>
                <span className="brand-sub">Tax Consultant L.L.C</span>
              </div>
            </div>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-light-muted)',
                maxWidth: 360,
              }}
            >
              {COMPANY.tagline}. Strategic Corporate Tax, VAT, Excise, Transfer
              Pricing, and IFRS Accounting advisory across the United Arab Emirates.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => scrollTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Core Practices</h4>
            <ul className="footer-links">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <button type="button" onClick={() => onSelectService(service)}>
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
          </span>
          <span>{COMPANY.domain} · Dubai, United Arab Emirates</span>
        </div>
      </div>
    </footer>
  );
}
