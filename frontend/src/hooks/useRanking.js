import { useMemo } from 'react';

function normalizeCgpa(cgpa) {
  if (!cgpa || cgpa <= 0) return 0;
  if (cgpa <= 4.0) return (cgpa / 4.0) * 10;
  return Math.min(cgpa, 10);
}

/**
 * useRanking – pure frontend scoring hook
 *
 * Weights are raw priority points (0–10 each). They are auto-normalized
 * by dividing by their sum, so the total never needs to equal any specific value.
 * Moving one slider up or down never forces you to adjust the others.
 *
 * @param {Array}  candidates - raw candidate objects from backend
 * @param {Object} weights    - { skills, projects, internships, cgpa, certifications, achievements } — each 0–10
 * @returns {Array} sorted candidates with score and breakdown injected
 */
export function useRanking(candidates, weights) {
  return useMemo(() => {
    if (!candidates || candidates.length === 0) return [];

    const {
      skills         = 5,
      projects       = 5,
      internships    = 5,
      cgpa           = 5,
      certifications = 5,
      achievements   = 5,
    } = weights;

    const totalWeight = skills + projects + internships + cgpa + certifications + achievements;

    const scored = candidates
      .filter((c) => c.features)
      .map((candidate) => {
        const f = candidate.features;

        const skillsScore      = Math.min(10, Math.max(0, f.skillsSimilarity    || 0));
        const projectsScore    = Math.min(10, Math.max(0, f.projectsCount       || 0));
        const internshipsScore = Math.min(10, Math.max(0, (f.internshipsCount   || 0) * 2.5));
        const cgpaScore        = normalizeCgpa(f.cgpa);
        const certScore        = Math.min(10, Math.max(0, (f.certificationsCount || 0) * 2));
        const achieveScore     = Math.min(10, Math.max(0, (f.achievementsCount  || 0) * 2));

        const rawScore =
          skillsScore      * skills +
          projectsScore    * projects +
          internshipsScore * internships +
          cgpaScore        * cgpa +
          certScore        * certifications +
          achieveScore     * achievements;

        const score = totalWeight > 0
          ? Math.round((rawScore / totalWeight) * 10)
          : 0;

        return {
          ...candidate,
          score,
          breakdown: {
            skillsScore:      +skillsScore.toFixed(1),
            projectsScore:    +projectsScore.toFixed(1),
            internshipsScore: +internshipsScore.toFixed(1),
            cgpaScore:        +cgpaScore.toFixed(1),
            certScore:        +certScore.toFixed(1),
            achieveScore:     +achieveScore.toFixed(1),
          },
        };
      });

    scored.sort((a, b) => b.score - a.score);
    return scored.map((c, i) => ({ ...c, rank: i + 1 }));
  }, [candidates, weights]);
}
