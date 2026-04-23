import React from 'react';

// ── Stat tile ─────────────────────────────────────────────────────────────────
function StatTile({ label, value, unit = '' }) {
  return (
    <div
      className="flex flex-col items-center gap-1 p-4"
      style={{ border: '1px solid rgba(212,175,55,0.15)', background: 'rgba(212,175,55,0.03)' }}
    >
      <span
        className="text-2xl font-bold"
        style={{ color: 'var(--gold)', fontFamily: 'Marcellus, serif' }}
      >
        {value}{unit}
      </span>
      <span
        className="text-[10px] tracking-widest uppercase text-center"
        style={{ color: 'var(--pewter)' }}
      >
        {label}
      </span>
    </div>
  );
}

// ── Main Result Screen ─────────────────────────────────────────────────────────
export default function Step2Result({ name, resumeUrl, features, onReset }) {
  const isMock = resumeUrl && resumeUrl.includes('mock-resume');

  const stats = features ? [
    { label: 'Skills Match',   value: ((features.skillsSimilarity ?? 0) * 100).toFixed(0), unit: '%' },
    { label: 'Projects',       value: features.projectsCount     ?? 0 },
    { label: 'Project Score',  value: (features.projectScore ?? 0).toFixed(1), unit: '/10' },
    { label: 'Internships',    value: features.internshipsCount  ?? 0 },
    { label: 'CGPA',           value: (features.cgpa ?? 0).toFixed(2) },
    { label: 'Certifications', value: features.certificationsCount ?? 0 },
    { label: 'Achievements',   value: features.achievementsCount   ?? 0 },
    { label: 'Experience',     value: features.experienceMonths    ?? 0, unit: ' mo' },
  ] : [];

  return (
    <div className="flex flex-col gap-8 animate-fade-in">

      {/* ── Success banner ── */}
      <div
        className="p-8 flex flex-col items-center gap-4 text-center relative"
        style={{ border: '1px solid rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.04)' }}
      >
        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2" style={{ borderColor: 'rgba(212,175,55,0.5)' }} aria-hidden="true" />
        <div className="absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2" style={{ borderColor: 'rgba(212,175,55,0.5)' }} aria-hidden="true" />

        <div
          className="w-14 h-14 flex items-center justify-center text-2xl"
          style={{ border: '2px solid rgba(212,175,55,0.4)', background: 'rgba(212,175,55,0.08)' }}
        >
          ✓
        </div>
        <h3
          className="text-2xl uppercase"
          style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.1em' }}
        >
          Resume Generated
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--pewter)' }}>
          Your tailored resume is ready. Your profile has been submitted to the recruiter pool.
        </p>

        {isMock && (
          <p
            className="text-xs px-4 py-2"
            style={{
              color: 'rgba(212,175,55,0.8)',
              border: '1px solid rgba(212,175,55,0.2)',
              background: 'rgba(212,175,55,0.05)',
            }}
          >
            Mock mode — set <code style={{ fontFamily: 'monospace' }}>N8N_WEBHOOK_URL</code> in{' '}
            <code style={{ fontFamily: 'monospace' }}>backend/.env</code> for real PDF generation.
          </p>
        )}
      </div>

      {/* ── Download button ── */}
      {resumeUrl && (
        <a
          href={resumeUrl}
          target="_blank"
          rel="noreferrer"
          className="btn-gold w-full flex items-center justify-center gap-2"
          style={{ height: '52px', fontSize: '0.75rem', letterSpacing: '0.2em' }}
        >
          ⬇ Download Tailored Resume
        </a>
      )}

      {/* ── Feature stats ── */}
      {features && (
        <div>
          <div
            className="text-[11px] tracking-widest uppercase mb-4 font-semibold"
            style={{ color: 'var(--gold)' }}
          >
            ◈ Extracted Profile — {name}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {stats.map(({ label, value, unit }) => (
              <StatTile key={label} label={label} value={value} unit={unit} />
            ))}
          </div>

          {/* Skills */}
          {features.skills && features.skills.length > 0 && (
            <div className="mt-5">
              <p className="text-[10px] tracking-widest uppercase mb-3" style={{ color: 'rgba(212,175,55,0.5)' }}>
                Matched Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {features.skills.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-3 py-1"
                    style={{
                      border: '1px solid rgba(212,175,55,0.3)',
                      color: 'var(--gold)',
                      background: 'rgba(212,175,55,0.05)',
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ── Actions ── */}
      <div className="flex gap-4">
        <button
          onClick={onReset}
          className="btn-outline flex-1"
          style={{ height: '44px', fontSize: '0.7rem' }}
        >
          ← Submit Another
        </button>
      </div>
    </div>
  );
}
