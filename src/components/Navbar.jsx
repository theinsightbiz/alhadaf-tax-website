import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/siteData';

export default function Navbar({ onOpenModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      for (let i = NAV_LINKS.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(NAV_LINKS[i].id);
        if (section && section.getBoundingClientRect().top <= 160) {
          setActiveId(NAV_LINKS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
      <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="#overview"
            className="brand-lockup"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('overview');
            }}
            data-cursor="HOME"
          >
            <img
              src="/logo.png"
              alt={COMPANY.legalName}
              className="brand-logo-img"
            />
            <div className="brand-text">
              <span className="brand-name">{COMPANY.name}</span>
              <span className="brand-sub">Tax Consultant L.L.C</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeId === link.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-primary nav-cta"
              onClick={() => onOpenModal('General UAE Tax Consultation')}
              data-cursor="BOOK"
            >
              Free Tax Review
              <ArrowUpRight size={16} className="btn-arrow" />
            </button>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}>
        {NAV_LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            className="mobile-drawer-link"
            onClick={() => handleNavClick(link.id)}
          >
            <span>{link.label}</span>
            <ArrowUpRight size={22} />
          </button>
        ))}
        <button
          type="button"
          className="btn btn-primary"
          style={{ marginTop: 28 }}
          onClick={() => {
            setMobileOpen(false);
            onOpenModal('General UAE Tax Consultation');
          }}
        >
          Book Free Tax Review
          <ArrowUpRight size={18} />
        </button>
      </div>
    </>
  );
}
