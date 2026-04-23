import React, { useCallback, useEffect, useState } from 'react';
import { fetchCandidates } from './api/candidates';
import { useRanking } from './hooks/useRanking';

// ── Layout ────────────────────────────────────────────────────────────────────
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';

// ── Pages ─────────────────────────────────────────────────────────────────────
import LandingPage  from './pages/LandingPage';
import JobSeekerPage from './pages/JobSeekerPage';

// ── Recruiter components ──────────────────────────────────────────────────────
import WeightSliders  from './components/WeightSliders';
import CandidateCard  from './components/CandidateCard';
import ResumeUploader from './components/ResumeUploader';

const DEFAULT_WEIGHTS = {
  skills: 5, projects: 5, internships: 5,
  cgpa: 5, certifications: 5, achievements: 5,
};

// ── Recruiter Dashboard ────────────────────────────────────────────────────────
function RecruiterDashboard() {
  const [candidates, setCandidates] = useState([]);
  const [weights, setWeights]       = useState(DEFAULT_WEIGHTS);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [showUploader, setShowUploader] = useState(false);

  useEffect(() => {
    fetchCandidates()
      .then(setCandidates)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleWeightChange = useCallback(
    (key, value) => setWeights((prev) => ({ ...prev, [key]: value })),
    []
  );

  const handleUploaded = useCallback((newCandidate) => {
    setCandidates((prev) => {
      const exists = prev.find((c) => c.id === newCandidate.id);
      return exists
        ? prev.map((c) => (c.id === newCandidate.id ? newCandidate : c))
        : [...prev, newCandidate];
    });
    setShowUploader(false);
  }, []);

  const ranked = useRanking(candidates, weights);

  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* ── Page heading ── */}
        <div className="mb-12">
          <div className="deco-eyebrow mb-4">Recruiter Portal</div>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <h1
                className="text-4xl md:text-5xl uppercase"
                style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
              >
                Candidate<br />
                <span style={{ color: 'var(--gold)' }}>Ranking Dashboard</span>
              </h1>
              <p className="text-sm mt-3" style={{ color: 'var(--pewter)' }}>
                Adjust weights to re-rank {candidates.length} candidate{candidates.length !== 1 ? 's' : ''} in real-time.
              </p>
            </div>

            {/* Upload button */}
            <button
              onClick={() => setShowUploader((v) => !v)}
              className={showUploader ? 'btn-outline' : 'btn-gold'}
              style={{ height: '44px', fontSize: '0.7rem', paddingLeft: '20px', paddingRight: '20px' }}
            >
              {showUploader ? '✕ Close Uploader' : '+ Upload Resume'}
            </button>
          </div>

          {/* Gold line divider */}
          <div className="flex items-center gap-3 mt-6" aria-hidden="true">
            <div className="h-px w-20" style={{ background: 'rgba(212,175,55,0.4)' }} />
            <div className="w-1.5 h-1.5 border" style={{ borderColor: 'rgba(212,175,55,0.5)', transform: 'rotate(45deg)' }} />
            <div className="h-px flex-1" style={{ background: 'rgba(212,175,55,0.1)' }} />
          </div>
        </div>

        {/* Upload panel */}
        {showUploader && (
          <div className="mb-8">
            <ResumeUploader onUploaded={handleUploaded} />
          </div>
        )}

        {/* ── 2-column layout ── */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px,1fr] gap-8 items-start">

          {/* LEFT: sliders */}
          <WeightSliders weights={weights} onWeightChange={handleWeightChange} />

          {/* RIGHT: ranked list */}
          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2
                className="text-lg uppercase"
                style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)', letterSpacing: '0.08em' }}
              >
                Ranked Candidates
              </h2>
              {ranked.length > 0 && (
                <span className="text-[10px] tracking-widest uppercase" style={{ color: 'var(--pewter)' }}>
                  Click to expand
                </span>
              )}
            </div>

            {/* Loading */}
            {loading && (
              <div
                className="p-12 flex flex-col items-center gap-4"
                style={{ border: '1px solid rgba(212,175,55,0.15)', background: 'var(--charcoal)' }}
              >
                <div
                  className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin"
                  style={{ borderColor: 'rgba(212,175,55,0.5)', borderTopColor: 'transparent' }}
                />
                <p className="text-xs tracking-widest uppercase" style={{ color: 'var(--pewter)' }}>
                  Loading candidates…
                </p>
              </div>
            )}

            {/* Error */}
            {error && (
              <div
                className="p-6"
                style={{ border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.05)' }}
              >
                <p className="text-sm font-semibold" style={{ color: 'rgba(239,68,68,0.9)' }}>
                  Failed to load candidates
                </p>
                <p className="text-xs mt-1" style={{ color: 'rgba(239,68,68,0.6)' }}>{error}</p>
                <p className="text-[10px] mt-2 tracking-wider uppercase" style={{ color: 'var(--pewter)' }}>
                  Ensure backend is running at http://localhost:3001
                </p>
              </div>
            )}

            {/* Empty */}
            {!loading && !error && ranked.length === 0 && (
              <div
                className="p-12 flex flex-col items-center gap-4 text-center"
                style={{ border: '1px solid rgba(212,175,55,0.1)', background: 'var(--charcoal)' }}
              >
                <div
                  className="w-12 h-12 flex items-center justify-center text-2xl"
                  style={{ border: '1px solid rgba(212,175,55,0.2)', transform: 'rotate(45deg)' }}
                >
                  <span style={{ transform: 'rotate(-45deg)' }}>◈</span>
                </div>
                <p
                  className="text-base uppercase tracking-widest"
                  style={{ fontFamily: 'Marcellus, serif', color: 'var(--champagne)' }}
                >
                  No Candidates Yet
                </p>
                <p className="text-xs" style={{ color: 'var(--pewter)' }}>
                  Upload a resume, use the Job Seeker tab, or seed the database.
                </p>
              </div>
            )}

            {/* Cards */}
            <div className="flex flex-col gap-3">
              {ranked.map((candidate, idx) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  isTopRank={idx === 0}
                />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// ── App Root ──────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState('home');

  const navigate = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar activePage={page} onNavigate={navigate} />

      <main style={{ flex: 1 }}>
        {page === 'home'      && <LandingPage  onNavigate={navigate} />}
        {page === 'jobseeker' && <JobSeekerPage />}
        {page === 'recruiter' && <RecruiterDashboard />}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
