import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, X } from 'lucide-react';
import { COMPANY } from '../data/siteData';

export default function BookingModal({ isOpen, initialTopic, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [entityType, setEntityType] = useState('Dubai Mainland L.L.C');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmed(false);
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-top" style={{ marginBottom: 22 }}>
          <span className="eyebrow">
            <Calendar size={14} /> Priority Advisory Booking
          </span>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close Modal"
          >
            <X size={18} />
          </button>
        </div>

        {confirmed ? (
          <div className="form-success-box">
            <CheckCircle2 size={54} style={{ color: 'var(--emerald-bright)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>
              Consultation Requested
            </h3>
            <p style={{ color: 'var(--text-light-muted)' }}>
              Thank you, <strong>{name}</strong>. Our UAE tax desk at{' '}
              <strong>{COMPANY.legalName}</strong> has logged your request for{' '}
              <em>{initialTopic}</em> and will confirm your slot via email/WhatsApp.
            </p>
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Return to Website
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                lineHeight: 1.12,
                marginBottom: 8,
              }}
            >
              Book Your 20-Min UAE Tax Review
            </h3>
            <p
              style={{
                fontSize: '0.88rem',
                color: 'var(--text-light-muted)',
                marginBottom: 20,
              }}
            >
              Topic: <strong style={{ color: 'var(--brass-light)' }}>{initialTopic}</strong>
            </p>

            <div className="input-group">
              <label htmlFor="m-name">Your Name *</label>
              <input
                id="m-name"
                required
                className="input-control"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-grid-2">
              <div className="input-group">
                <label htmlFor="m-email">Email *</label>
                <input
                  id="m-email"
                  required
                  type="email"
                  className="input-control"
                  placeholder="you@company.ae"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="m-phone">Phone / WhatsApp *</label>
                <input
                  id="m-phone"
                  required
                  type="tel"
                  className="input-control"
                  placeholder="+971 50 ..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="m-entity">Entity Jurisdiction</label>
              <select
                id="m-entity"
                className="input-control"
                value={entityType}
                onChange={(e) => setEntityType(e.target.value)}
              >
                <option>Dubai Mainland L.L.C</option>
                <option>UAE Free Zone (DMCC / IFZA / JAFZA / DIFC / Other)</option>
                <option>Abu Dhabi / Sharjah / Northern Emirates</option>
                <option>International Group Expanding to UAE</option>
              </select>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 8 }}
            >
              Confirm Consultation Slot
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
