import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_CATEGORIES, FAQS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function FaqSection() {
  const [category, setCategory] = useState('All');
  const [openId, setOpenId] = useState(1);
  const [ref, isVisible] = useScrollReveal();

  const items =
    category === 'All' ? FAQS : FAQS.filter((f) => f.category === category);

  return (
    <section id="insights" className="faq-section" ref={ref}>
      <div className="container">
        <div className={`section-header-row reveal ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              UAE Regulatory Briefings
            </span>
            <h2 className="section-title">
              Answers to <em>Critical</em> UAE Tax Questions
            </h2>
          </div>

          <div className="filter-tabs" role="tablist">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-tab ${category === cat ? 'is-active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className={`faq-list reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          {items.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`faq-item ${isOpen ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  className="faq-trigger"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                >
                  <div className="faq-q-wrap">
                    <span className="faq-cat">{faq.category}</span>
                    <span className="faq-question">{faq.question}</span>
                  </div>
                  <span className="faq-plus">
                    <Plus size={18} />
                  </span>
                </button>
                <div className="faq-answer-grid">
                  <div className="faq-answer-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
