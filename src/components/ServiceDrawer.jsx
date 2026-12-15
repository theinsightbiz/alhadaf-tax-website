import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, FileText, X } from 'lucide-react';

export default function ServiceDrawer({ service, onClose, onRequestProposal }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  const isOpen = Boolean(service);

  return (
    <>
      <div
        className={`drawer-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden={!isOpen}
      />
      <aside
        className={`service-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="Service Dossier"
      >
        {service && (
          <>
            <div className="drawer-top">
              <span className="eyebrow">
                <span className="eyebrow-dot" />
                Dossier {service.code} · {service.category}
              </span>
              <button
                type="button"
                className="icon-close-btn"
                onClick={onClose}
                aria-label="Close Dossier"
              >
                <X size={18} />
              </button>
            </div>

            <div>
              <h3 className="drawer-title">{service.title}</h3>
              <p
                style={{
                  marginTop: 12,
                  color: 'var(--text-light-muted)',
                  fontSize: '0.95rem',
                }}
              >
                {service.overview}
              </p>
            </div>

            <div className="drawer-statutory">
              <strong>UAE Statutory Note:</strong> {service.statutoryNote}
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 14 }}>
                Scope of Deliverables
              </span>
              <ul className="drawer-list">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow" style={{ marginBottom: 14 }}>
                <FileText size={14} /> Typical Documents Needed
              </span>
              <div className="drawer-docs-grid">
                {service.documents.map((doc) => (
                  <div key={doc} className="drawer-doc-chip">
                    {doc}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 'auto', paddingTop: 14 }}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => {
                  const title = service.title;
                  onClose();
                  onRequestProposal(title);
                }}
              >
                Request Proposal for {service.title}
                <ArrowUpRight size={18} className="btn-arrow" />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
