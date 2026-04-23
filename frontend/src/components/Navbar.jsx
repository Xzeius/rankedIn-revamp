import React, { useState, useEffect } from 'react';

/**
 * Navbar – sticky Art Deco top navigation bar
 *
 * @param {string}   activePage     - 'home' | 'jobseeker' | 'recruiter'
 * @param {Function} onNavigate     - called with page id on link click
 */
export default function Navbar({ activePage, onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const links = [
    { id: 'home',      label: 'Home' },
    { id: 'jobseeker', label: 'Job Seeker' },
    { id: 'recruiter', label: 'Recruiter' },
  ];

  const handleNav = (id) => {
    onNavigate(id);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'navbar-blur' : 'bg-transparent'
      }`}
      style={{ borderBottom: scrolled ? '1px solid rgba(212,175,55,0.2)' : 'none' }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* ── Logo ── */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-3 group deco-focus"
          aria-label="RankdIn home"
        >
          {/* Diamond icon */}
          <div
            className="w-7 h-7 border-2 flex items-center justify-center transition-shadow duration-300
                       group-hover:shadow-gold"
            style={{ borderColor: 'var(--gold)', transform: 'rotate(45deg)' }}
          >
            <span
              className="text-xs font-bold"
              style={{ transform: 'rotate(-45deg)', color: 'var(--gold)', fontFamily: 'Marcellus, serif' }}
            >
              R
            </span>
          </div>
          <span
            className="text-xl tracking-deco uppercase"
            style={{ color: 'var(--champagne)', fontFamily: 'Marcellus, serif' }}
          >
            Rank<span style={{ color: 'var(--gold)' }}>dIn</span>
          </span>
        </button>

        {/* ── Desktop links ── */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {links.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => handleNav(id)}
                className="deco-focus text-xs tracking-widest uppercase transition-all duration-200"
                style={{
                  color: activePage === id ? 'var(--gold)' : 'var(--pewter)',
                  fontFamily: 'Josefin Sans, sans-serif',
                  fontWeight: activePage === id ? 700 : 400,
                  borderBottom: activePage === id ? '1px solid var(--gold)' : '1px solid transparent',
                  paddingBottom: '2px',
                }}
                onMouseEnter={(e) => {
                  if (activePage !== id) e.currentTarget.style.color = 'var(--champagne)';
                }}
                onMouseLeave={(e) => {
                  if (activePage !== id) e.currentTarget.style.color = 'var(--pewter)';
                }}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* ── CTA button ── */}
        <button
          onClick={() => handleNav('jobseeker')}
          className="hidden md:flex btn-outline text-xs px-6 h-9"
          style={{ height: '36px', paddingLeft: '20px', paddingRight: '20px' }}
        >
          Get Started
        </button>

        {/* ── Mobile hamburger ── */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 deco-focus"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block h-px w-5 transition-all duration-300"
              style={{
                background: 'var(--gold)',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translateY(6px)'
                  : i === 2 ? 'rotate(-45deg) translateY(-6px)'
                  : 'scaleX(0)'
                  : 'none',
              }}
            />
          ))}
        </button>
      </nav>

      {/* ── Mobile dropdown ── */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ background: 'rgba(10,10,10,0.97)', borderTop: '1px solid rgba(212,175,55,0.15)' }}
        >
          {links.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              className="text-left text-xs tracking-widest uppercase py-2 transition-colors deco-focus"
              style={{ color: activePage === id ? 'var(--gold)' : 'var(--pewter)' }}
            >
              {label}
            </button>
          ))}
          <button onClick={() => handleNav('jobseeker')} className="btn-gold mt-2">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
}
