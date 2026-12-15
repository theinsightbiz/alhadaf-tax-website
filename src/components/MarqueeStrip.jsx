import React from 'react';
import { JURISDICTIONS } from '../data/siteData';

export default function MarqueeStrip() {
  const repeated = [...JURISDICTIONS, ...JURISDICTIONS];

  return (
    <div className="marquee-strip" aria-label="Supported UAE Authorities and Free Zones">
      <div className="marquee-track">
        {repeated.map((zone, idx) => (
          <div key={`${zone}-${idx}`} className="marquee-item">
            <span className="marquee-diamond" />
            <span>{zone}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
