import React from 'react';

const SLIDER_CONFIG = [
  { key: 'skills',         label: 'Skills Match',    shortLabel: 'Skills',   color: '#D4AF37', shadow: 'rgba(212,175,55,0.5)', fillLight: 'rgba(212,175,55,0.1)' },
  { key: 'projects',       label: 'Projects',        shortLabel: 'Projects', color: '#059669', shadow: 'rgba(5,150,105,0.5)',  fillLight: 'rgba(5,150,105,0.1)'  }, // Emerald
  { key: 'internships',    label: 'Internships',     shortLabel: 'Interns',  color: '#b91c1c', shadow: 'rgba(185,28,28,0.5)',  fillLight: 'rgba(185,28,28,0.1)'  }, // Ruby
  { key: 'cgpa',           label: 'Education (CGPA)', shortLabel: 'CGPA',    color: '#2563eb', shadow: 'rgba(37,99,235,0.5)',  fillLight: 'rgba(37,99,235,0.1)'  }, // Sapphire
  { key: 'certifications', label: 'Certifications',  shortLabel: 'Certs',    color: '#7c3aed', shadow: 'rgba(124,58,237,0.5)', fillLight: 'rgba(124,58,237,0.1)' }, // Amethyst
  { key: 'achievements',   label: 'Achievements',    shortLabel: 'Achieve',  color: '#d97706', shadow: 'rgba(217,119,6,0.5)',  fillLight: 'rgba(217,119,6,0.1)'  }, // Bronze
];

const PRESETS = [
  { label: 'Skills-First', vals: { skills:9, projects:5, internships:3, cgpa:3, certifications:3, achievements:3 } },
  { label: 'Experience',   vals: { skills:5, projects:5, internships:9, cgpa:3, certifications:3, achievements:5 } },
  { label: 'Academic',     vals: { skills:5, projects:5, internships:3, cgpa:9, certifications:5, achievements:5 } },
  { label: 'Balanced',     vals: { skills:5, projects:5, internships:5, cgpa:5, certifications:5, achievements:5 } },
];

export default function WeightSliders({ weights, onWeightChange }) {
  const total = SLIDER_CONFIG.reduce((sum, s) => sum + (weights[s.key] || 0), 0);
  const pct   = (key) => total === 0 ? 0 : Math.round(((weights[key] || 0) / total) * 100);

  return (
    <aside
      className="p-6 flex flex-col gap-6 h-fit sticky top-20 relative"
      style={{
        background: 'var(--charcoal)',
        border: '1px solid rgba(212,175,55,0.2)',
      }}
    >
      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-5 h-5 border-t border-l" style={{ borderColor: 'rgba(212,175,55,0.4)' }} aria-hidden="true" />
      <div className="absolute bottom-4 right-4 w-5 h-5 border-b border-r" style={{ borderColor: 'rgba(212,175,55,0.4)' }} aria-hidden="true" />

      {/* Header */}
      <div>
        <p className="text-[10px] tracking-widest uppercase mb-2 font-semibold" style={{ color: 'var(--gold)' }}>
          Ranking Priority
        </p>
        <h2
          className="text-xl uppercase"
          style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
        >
          Adjust Weights
        </h2>
        <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--pewter)' }}>
          Set 0–10 priority per factor. Rankings update instantly.
        </p>
      </div>

      {/* ── Gold divider ── */}
      <div className="h-px w-full" style={{ background: 'rgba(212,175,55,0.15)' }} aria-hidden="true" />

      {/* Sliders */}
      <div className="flex flex-col gap-5">
        {SLIDER_CONFIG.map(({ key, label, color, shadow, fillLight }) => {
          const pts = weights[key] ?? 5;
          const p   = pct(key);
          const fillPct = `${pts * 10}%`;

          return (
            <div key={key}>
              <div className="flex items-center justify-between mb-2">
                <span
                  className="text-xs tracking-wider uppercase"
                  style={{ color: 'var(--champagne)', fontFamily: 'Josefin Sans, sans-serif' }}
                >
                  {label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px]" style={{ color: 'var(--pewter)' }}>~{p}%</span>
                  <span
                    className="text-sm font-bold tabular-nums w-5 text-right"
                    style={{ color, fontFamily: 'Marcellus, serif' }}
                  >
                    {pts}
                  </span>
                </div>
              </div>

              <input
                type="range"
                min={0}
                max={10}
                step={1}
                value={pts}
                onChange={(e) => onWeightChange(key, parseInt(e.target.value))}
                className="slider-thumb w-full"
                style={{
                  '--thumb-color': color,
                  '--thumb-shadow': shadow,
                  background: `linear-gradient(to right, ${color} 0%, ${color} ${fillPct}, ${fillLight} ${fillPct}, ${fillLight} 100%)`,
                }}
                aria-label={`${label} priority: ${pts}`}
              />

              {/* Tick marks */}
              <div className="flex justify-between px-0.5 mt-1">
                {Array.from({ length: 11 }, (_, v) => (
                  <span
                    key={v}
                    className="text-[8px] leading-none"
                    style={{ color: v <= pts ? shadow : fillLight }}
                  >|</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Gold divider ── */}
      <div className="h-px w-full" style={{ background: 'rgba(212,175,55,0.15)' }} aria-hidden="true" />

      {/* Contribution bar */}
      <div>
        <p className="text-[10px] tracking-widest uppercase mb-2" style={{ color: 'var(--pewter)' }}>
          Effective Contribution
        </p>
        <div className="flex h-1.5 w-full overflow-hidden" style={{ background: 'rgba(212,175,55,0.08)' }}>
          {SLIDER_CONFIG.map(({ key, color }) => {
            const p = pct(key);
            return p > 0 ? (
              <div
                key={key}
                style={{
                  width: `${p}%`,
                  background: color,
                  transition: 'width 0.3s ease',
                }}
              />
            ) : null;
          })}
        </div>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2">
          {SLIDER_CONFIG.map(({ key, shortLabel, color }) => {
            const p = pct(key);
            return p > 0 ? (
              <span key={key} className="flex items-center gap-1 text-[9px]" style={{ color: 'var(--pewter)' }}>
                <span
                  className="w-1.5 h-1.5 inline-block"
                  style={{ background: color }}
                />
                {shortLabel} {p}%
              </span>
            ) : null;
          })}
        </div>
      </div>

      {/* Quick presets */}
      <div>
        <p className="text-[10px] tracking-widest uppercase mb-3" style={{ color: 'var(--pewter)' }}>
          Quick Presets
        </p>
        <div className="grid grid-cols-2 gap-2">
          {PRESETS.map(({ label, vals }) => (
            <button
              key={label}
              onClick={() => Object.entries(vals).forEach(([k, v]) => onWeightChange(k, v))}
              className="text-[10px] tracking-wider uppercase py-2 px-2 transition-all duration-200 deco-focus"
              style={{
                border: '1px solid rgba(212,175,55,0.2)',
                color:  'rgba(212,175,55,0.6)',
                background: 'transparent',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(212,175,55,0.08)'; e.currentTarget.style.color = 'var(--gold)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(212,175,55,0.6)'; }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
