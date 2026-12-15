import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY, SERVICES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection() {
  const [copiedKey, setCopiedKey] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    service: SERVICES[0].title,
    message: '',
  });
  const [ref, isVisible] = useScrollReveal();

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Direct Advisory Desk
          </span>
          <h2 className="section-title">
            Start a <em>Confidential</em> Tax Conversation
          </h2>
          <p className="section-lead">
            Share your license structure or compliance requirement—our Dubai tax desk
            responds within one business day.
          </p>
        </div>

        <div className={`contact-grid reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          <div className="contact-info-card">
            <div>
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '2rem',
                  lineHeight: 1.15,
                }}
              >
                {COMPANY.legalName}
              </h3>
              <p
                style={{
                  marginTop: 10,
                  fontSize: '0.9rem',
                  color: 'var(--text-light-muted)',
                }}
              >
                Dedicated UAE Corporate Tax, VAT, Audit Readiness &amp; IFRS Bookkeeping
                consultants serving clients across Dubai, Abu Dhabi, and all Emirates.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="contact-detail-row">
                <div style={{ display: 'flex', gap: 12 }}>
                  <Mail size={19} style={{ color: 'var(--brass-light)', marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)' }}>
                      Official Email
                    </div>
                    <strong style={{ fontSize: '0.95rem' }}>{COMPANY.email}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy('email', COMPANY.email)}
                >
                  {copiedKey === 'email' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedKey === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-detail-row">
                <div style={{ display: 'flex', gap: 12 }}>
                  <Phone size={19} style={{ color: 'var(--brass-light)', marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)' }}>
                      Advisory Line
                    </div>
                    <strong style={{ fontSize: '0.95rem' }}>{COMPANY.phoneDisplay}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  className="copy-chip"
                  onClick={() => handleCopy('phone', COMPANY.phoneDisplay)}
                >
                  {copiedKey === 'phone' ? <Check size={13} /> : <Copy size={13} />}
                  {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-detail-row">
                <div style={{ display: 'flex', gap: 12 }}>
                  <MapPin size={19} style={{ color: 'var(--brass-light)', marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)' }}>
                      Dubai Office
                    </div>
                    <strong style={{ fontSize: '0.93rem' }}>{COMPANY.address}</strong>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row">
                <div style={{ display: 'flex', gap: 12 }}>
                  <Clock size={19} style={{ color: 'var(--brass-light)', marginTop: 2 }} />
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-light-muted)' }}>
                      Consultation Hours
                    </div>
                    <strong style={{ fontSize: '0.88rem' }}>{COMPANY.hours}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-card">
            {submitted ? (
              <div className="form-success-box">
                <CheckCircle2 size={54} style={{ color: 'var(--emerald-bright)' }} />
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.1rem',
                  }}
                >
                  Inquiry Received
                </h3>
                <p style={{ color: 'var(--text-light-muted)', maxWidth: 420 }}>
                  Thank you, <strong>{form.fullName}</strong>. A senior tax specialist from{' '}
                  {COMPANY.legalName} will reach out regarding{' '}
                  <strong>{form.service}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ marginTop: 10 }}
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      fullName: '',
                      companyName: '',
                      email: '',
                      phone: '',
                      service: SERVICES[0].title,
                      message: '',
                    });
                  }}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-grid-2">
                  <div className="input-group">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      required
                      type="text"
                      className="input-control"
                      placeholder="e.g. Tariq Al Mansoori"
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="companyName">Company / Entity Name</label>
                    <input
                      id="companyName"
                      type="text"
                      className="input-control"
                      placeholder="e.g. Horizon Trading L.L.C"
                      value={form.companyName}
                      onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="input-group">
                    <label htmlFor="email">Work Email *</label>
                    <input
                      id="email"
                      required
                      type="email"
                      className="input-control"
                      placeholder="name@company.ae"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="phone">Phone / WhatsApp *</label>
                    <input
                      id="phone"
                      required
                      type="tel"
                      className="input-control"
                      placeholder="+971 50 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="service">Primary Practice Area</label>
                  <select
                    id="service"
                    className="input-control"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="input-group">
                  <label htmlFor="message">Brief Summary of Requirement</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="input-control"
                    placeholder="Share your jurisdiction (Mainland / Free Zone), license type, or upcoming FTA deadline..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  Submit Confidential Inquiry
                  <Send size={16} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
