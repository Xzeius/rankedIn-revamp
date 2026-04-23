import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

// ── Rank numerals ──────────────────────────────────────────────────────────────
const RANK_ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

// ── Stat bar row ───────────────────────────────────────────────────────────────
function StatBar({ label, value, max = 10 }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="tracking-wider uppercase" style={{ color: 'var(--pewter)', fontSize: '10px' }}>{label}</span>
        <span className="font-semibold tabular-nums" style={{ color: 'var(--gold)' }}>{value.toFixed ? value.toFixed(1) : value}</span>
      </div>
      <div className="h-px w-full" style={{ background: 'rgba(212,175,55,0.1)' }}>
        <div
          className="h-px transition-all duration-500"
          style={{ width: `${pct}%`, background: 'var(--gold)', boxShadow: '0 0 4px rgba(212,175,55,0.5)' }}
        />
      </div>
    </div>
  );
}

/**
 * CandidateCard – Art Deco styled candidate row
 */
export default function CandidateCard({ candidate, isTopRank }) {
  const [expanded, setExpanded] = useState(false);
  const { rank, name, email, resumeUrl, score, breakdown = {}, features = {} } = candidate;

  const displayScore = Math.min(Math.round(score), 100);
  const isTop3       = rank <= 3;

  // Gold shades for top 3
  const rankGold = {
    1: { border: 'rgba(212,175,55,0.7)',  bg: 'rgba(212,175,55,0.08)', glow: '0 0 20px rgba(212,175,55,0.2)' },
    2: { border: 'rgba(192,192,192,0.5)', bg: 'rgba(192,192,192,0.04)', glow: 'none' },
    3: { border: 'rgba(176,141,87,0.4)',  bg: 'rgba(176,141,87,0.04)', glow: 'none' },
  };
  const rankStyle = rankGold[rank] || { border: 'rgba(212,175,55,0.15)', bg: 'transparent', glow: 'none' };

  return (
    <div
      className="candidate-item relative transition-all duration-300 cursor-pointer"
      style={{
        border:      `1px solid ${rankStyle.border}`,
        background:  rankStyle.bg,
        boxShadow:   expanded ? '0 0 20px rgba(212,175,55,0.12)' : rankStyle.glow,
      }}
      onClick={() => setExpanded((p) => !p)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setExpanded((p) => !p)}
      aria-expanded={expanded}
    >
      {/* Corner decorations for top rank */}
      {isTopRank && (
        <>
          <div className="absolute top-3 left-3 w-4 h-4 border-t border-l" style={{ borderColor: 'var(--gold)' }} aria-hidden="true" />
          <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r" style={{ borderColor: 'var(--gold)' }} aria-hidden="true" />
        </>
      )}

      <div className="p-4">
        {/* ── Main row ── */}
        <div className="flex items-center gap-4">

          {/* Rank — rotated diamond or number */}
          <div
            className="flex-shrink-0 w-10 h-10 flex items-center justify-center"
            style={{
              border: `1px solid ${isTop3 ? 'rgba(212,175,55,0.6)' : 'rgba(212,175,55,0.2)'}`,
              background: isTop3 ? 'rgba(212,175,55,0.08)' : 'transparent',
            }}
          >
            <span
              style={{
                fontFamily: 'Marcellus, serif',
                color: isTop3 ? 'var(--gold)' : 'var(--pewter)',
                fontSize: rank <= 3 ? '14px' : '12px',
              }}
            >
              {rank <= 10 ? RANK_ROMAN[rank - 1] : rank}
            </span>
          </div>

          {/* Name + email */}
          <div className="flex-1 min-w-0">
            <p
              className="font-semibold truncate"
              style={{ color: 'var(--champagne)', fontFamily: 'Josefin Sans', letterSpacing: '0.05em' }}
            >
              {name}
            </p>
            <p className="text-xs truncate mt-0.5" style={{ color: 'var(--pewter)' }}>{email}</p>
          </div>

          {/* Score */}
          <div className="flex-shrink-0 text-right">
            <span
              className="text-2xl font-bold tabular-nums"
              style={{ color: 'var(--gold)', fontFamily: 'Marcellus, serif' }}
            >
              {displayScore}
            </span>
            <p className="text-[10px] tracking-widest uppercase mt-0.5" style={{ color: 'var(--pewter)' }}>
              Score
            </p>
          </div>

          {/* Resume link */}
          {resumeUrl && (
            <a
              href={resumeUrl.startsWith('http') ? resumeUrl : `${API_URL}${resumeUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex-shrink-0 text-[10px] tracking-widest uppercase px-3 py-1.5 transition-all duration-200 deco-focus"
              style={{
                border: '1px solid rgba(212,175,55,0.25)',
                color:  'rgba(212,175,55,0.7)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)'; e.currentTarget.style.borderColor = 'rgba(212,175,55,0.6)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(212,175,55,0.7)'; e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)'; }}
              aria-label="Download resume"
            >
              PDF
            </a>
          )}

          {/* Expand chevron */}
          <span
            className="transition-transform duration-200 text-xs"
            style={{ color: 'rgba(212,175,55,0.4)', transform: expanded ? 'rotate(180deg)' : 'none' }}
            aria-hidden="true"
          >
            ▾
          </span>
        </div>

        {/* ── Quick stats ── */}
        <div className="flex gap-4 mt-3 flex-wrap">
          {[
            { label: 'CGPA',    value: features.cgpa?.toFixed(1) ?? '—'         },
            { label: 'Projects', value: features.projectsCount ?? 0              },
            { label: 'Interns', value: features.internshipsCount ?? 0            },
            { label: 'Certs',   value: features.certificationsCount ?? 0         },
          ].map(({ label, value }) => (
            <span key={label} className="text-[11px]">
              <span className="tracking-widest uppercase" style={{ color: 'rgba(212,175,55,0.4)', fontSize: '9px' }}>{label} </span>
              <span style={{ color: 'var(--pewter)' }}>{value}</span>
            </span>
          ))}
        </div>

        {/* ── Skill tags (preview) ── */}
        {features.skills && features.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {features.skills.slice(0, expanded ? features.skills.length : 4).map((skill) => (
              <span
                key={skill}
                className="text-[10px] px-2 py-0.5 tracking-wide"
                style={{
                  border: '1px solid rgba(212,175,55,0.2)',
                  color:  'rgba(212,175,55,0.7)',
                  background: 'rgba(212,175,55,0.04)',
                }}
              >
                {skill}
              </span>
            ))}
            {!expanded && features.skills.length > 4 && (
              <span className="text-[10px] py-0.5 px-1" style={{ color: 'var(--pewter)' }}>
                +{features.skills.length - 4}
              </span>
            )}
          </div>
        )}

        {/* ── Expanded breakdown ── */}
        {expanded && (
          <div className="mt-5 pt-5" style={{ borderTop: '1px solid rgba(212,175,55,0.12)' }}>
            <p className="text-[10px] tracking-widest uppercase mb-4" style={{ color: 'rgba(212,175,55,0.5)' }}>
              Score Breakdown
            </p>
            <div className="grid grid-cols-1 gap-3">
              <StatBar label="Skills Match"   value={breakdown.skillsScore      ?? 0} />
              <StatBar label="Projects"       value={breakdown.projectsScore    ?? 0} />
              <StatBar label="Internships"    value={breakdown.internshipsScore ?? 0} />
              <StatBar label="CGPA"           value={breakdown.cgpaScore        ?? 0} />
              <StatBar label="Certifications" value={breakdown.certScore        ?? 0} />
              <StatBar label="Achievements"   value={breakdown.achieveScore     ?? 0} />
            </div>

            {features.experienceMonths > 0 && (
              <p className="text-xs mt-4" style={{ color: 'var(--pewter)' }}>
                Experience — {features.experienceMonths} months ({Math.floor(features.experienceMonths / 12)}y {features.experienceMonths % 12}m)
              </p>
            )}

            {resumeUrl && (
              <a
                href={resumeUrl.startsWith('http') ? resumeUrl : `${API_URL}${resumeUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-2 mt-4 text-[11px] tracking-widest uppercase transition-colors deco-focus"
                style={{ color: 'rgba(212,175,55,0.6)', borderBottom: '1px solid rgba(212,175,55,0.3)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(212,175,55,0.6)'; }}
              >
                Download Full Resume PDF →
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
