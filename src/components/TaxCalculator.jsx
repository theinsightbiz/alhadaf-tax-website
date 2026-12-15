import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Info } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const formatAED = (amount) =>
  new Intl.NumberFormat('en-AE', {
    style: 'currency',
    currency: 'AED',
    maximumFractionDigits: 0,
  }).format(Math.max(0, Number.isFinite(amount) ? amount : 0));

export default function TaxCalculator({ onOpenModal }) {
  const [mode, setMode] = useState('ct');
  const [profit, setProfit] = useState(850000);
  const [isQfzp, setIsQfzp] = useState(false);
  const [smallBusinessRelief, setSmallBusinessRelief] = useState(false);

  const [vatAmount, setVatAmount] = useState(120000);
  const [vatMode, setVatMode] = useState('exclusive');

  const [ref, isVisible] = useScrollReveal();

  const ctResult = useMemo(() => {
    const cleanProfit = Math.max(0, Number(profit) || 0);
    if (isQfzp || smallBusinessRelief) {
      return {
        taxPayable: 0,
        zeroBracket: cleanProfit,
        taxableBracket: 0,
        effectiveRate: 0,
        netRetained: cleanProfit,
        regimeNote: isQfzp
          ? '0% Qualifying Free Zone Person (QFZP) rate applied on qualifying income.'
          : 'Small Business Relief applied (eligible when gross revenue ≤ AED 3,000,000).',
      };
    }

    const threshold = 375000;
    const zeroBracket = Math.min(cleanProfit, threshold);
    const taxableBracket = Math.max(0, cleanProfit - threshold);
    const taxPayable = taxableBracket * 0.09;
    const effectiveRate = cleanProfit > 0 ? (taxPayable / cleanProfit) * 100 : 0;

    return {
      taxPayable,
      zeroBracket,
      taxableBracket,
      effectiveRate,
      netRetained: cleanProfit - taxPayable,
      regimeNote:
        'Standard UAE Mainland / Non-QFZP Corporate Tax: 0% up to AED 375,000 and 9% above.',
    };
  }, [profit, isQfzp, smallBusinessRelief]);

  const vatResult = useMemo(() => {
    const clean = Math.max(0, Number(vatAmount) || 0);
    if (vatMode === 'exclusive') {
      const vat = clean * 0.05;
      return {
        net: clean,
        vat,
        gross: clean + vat,
        note: '5% UAE standard VAT added on top of net invoice value.',
      };
    }
    const net = clean / 1.05;
    const vat = clean - net;
    return {
      net,
      vat,
      gross: clean,
      note: '5% UAE standard VAT extracted from VAT-inclusive invoice total.',
    };
  }, [vatAmount, vatMode]);

  const taxPctBar =
    mode === 'ct'
      ? Math.min(100, ctResult.effectiveRate)
      : vatResult.gross > 0
      ? (vatResult.vat / vatResult.gross) * 100
      : 0;

  return (
    <section id="calculator" className="calculator-section" ref={ref}>
      <div className="container">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Interactive Utility
          </span>
          <h2 className="section-title">
            UAE <em>Corporate Tax</em> &amp; VAT Estimator
          </h2>
          <p className="section-lead">
            Simulate your estimated UAE tax position in seconds under Federal
            Decree-Law No. 47 and the 5% VAT regime.
          </p>
        </div>

        <div className={`calc-shell reveal reveal-delay-1 ${isVisible ? 'is-visible' : ''}`}>
          <div>
            <div className="calc-mode-switch" role="tablist">
              <button
                type="button"
                className={`calc-mode-btn ${mode === 'ct' ? 'is-active' : ''}`}
                onClick={() => setMode('ct')}
              >
                UAE Corporate Tax (9%)
              </button>
              <button
                type="button"
                className={`calc-mode-btn ${mode === 'vat' ? 'is-active' : ''}`}
                onClick={() => setMode('vat')}
              >
                UAE VAT Calculator (5%)
              </button>
            </div>

            {mode === 'ct' ? (
              <>
                <div className="calc-field">
                  <div className="calc-label-row">
                    <span>Estimated Annual Net Profit (AED)</span>
                    <strong>{formatAED(profit)}</strong>
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="25000"
                    className="calc-number-input"
                    value={profit}
                    onChange={(e) => setProfit(Number(e.target.value))}
                  />
                  <input
                    type="range"
                    min="0"
                    max="5000000"
                    step="25000"
                    className="calc-slider"
                    value={Math.min(profit, 5000000)}
                    onChange={(e) => setProfit(Number(e.target.value))}
                  />
                </div>

                <div className="calc-toggles">
                  <button
                    type="button"
                    className={`calc-toggle-card ${isQfzp ? 'is-on' : ''}`}
                    onClick={() => {
                      setIsQfzp((v) => !v);
                      if (!isQfzp) setSmallBusinessRelief(false);
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                        Qualifying Free Zone Person (QFZP)
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-light-muted)' }}>
                        0% on Qualifying Income with UAE substance &amp; audit
                      </span>
                    </div>
                    <span className="switch-pill" />
                  </button>

                  <button
                    type="button"
                    className={`calc-toggle-card ${smallBusinessRelief ? 'is-on' : ''}`}
                    onClick={() => {
                      setSmallBusinessRelief((v) => !v);
                      if (!smallBusinessRelief) setIsQfzp(false);
                    }}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                        Small Business Relief Election
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-light-muted)' }}>
                        Available if gross annual revenue ≤ AED 3,000,000
                      </span>
                    </div>
                    <span className="switch-pill" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="calc-field">
                  <div className="calc-label-row">
                    <span>Transaction Amount (AED)</span>
                    <strong>{formatAED(vatAmount)}</strong>
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    className="calc-number-input"
                    value={vatAmount}
                    onChange={(e) => setVatAmount(Number(e.target.value))}
                  />
                  <input
                    type="range"
                    min="0"
                    max="1000000"
                    step="5000"
                    className="calc-slider"
                    value={Math.min(vatAmount, 1000000)}
                    onChange={(e) => setVatAmount(Number(e.target.value))}
                  />
                </div>

                <div className="calc-toggles">
                  <button
                    type="button"
                    className={`calc-toggle-card ${vatMode === 'exclusive' ? 'is-on' : ''}`}
                    onClick={() => setVatMode('exclusive')}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                        Add 5% VAT (VAT-Exclusive Price)
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-light-muted)' }}>
                        Compute VAT to charge on a net invoice
                      </span>
                    </div>
                    <span className="switch-pill" />
                  </button>

                  <button
                    type="button"
                    className={`calc-toggle-card ${vatMode === 'inclusive' ? 'is-on' : ''}`}
                    onClick={() => setVatMode('inclusive')}
                  >
                    <div>
                      <strong style={{ display: 'block', fontSize: '0.92rem' }}>
                        Extract 5% VAT (VAT-Inclusive Total)
                      </strong>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-light-muted)' }}>
                        Isolate net supply and VAT from a gross receipt
                      </span>
                    </div>
                    <span className="switch-pill" />
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="calc-result-panel">
            <div>
              <span className="eyebrow">
                {mode === 'ct' ? 'Estimated Corporate Tax' : 'Estimated UAE VAT (5%)'}
              </span>
              <div className="calc-big-figure">
                {mode === 'ct'
                  ? formatAED(ctResult.taxPayable)
                  : formatAED(vatResult.vat)}
              </div>
              <p
                style={{
                  marginTop: 8,
                  fontSize: '0.84rem',
                  color: 'var(--text-light-muted)',
                }}
              >
                {mode === 'ct' ? ctResult.regimeNote : vatResult.note}
              </p>
            </div>

            <div className="calc-breakdown">
              {mode === 'ct' ? (
                <>
                  <div className="calc-row">
                    <span>0% Exempt Bracket</span>
                    <strong>{formatAED(ctResult.zeroBracket)}</strong>
                  </div>
                  <div className="calc-row">
                    <span>9% Taxable Bracket</span>
                    <strong>{formatAED(ctResult.taxableBracket)}</strong>
                  </div>
                  <div className="calc-row">
                    <span>Effective Tax Rate</span>
                    <strong>{ctResult.effectiveRate.toFixed(2)}%</strong>
                  </div>
                  <div className="calc-row">
                    <span>Estimated Net Retained Profit</span>
                    <strong style={{ color: 'var(--emerald-bright)' }}>
                      {formatAED(ctResult.netRetained)}
                    </strong>
                  </div>
                </>
              ) : (
                <>
                  <div className="calc-row">
                    <span>Net Supply Value</span>
                    <strong>{formatAED(vatResult.net)}</strong>
                  </div>
                  <div className="calc-row">
                    <span>5% UAE VAT Component</span>
                    <strong style={{ color: 'var(--brass-light)' }}>
                      {formatAED(vatResult.vat)}
                    </strong>
                  </div>
                  <div className="calc-row">
                    <span>Gross Invoice Total</span>
                    <strong style={{ color: 'var(--emerald-bright)' }}>
                      {formatAED(vatResult.gross)}
                    </strong>
                  </div>
                </>
              )}
            </div>

            <div>
              <div className="calc-bar" aria-hidden="true">
                <div
                  className="calc-bar-net"
                  style={{ width: `${Math.max(0, 100 - taxPctBar)}%` }}
                />
                <div className="calc-bar-tax" style={{ width: `${taxPctBar}%` }} />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 12,
                  fontSize: '0.75rem',
                  color: 'var(--text-light-muted)',
                }}
              >
                <Info size={14} />
                <span>
                  Illustrative estimate only. Consult our advisors for deductible
                  adjustments &amp; QFZP eligibility.
                </span>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 18 }}
                onClick={() =>
                  onOpenModal(
                    mode === 'ct'
                      ? `Corporate Tax Planning (Est. Profit: ${formatAED(profit)})`
                      : `UAE VAT Advisory (Amount: ${formatAED(vatAmount)})`
                  )
                }
              >
                Optimize This Tax Position
                <ArrowUpRight size={17} className="btn-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
