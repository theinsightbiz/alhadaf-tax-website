import React, { useEffect, useState } from 'react';
import { COMPANY } from '../data/siteData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDone(true);
            if (onComplete) onComplete();
          }, 180);
          return 100;
        }
        return prev + 5;
      });
    }, 28);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} aria-hidden={done}>
      <div className="preloader-monogram">
        <img
          src="/logo.png"
          alt={COMPANY.legalName}
          className="preloader-logo-img"
        />
      </div>
      <div className="preloader-brand">{COMPANY.name}</div>
      <div className="preloader-bar-wrap">
        <div className="preloader-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="preloader-count">{String(progress).padStart(3, '0')}%</div>
    </div>
  );
}
