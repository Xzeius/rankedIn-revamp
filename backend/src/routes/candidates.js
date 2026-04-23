/**
 * Rankdin – Candidates Routes
 *
 * GET  /candidates          – return all candidates with features
 * POST /rank-candidates     – return candidates sorted by weighted score
 */

const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { calculateScore } = require('../utils/scorer');

const router = express.Router();
const prisma = new PrismaClient();

// ── GET /candidates ──────────────────────────────────────────────────────────
// Returns all candidates with their extracted feature data
router.get('/', async (_req, res) => {
  try {
    const candidates = await prisma.candidate.findMany({
      include: { features: true },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ data: candidates });
  } catch (err) {
    console.error('GET /candidates error:', err.message);
    res.status(500).json({ error: 'Failed to fetch candidates' });
  }
});

// ── GET /candidates/:id ──────────────────────────────────────────────────────
// Returns a single candidate with features
router.get('/:id', async (req, res) => {
  try {
    const candidate = await prisma.candidate.findUnique({
      where: { id: parseInt(req.params.id) },
      include: { features: true },
    });

    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }

    res.json({ data: candidate });
  } catch (err) {
    console.error('GET /candidates/:id error:', err.message);
    res.status(500).json({ error: 'Failed to fetch candidate' });
  }
});

// ── POST /rank-candidates ────────────────────────────────────────────────────
// Body: { skillsWeight, projectsWeight, internshipsWeight, cgpaWeight, certificationsWeight }
// Returns candidates sorted by calculated score (descending)
router.post('/rank-candidates', async (req, res) => {
  try {
    const {
      skillsWeight = 0.3,
      projectsWeight = 0.2,
      internshipsWeight = 0.2,
      cgpaWeight = 0.2,
      certificationsWeight = 0.1,
    } = req.body;

    const candidates = await prisma.candidate.findMany({
      include: { features: true },
    });

    const ranked = candidates
      .filter((c) => c.features) // skip candidates with no parsed features
      .map((candidate) => {
        const { score, breakdown } = calculateScore(candidate.features, {
          skillsWeight,
          projectsWeight,
          internshipsWeight,
          cgpaWeight,
          certificationsWeight,
        });

        return {
          id: candidate.id,
          name: candidate.name,
          email: candidate.email,
          resumeUrl: candidate.resumeUrl,
          score,
          breakdown,
          features: {
            skills: candidate.features.skills,
            skillsSimilarity: candidate.features.skillsSimilarity,
            projectsCount: candidate.features.projectsCount,
            projectScore: candidate.features.projectScore,
            internshipsCount: candidate.features.internshipsCount,
            cgpa: candidate.features.cgpa,
            certificationsCount: candidate.features.certificationsCount,
            githubScore: candidate.features.githubScore,
            experienceMonths: candidate.features.experienceMonths,
          },
        };
      })
      .sort((a, b) => b.score - a.score)
      .map((candidate, index) => ({ ...candidate, rank: index + 1 }));

    res.json({ data: ranked });
  } catch (err) {
    console.error('POST /rank-candidates error:', err.message);
    res.status(500).json({ error: 'Ranking failed' });
  }
});


// ── POST /candidates ─────────────────────────────────────────────────────────
// Body: { name, email, resumeUrl, features: { skillsSimilarity, skills,
//         projectsCount, projectScore, internshipsCount, cgpa,
//         certificationsCount, achievementsCount, experienceMonths } }
// Creates a candidate + their feature record in one transaction.
router.post('/', async (req, res) => {
  try {
    const { name, email, resumeUrl, features = {} } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }

    // Upsert: if the email exists update; otherwise create fresh.
    const candidate = await prisma.candidate.upsert({
      where: { email },
      update: {
        name,
        resumeUrl: resumeUrl || null,
        features: {
          upsert: {
            create: {
              skillsSimilarity: features.skillsSimilarity ?? 0,
              skills:           features.skills           ?? [],
              projectsCount:    features.projectsCount    ?? 0,
              projectScore:     features.projectScore      ?? 0,
              internshipsCount: features.internshipsCount  ?? 0,
              cgpa:             features.cgpa              ?? 0,
              certificationsCount: features.certificationsCount ?? 0,
              achievementsCount:   features.achievementsCount   ?? 0,
              experienceMonths:    features.experienceMonths    ?? 0,
            },
            update: {
              skillsSimilarity: features.skillsSimilarity ?? 0,
              skills:           features.skills           ?? [],
              projectsCount:    features.projectsCount    ?? 0,
              projectScore:     features.projectScore      ?? 0,
              internshipsCount: features.internshipsCount  ?? 0,
              cgpa:             features.cgpa              ?? 0,
              certificationsCount: features.certificationsCount ?? 0,
              achievementsCount:   features.achievementsCount   ?? 0,
              experienceMonths:    features.experienceMonths    ?? 0,
            },
          },
        },
      },
      create: {
        name,
        email,
        resumeUrl: resumeUrl || null,
        features: {
          create: {
            skillsSimilarity: features.skillsSimilarity ?? 0,
            skills:           features.skills           ?? [],
            projectsCount:    features.projectsCount    ?? 0,
            projectScore:     features.projectScore      ?? 0,
            internshipsCount: features.internshipsCount  ?? 0,
            cgpa:             features.cgpa              ?? 0,
            certificationsCount: features.certificationsCount ?? 0,
            achievementsCount:   features.achievementsCount   ?? 0,
            experienceMonths:    features.experienceMonths    ?? 0,
          },
        },
      },
      include: { features: true },
    });

    res.status(201).json({ data: candidate });
  } catch (err) {
    console.error('POST /candidates error:', err.message);
    res.status(500).json({ error: 'Failed to create candidate' });
  }
});

module.exports = router;
