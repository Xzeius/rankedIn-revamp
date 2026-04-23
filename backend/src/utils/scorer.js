/**
 * Rankdin – Scoring Utility
 *
 * Calculates a weighted score for a candidate given recruiter priority points.
 * Priority points are auto-normalized — no need to sum to any specific total.
 * Each sub-score is on a 0–10 scale, final score is 0–100.
 */

function normalizeCgpa(cgpa) {
  if (!cgpa || cgpa <= 0) return 0;
  if (cgpa <= 4.0) return (cgpa / 4.0) * 10;
  return Math.min(cgpa, 10);
}

function clamp(value, min = 0, max = 10) {
  return Math.max(min, Math.min(max, value));
}

/**
 * Calculate a candidate's ranking score given recruiter priority weights.
 * Weights are auto-normalized, so they can be any positive numbers.
 *
 * @param {Object} features - candidate_features row
 * @param {Object} weights  - { skills, projects, internships, cgpa, certifications, achievements }
 * @returns {{ score: number, breakdown: Object }}
 */
function calculateScore(features, weights) {
  const {
    skills         = 5,
    projects       = 5,
    internships    = 5,
    cgpa           = 5,
    certifications = 5,
    achievements   = 5,
  } = weights;

  // Sub-scores — all normalized to 0–10
  const skillsScore      = clamp(features.skillsSimilarity || 0);
  const projectsScore    = clamp(features.projectsCount || 0);
  const internshipsScore = clamp((features.internshipsCount || 0) * 2.5);    // 4 internships → 10
  const cgpaScore        = normalizeCgpa(features.cgpa);
  const certScore        = clamp((features.certificationsCount || 0) * 2);   // 5 certs → 10
  const achieveScore     = clamp((features.achievementsCount || 0) * 2);     // 5 achievements → 10

  // Auto-normalized weighted sum
  const totalWeight = skills + projects + internships + cgpa + certifications + achievements;

  const rawScore =
    skillsScore      * skills +
    projectsScore    * projects +
    internshipsScore * internships +
    cgpaScore        * cgpa +
    certScore        * certifications +
    achieveScore     * achievements;

  // Scale to 0–100
  const score = totalWeight > 0 ? Math.round((rawScore / totalWeight) * 10) : 0;

  return {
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
}

module.exports = { calculateScore, normalizeCgpa };
