import React from 'react';

// ── Decorative diamond ────────────────────────────────────────────────────────
function Diamond({ size = 6 }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block w-${size} h-${size} border border-gold opacity-40`}
      style={{ transform: 'rotate(45deg)', borderColor: 'var(--gold)' }}
    />
  );
}

// ── Section heading with flanking lines ──────────────────────────────────────
function DecoHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center mb-16 flex flex-col items-center gap-4">
      <div className="deco-eyebrow">{eyebrow}</div>
      <h2
        className="text-4xl md:text-5xl uppercase"
        style={{
          fontFamily: 'Marcellus, serif',
          color: 'var(--champagne)',
          letterSpacing: '0.08em',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-pewter max-w-xl text-sm leading-relaxed" style={{ color: 'var(--pewter)' }}>
          {subtitle}
        </p>
      )}
      {/* Gold decorative line */}
      <div className="flex items-center gap-3 mt-2" aria-hidden="true">
        <div className="h-px w-16 bg-gold opacity-40" style={{ background: 'var(--gold)' }} />
        <div
          className="w-2 h-2 border border-gold opacity-60"
          style={{ transform: 'rotate(45deg)', borderColor: 'var(--gold)' }}
        />
        <div className="h-px w-16 bg-gold opacity-40" style={{ background: 'var(--gold)' }} />
      </div>
    </div>
  );
}

// ── How It Works step ────────────────────────────────────────────────────────
const ROMAN = ['I', 'II', 'III'];

function Step({ index, title, description }) {
  return (
    <div className="deco-card p-8 flex flex-col gap-4">
      <div className="deco-step-num">{ROMAN[index]}</div>
      <div
        className="text-xs tracking-widest uppercase font-semibold"
        style={{ color: 'var(--gold)', fontFamily: 'Josefin Sans, sans-serif' }}
      >
        {title}
      </div>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--pewter)' }}>
        {description}
      </p>
    </div>
  );
}

// ── Main Landing Page ─────────────────────────────────────────────────────────
export default function LandingPage({ onNavigate }) {
  return (
    <div className="animate-fade-in">

      {/* ══════════════════════════════════════════════════════
          HERO SECTION
      ══════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">

        {/* Sunburst radial glow */}
        <div className="sunburst absolute inset-0" aria-hidden="true" />

        {/* Vertical rule lines */}
        <div
          className="absolute left-1/4 top-0 bottom-0 w-px opacity-10"
          style={{ background: 'var(--gold)' }}
          aria-hidden="true"
        />
        <div
          className="absolute right-1/4 top-0 bottom-0 w-px opacity-10"
          style={{ background: 'var(--gold)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-8">

          {/* Eyebrow */}
          <div className="deco-eyebrow animate-slide-up">
            Est. 2025 · AI-Powered Platform
          </div>

          {/* Main headline */}
          <h1
            className="text-5xl md:text-7xl uppercase leading-tight animate-slide-up"
            style={{
              fontFamily: 'Marcellus, serif',
              color: 'var(--champagne)',
              letterSpacing: '0.06em',
              animationDelay: '0.1s',
            }}
          >
            AI-Powered<br />
            <span style={{ color: 'var(--gold)' }}>Resume</span> &amp;{' '}
            <span style={{ color: 'var(--gold)' }}>Hiring</span><br />
            Platform
          </h1>

          {/* Decorative diamond row */}
          <div
            className="flex items-center gap-4 my-2 animate-slide-up"
            style={{ animationDelay: '0.2s' }}
            aria-hidden="true"
          >
            <div className="h-px flex-1 max-w-24 opacity-30" style={{ background: 'var(--gold)' }} />
            <div className="w-2 h-2 border border-gold" style={{ transform: 'rotate(45deg)', borderColor: 'var(--gold)' }} />
            <div className="h-px flex-1 max-w-24 opacity-30" style={{ background: 'var(--gold)' }} />
          </div>

          {/* Subtitle */}
          <p
            className="text-base md:text-lg max-w-xl leading-relaxed animate-slide-up"
            style={{ color: 'var(--pewter)', animationDelay: '0.25s' }}
          >
            Tailored resumes for job seekers. Smart ranking for recruiters.<br />
            Built for the people who take hiring seriously.
          </p>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row items-center gap-4 mt-4 animate-slide-up"
            style={{ animationDelay: '0.35s' }}
          >
            <button
              onClick={() => onNavigate('jobseeker')}
              className="btn-gold"
            >
              Get Started as Job Seeker
            </button>
            <button
              onClick={() => onNavigate('recruiter')}
              className="btn-outline"
            >
              Go to Recruiter Dashboard
            </button>
          </div>

          {/* Scroll hint */}
          <div
            className="flex flex-col items-center gap-2 mt-12 opacity-40 animate-slide-up"
            style={{ animationDelay: '0.5s' }}
            aria-hidden="true"
          >
            <div
              className="w-px h-12"
              style={{ background: 'linear-gradient(to bottom, var(--gold), transparent)' }}
            />
            <span className="text-[10px] tracking-widest uppercase" style={{ color: 'var(--gold)' }}>
              Scroll
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          HOW IT WORKS
      ══════════════════════════════════════════════════════ */}
      <section className="py-32 px-6" style={{ background: 'rgba(20,20,20,0.5)' }}>
        <div className="max-w-5xl mx-auto">
          <DecoHeading
            eyebrow="The Process"
            title="How It Works"
            subtitle="Three precise steps from raw resume to ranked candidate — powered by AI."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Step
              index={0}
              title="Add Your Details"
              description="Enter your profile — skills, projects, internships, and CGPA. Upload your master resume or type it in. The system becomes your foundation."
            />
            <Step
              index={1}
              title="Provide a Job Description"
              description="Paste the job description you are targeting. Our AI reads every requirement, maps it to your experience, and finds your strongest alignment."
            />
            <Step
              index={2}
              title="Get Ranked or Get Hired"
              description="Job seekers receive a tailored PDF resume optimised for that specific role. Recruiters see candidates ranked in real-time by custom priority weights."
            />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          TWO PATHS CTA
      ══════════════════════════════════════════════════════ */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <DecoHeading
            eyebrow="Choose Your Path"
            title="Built for Both Sides"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Job Seeker card */}
            <div className="deco-card p-10 flex flex-col gap-6">
              <div
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: 'var(--gold)' }}
              >
                For Candidates
              </div>
              <h3
                className="text-3xl uppercase"
                style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
              >
                Job Seeker
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  'AI tailors your resume to each job',
                  'Highlights the skills that matter most',
                  'Auto-submits your profile to recruiters',
                  'Download a polished PDF instantly',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm" style={{ color: 'var(--pewter)' }}>
                    <span style={{ color: 'var(--gold)', marginTop: '2px' }}>◆</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('jobseeker')}
                className="btn-gold mt-2 self-start"
              >
                Generate My Resume
              </button>
            </div>

            {/* Recruiter card */}
            <div className="deco-card p-10 flex flex-col gap-6">
              <div
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: 'var(--gold)' }}
              >
                For Recruiters
              </div>
              <h3
                className="text-3xl uppercase"
                style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
              >
                Recruiter
              </h3>
              <ul className="flex flex-col gap-3">
                {[
                  'Adjust priority weights with live sliders',
                  'Ranking updates in real-time',
                  'See full score breakdowns per candidate',
                  'Filter by skills, CGPA, experience',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm" style={{ color: 'var(--pewter)' }}>
                    <span style={{ color: 'var(--gold)', marginTop: '2px' }}>◆</span>
                    {item}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => onNavigate('recruiter')}
                className="btn-outline mt-2 self-start"
              >
                Open Dashboard
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
