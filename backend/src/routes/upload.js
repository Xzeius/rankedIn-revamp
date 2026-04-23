/**
 * Rankdin – Resume Upload Route
 *
 * POST /upload-resume
 *   - Accepts a PDF file via multipart/form-data (field: "resume")
 *   - Extracts text from PDF using pdf-parse
 *   - Sends text to local Ollama (qwen3:8b) for structured feature extraction
 *   - Creates/updates Candidate and CandidateFeature in DB
 */

const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const { PrismaClient } = require('@prisma/client');
const { parseResumeWithOllama } = require('../services/geminiParser');

const router = express.Router();
const prisma = new PrismaClient();

// ── Multer Storage Config ────────────────────────────────────────────────────
const uploadDir = path.join(__dirname, '..', '..', 'uploads', 'resumes');

// Ensure upload directory exists
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const timestamp = Date.now();
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, '_');
    cb(null, `${baseName}_${timestamp}${ext}`);
  },
});

const fileFilter = (_req, file, cb) => {
  if (file.mimetype === 'application/pdf') {
    cb(null, true);
  } else {
    cb(new Error('Only PDF files are accepted'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB max
});

// ── POST /upload-resume ──────────────────────────────────────────────────────
router.post('/', upload.single('resume'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No PDF file uploaded. Use field name "resume".' });
  }

  const filePath = req.file.path;
  const resumeUrl = `/uploads/resumes/${req.file.filename}`;

  try {
    // 1. Extract text from PDF
    console.log(`📄 Parsing PDF: ${req.file.filename}`);
    const pdfBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(pdfBuffer);
    const resumeText = pdfData.text;

    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ error: 'PDF appears to be empty or unreadable. Try a text-based PDF.' });
    }

    // 2. Parse with Ollama
    const parsed = await parseResumeWithOllama(resumeText);
    console.log(`✅ Ollama extracted: ${parsed.name} (${parsed.email})`);

    // 3. Upsert Candidate
    const candidateEmail = parsed.email || `unknown_${Date.now()}@rankdin.local`;

    const candidate = await prisma.candidate.upsert({
      where: { email: candidateEmail },
      update: {
        name: parsed.name,
        resumeUrl,
      },
      create: {
        name: parsed.name,
        email: candidateEmail,
        resumeUrl,
      },
    });

    // 4. Upsert CandidateFeature
    const featureData = {
      skillsSimilarity: parsed.skillsSimilarity,
      skills: parsed.skills,
      achievementsCount: parsed.achievementsCount,
      projectsCount: parsed.projectsCount,
      projectScore: parsed.projectScore,
      internshipsCount: parsed.internshipsCount,
      cgpa: parsed.cgpa,
      certificationsCount: parsed.certificationsCount,
      experienceMonths: parsed.experienceMonths,
    };

    await prisma.candidateFeature.upsert({
      where: { candidateId: candidate.id },
      update: featureData,
      create: { candidateId: candidate.id, ...featureData },
    });

    const finalCandidate = await prisma.candidate.findUnique({
      where: { id: candidate.id },
      include: { features: true },
    });

    res.json({
      message: 'Resume uploaded and parsed successfully!',
      data: finalCandidate,
    });
  } catch (err) {
    console.error('❌ Upload/parse error:', err.message);
    // Don't delete the file on Ollama errors — allow retry
    res.status(500).json({ error: err.message || 'Failed to process resume' });
  }
});

module.exports = router;
