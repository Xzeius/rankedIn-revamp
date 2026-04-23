import React from 'react';

/**
 * Footer – minimal Art Deco footer
 */
export default function Footer({ onNavigate }) {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(212,175,55,0.2)',
        background: 'var(--charcoal)',
      }}
    >
      {/* Gold top accent line */}
      <div
        className="h-px w-full"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center gap-8">

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-6 h-6 border flex items-center justify-center"
            style={{ borderColor: 'rgba(212,175,55,0.5)', transform: 'rotate(45deg)' }}
            aria-hidden="true"
          >
            <span
              className="text-[9px] font-bold"
              style={{ transform: 'rotate(-45deg)', color: 'var(--gold-dim)', fontFamily: 'Marcellus, serif' }}
            >
              R
            </span>
          </div>
          <span
            className="text-sm tracking-deco uppercase"
            style={{ fontFamily: 'Marcellus, serif', color: 'rgba(242,240,228,0.5)' }}
          >
            Rank<span style={{ color: 'rgba(212,175,55,0.6)' }}>dIn</span>
          </span>
        </div>

        {/* Divider with diamond */}
        <div className="flex items-center gap-3 w-full max-w-xs" aria-hidden="true">
          <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.15)' }} />
          <div
            className="w-1.5 h-1.5 border"
            style={{ borderColor: 'rgba(212,175,55,0.3)', transform: 'rotate(45deg)' }}
          />
          <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.15)' }} />
        </div>

        {/* Tagline */}
        <p
          className="text-xs tracking-widest uppercase text-center"
          style={{ color: 'var(--pewter)' }}
        >
          Built for smarter hiring
        </p>

        {/* Nav links */}
        <nav className="flex items-center gap-6">
          {[
            { id: 'home',      label: 'Home' },
            { id: 'jobseeker', label: 'Job Seeker' },
            { id: 'recruiter', label: 'Recruiter' },
          ].map(({ id, label }) => (
            <button
              key={id}
              onClick={() => { onNavigate(id); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-[11px] tracking-widest uppercase transition-colors duration-200 deco-focus"
              style={{ color: 'var(--pewter)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--pewter)'; }}
            >
              {label}
            </button>
          ))}
        </nav>

        {/* Copyright */}
        <p className="text-[10px]" style={{ color: 'rgba(136,136,136,0.4)' }}>
          © 2025 RankdIn. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
