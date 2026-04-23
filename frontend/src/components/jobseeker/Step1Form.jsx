import React, { useState } from 'react';

// ── Label ────────────────────────────────────────────────────────────────────
function DecoLabel({ children, required }) {
  return (
    <label
      className="block text-[11px] tracking-widest uppercase mb-2 font-semibold"
      style={{ color: 'var(--gold)', fontFamily: 'Josefin Sans, sans-serif' }}
    >
      {children} {required && <span style={{ color: 'var(--gold)' }}>*</span>}
    </label>
  );
}

// ── Text input ────────────────────────────────────────────────────────────────
function DecoInput({ id, type = 'text', value, onChange, placeholder, required, step }) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      required={required}
      step={step}
      className="deco-input deco-focus"
    />
  );
}

// ── Section divider ────────────────────────────────────────────────────────────
function SectionDivider({ icon, label }) {
  return (
    <div className="flex items-center gap-4 mt-6 mb-2">
      <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.2)' }} aria-hidden="true" />
      <div className="flex items-center gap-2">
        <span className="text-base" aria-hidden="true">{icon}</span>
        <span
          className="text-[11px] tracking-widest uppercase font-semibold"
          style={{ color: 'var(--gold)', fontFamily: 'Josefin Sans, sans-serif' }}
        >
          {label}
        </span>
      </div>
      <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.2)' }} aria-hidden="true" />
    </div>
  );
}

// ── Skills tag input ──────────────────────────────────────────────────────────
function SkillsInput({ skills, setSkills }) {
  const [input, setInput] = useState('');

  const add = () => {
    const t = input.trim();
    if (t && !skills.includes(t)) setSkills([...skills, t]);
    setInput('');
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add(); }
  };

  return (
    <div>
      <DecoLabel required>Skills</DecoLabel>
      {/* Tag display + input row */}
      <div
        className="flex flex-wrap gap-2 p-3 min-h-[54px] transition-all duration-200"
        style={{
          borderBottom: '2px solid rgba(212,175,55,0.4)',
          background: 'rgba(212,175,55,0.02)',
        }}
      >
        {skills.map((s) => (
          <span
            key={s}
            className="flex items-center gap-1 text-xs px-3 py-1"
            style={{
              border: '1px solid rgba(212,175,55,0.4)',
              color: 'var(--gold)',
              background: 'rgba(212,175,55,0.07)',
            }}
          >
            {s}
            <button
              type="button"
              onClick={() => setSkills(skills.filter((x) => x !== s))}
              style={{ color: 'rgba(212,175,55,0.6)', marginLeft: '4px' }}
              aria-label={`Remove ${s}`}
            >×</button>
          </span>
        ))}
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          onBlur={add}
          placeholder={skills.length === 0 ? 'Type a skill, press Enter…' : ''}
          className="flex-1 min-w-[140px] bg-transparent text-sm outline-none py-0.5 deco-focus"
          style={{ color: 'var(--champagne)' }}
        />
      </div>
      <p className="text-[10px] mt-1" style={{ color: 'var(--pewter)' }}>
        Press Enter or comma after each skill
      </p>
    </div>
  );
}

// ── Projects dynamic list ─────────────────────────────────────────────────────
function ProjectsInput({ projects, setProjects }) {
  const add = () => setProjects([...projects, { title: '', description: '', techStack: '' }]);

  const update = (i, field, val) =>
    setProjects(projects.map((p, idx) => (idx === i ? { ...p, [field]: val } : p)));

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <DecoLabel>Projects</DecoLabel>
        <button
          type="button"
          onClick={add}
          className="text-[11px] tracking-widest uppercase deco-focus transition-colors"
          style={{ color: 'var(--gold)', borderBottom: '1px solid rgba(212,175,55,0.3)', paddingBottom: '1px' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--gold-light)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--gold)'; }}
        >
          + Add Project
        </button>
      </div>

      {projects.length === 0 && (
        <p className="text-xs italic" style={{ color: 'rgba(136,136,136,0.5)' }}>
          No projects yet — click "+ Add Project"
        </p>
      )}

      {projects.map((p, i) => (
        <div
          key={i}
          className="mb-4 p-5 relative"
          style={{ border: '1px solid rgba(212,175,55,0.15)', background: 'rgba(212,175,55,0.02)' }}
        >
          <div className="flex justify-between items-center mb-4">
            <span className="text-[11px] tracking-widest uppercase" style={{ color: 'rgba(212,175,55,0.6)' }}>
              Project {i + 1}
            </span>
            <button
              type="button"
              onClick={() => setProjects(projects.filter((_, idx) => idx !== i))}
              className="text-[10px] tracking-widest uppercase"
              style={{ color: 'rgba(212,175,55,0.4)' }}
              onMouseEnter={(e) => { e.currentTarget.style.color = 'rgba(255,80,80,0.7)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(212,175,55,0.4)'; }}
            >
              Remove
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {[
              { field: 'title',       placeholder: 'Project title',              label: 'Title' },
              { field: 'description', placeholder: 'What it does and your role', label: 'Description' },
              { field: 'techStack',   placeholder: 'React, Node.js, PostgreSQL', label: 'Tech Stack' },
            ].map(({ field, placeholder, label }) => (
              <div key={field}>
                <label className="block text-[10px] tracking-wider uppercase mb-1.5" style={{ color: 'rgba(212,175,55,0.5)' }}>
                  {label}
                </label>
                <input
                  value={p[field]}
                  onChange={(e) => update(i, field, e.target.value)}
                  placeholder={placeholder}
                  className="deco-input text-sm deco-focus"
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Form ─────────────────────────────────────────────────────────────────
export default function Step1Form({ onSubmit, isLoading }) {
  const [form, setForm] = useState({
    name: '', email: '',
    cgpa: '', experienceMonths: '',
    internships: '', certifications: '', achievements: '',
    jobDescription: '', masterResumeText: '',
  });
  const [skills, setSkills]     = useState([]);
  const [projects, setProjects] = useState([]);

  const set = (key) => (val) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (skills.length === 0) { alert('Please add at least one skill.'); return; }
    if (!form.jobDescription.trim()) { alert('Please paste the job description.'); return; }

    onSubmit({
      name:             form.name,
      email:            form.email,
      skills,
      projects,
      internships:      Number(form.internships)    || 0,
      certifications:   Number(form.certifications) || 0,
      achievements:     Number(form.achievements)   || 0,
      cgpa:             Number(form.cgpa)            || 0,
      experienceMonths: Number(form.experienceMonths) || 0,
      jobDescription:   form.jobDescription,
      masterResumeText: form.masterResumeText || '',
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">

      {/* ── Personal ── */}
      <SectionDivider icon="◈" label="Personal Information" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <DecoLabel required>Full Name</DecoLabel>
          <DecoInput id="name" value={form.name} onChange={set('name')}
            placeholder="Alice Johnson" required />
        </div>
        <div>
          <DecoLabel required>Email</DecoLabel>
          <DecoInput id="email" type="email" value={form.email} onChange={set('email')}
            placeholder="alice@example.com" required />
        </div>
      </div>

      {/* ── Skills ── */}
      <SectionDivider icon="◈" label="Skills" />
      <SkillsInput skills={skills} setSkills={setSkills} />

      {/* ── Projects ── */}
      <SectionDivider icon="◈" label="Projects" />
      <ProjectsInput projects={projects} setProjects={setProjects} />

      {/* ── Metrics ── */}
      <SectionDivider icon="◈" label="Metrics" />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
        {[
          { key: 'cgpa',             label: 'CGPA (0–10)',          type: 'number', placeholder: '8.5', step: '0.01' },
          { key: 'experienceMonths', label: 'Experience (months)',  type: 'number', placeholder: '6'   },
          { key: 'internships',      label: 'Internships',          type: 'number', placeholder: '2'   },
          { key: 'certifications',   label: 'Certifications',       type: 'number', placeholder: '3'   },
          { key: 'achievements',     label: 'Achievements',         type: 'number', placeholder: '4'   },
        ].map(({ key, label, type, placeholder, step }) => (
          <div key={key}>
            <DecoLabel>{label}</DecoLabel>
            <DecoInput id={key} type={type} value={form[key]} onChange={set(key)}
              placeholder={placeholder} step={step} />
          </div>
        ))}
      </div>

      {/* ── Master Resume ── */}
      <SectionDivider icon="◈" label="Master Resume (Optional)" />
      <div>
        <DecoLabel>Full Resume Text</DecoLabel>
        <textarea
          rows={5}
          value={form.masterResumeText}
          onChange={(e) => set('masterResumeText')(e.target.value)}
          placeholder="Paste your full resume text. The AI uses it as a foundation for tailoring."
          className="deco-textarea deco-focus w-full"
        />
      </div>

      {/* ── Job Description ── */}
      <SectionDivider icon="◈" label="Job Description" />
      <div>
        <DecoLabel required>Paste Job Description</DecoLabel>
        <textarea
          rows={7}
          value={form.jobDescription}
          onChange={(e) => set('jobDescription')(e.target.value)}
          placeholder="Paste the complete job description here. The AI maps your experience to every requirement."
          required
          className="deco-textarea deco-focus w-full"
        />
      </div>

      {/* ── Submit ── */}
      <button
        type="submit"
        disabled={isLoading}
        className="btn-gold w-full mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ height: '52px', fontSize: '0.75rem', letterSpacing: '0.2em' }}
      >
        {isLoading ? (
          <span className="flex items-center gap-3">
            <span className="w-4 h-4 border-2 border-obsidian border-t-transparent rounded-full animate-spin" />
            Generating Tailored Resume…
          </span>
        ) : (
          '✦ Generate Tailored Resume'
        )}
      </button>
    </form>
  );
}
