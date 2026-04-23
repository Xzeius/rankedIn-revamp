import React, { useState } from 'react';
import Step1Form from '../components/jobseeker/Step1Form';
import Step2Result from '../components/jobseeker/Step2Result';
import { submitToN8n, saveCandidate } from '../api/jobseeker';

// ── Step indicator ─────────────────────────────────────────────────────────────
function StepIndicator({ step }) {
  const steps = [
    { num: 1, label: 'Your Details' },
    { num: 2, label: 'Tailored Resume' },
  ];

  return (
    <div className="flex items-center gap-4 mb-10">
      {steps.map(({ num, label }, i) => (
        <React.Fragment key={num}>
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center text-sm font-semibold transition-all duration-300"
              style={{
                border: `2px solid ${step >= num ? 'var(--gold)' : 'rgba(212,175,55,0.25)'}`,
                color:  step >= num ? 'var(--gold)' : 'var(--pewter)',
                background: step > num ? 'rgba(212,175,55,0.1)' : 'transparent',
                fontFamily: 'Marcellus, serif',
              }}
            >
              {step > num ? '✓' : num}
            </div>
            <span
              className="text-xs tracking-widest uppercase font-semibold"
              style={{ color: step >= num ? 'var(--champagne)' : 'var(--pewter)' }}
            >
              {label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className="flex-1 h-px transition-all duration-500"
              style={{ background: step > 1 ? 'rgba(212,175,55,0.5)' : 'rgba(212,175,55,0.15)' }}
              aria-hidden="true"
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

// ── Error banner ───────────────────────────────────────────────────────────────
function ErrorBanner({ message, onDismiss }) {
  return (
    <div
      className="flex items-start justify-between gap-4 p-4 mb-6"
      style={{
        border: '1px solid rgba(239,68,68,0.3)',
        background: 'rgba(239,68,68,0.05)',
      }}
    >
      <div>
        <p className="text-sm font-semibold" style={{ color: 'rgba(239,68,68,0.9)' }}>
          Something went wrong
        </p>
        <p className="text-xs mt-1" style={{ color: 'rgba(239,68,68,0.6)' }}>{message}</p>
      </div>
      <button
        onClick={onDismiss}
        className="text-lg leading-none"
        style={{ color: 'rgba(239,68,68,0.5)' }}
      >
        ×
      </button>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function JobSeekerPage() {
  const [step, setStep]         = useState(1);
  const [isLoading, setLoading] = useState(false);
  const [error, setError]       = useState(null);
  const [result, setResult]     = useState({ name: '', resumeUrl: '', features: null });

  const handleFormSubmit = async (formData) => {
    setLoading(true);
    setError(null);
    try {
      const { resumeUrl, extractedFeatures } = await submitToN8n(formData);
      await saveCandidate(formData.name, formData.email, resumeUrl, extractedFeatures);
      setResult({ name: formData.name, resumeUrl, features: extractedFeatures });
      setStep(2);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setResult({ name: '', resumeUrl: '', features: null });
    setError(null);
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-2xl mx-auto">

        {/* ── Page heading ── */}
        <div className="text-center mb-12">
          <div className="deco-eyebrow justify-center mb-4">Job Seeker Portal</div>
          <h1
            className="text-4xl md:text-5xl uppercase"
            style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
          >
            Generate Your<br />
            <span style={{ color: 'var(--gold)' }}>Tailored Resume</span>
          </h1>
          <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--pewter)' }}>
            Fill in your details and paste a job description.<br />
            Our AI will tailor your resume and submit you to the recruiter pool.
          </p>
          {/* Gold line divider */}
          <div className="flex items-center gap-3 mt-6 justify-center" aria-hidden="true">
            <div className="h-px w-12" style={{ background: 'rgba(212,175,55,0.4)' }} />
            <div className="w-1.5 h-1.5 border" style={{ borderColor: 'rgba(212,175,55,0.5)', transform: 'rotate(45deg)' }} />
            <div className="h-px w-12" style={{ background: 'rgba(212,175,55,0.4)' }} />
          </div>
        </div>

        {/* ── Step indicator ── */}
        <StepIndicator step={step} />

        {/* ── Error ── */}
        {error && <ErrorBanner message={error} onDismiss={() => setError(null)} />}

        {/* ── Content card ── */}
        <div
          className="p-8 sm:p-10 relative"
          style={{ background: 'var(--charcoal)', border: '1px solid rgba(212,175,55,0.2)' }}
        >
          {/* Corner decorations */}
          <div className="absolute top-5 left-5 w-5 h-5 border-t-2 border-l-2" style={{ borderColor: 'rgba(212,175,55,0.4)' }} aria-hidden="true" />
          <div className="absolute bottom-5 right-5 w-5 h-5 border-b-2 border-r-2" style={{ borderColor: 'rgba(212,175,55,0.4)' }} aria-hidden="true" />

          {step === 1 && <Step1Form onSubmit={handleFormSubmit} isLoading={isLoading} />}
          {step === 2 && (
            <Step2Result
              name={result.name}
              resumeUrl={result.resumeUrl}
              features={result.features}
              onReset={handleReset}
            />
          )}
        </div>
      </div>
    </div>
  );
}
