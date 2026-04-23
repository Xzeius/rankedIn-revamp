/**
 * Rankdin – n8n Webhook Proxy
 *
 * POST /n8n/generate-resume
 *   Forwards the job seeker payload to the configured n8n webhook URL.
 *   This proxy avoids CORS issues when calling n8n from the browser.
 *
 *   Body (all forwarded as-is):
 *     name, email, skills, projects, internships, certifications,
 *     achievements, cgpa, experienceMonths, jobDescription, masterResumeText
 *
 *   Expected n8n response:
 *     { resumeUrl: string, extractedFeatures: { ... } }
 */

const express = require('express');
const router = express.Router();

// ── POST /n8n/generate-resume ────────────────────────────────────────────────
router.post('/generate-resume', async (req, res) => {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  // ── Development mock (no n8n configured) ──────────────────────────────────
  if (!webhookUrl) {
    console.warn(
      '⚠️  N8N_WEBHOOK_URL not set – returning mock response for development.'
    );

    const {
      name = 'Candidate',
      skills = [],
      projects = [],
      internships = 0,
      certifications = 0,
      achievements = 0,
      cgpa = 0,
      experienceMonths = 0,
    } = req.body;

    // Build a plausible mock so the frontend flow can be tested end-to-end
    return res.json({
      resumeUrl: `http://localhost:3001/uploads/mock-resume-${Date.now()}.pdf`,
      extractedFeatures: {
        skillsSimilarity: Math.min(1, skills.length / 10),
        skills: Array.isArray(skills) ? skills : [],
        projectsCount:      Array.isArray(projects) ? projects.length : Number(projects) || 0,
        projectScore:       Math.min(10, (Array.isArray(projects) ? projects.length : 1) * 2.5),
        internshipsCount:   Number(internships) || 0,
        cgpa:               Number(cgpa) || 0,
        certificationsCount: Number(certifications) || 0,
        achievementsCount:  Number(achievements) || 0,
        experienceMonths:   Number(experienceMonths) || 0,
      },
    });
  }

  // ── Production: forward to real n8n webhook ────────────────────────────────
  try {
    const upstream = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req.body),
    });

    const data = await upstream.json();

    if (!upstream.ok) {
      console.error('n8n webhook error:', upstream.status, data);
      return res.status(502).json({ error: 'n8n webhook returned an error', details: data });
    }

    res.json(data);
  } catch (err) {
    console.error('Failed to reach n8n webhook:', err.message);
    res.status(502).json({ error: 'Could not reach n8n webhook', details: err.message });
  }
});

module.exports = router;
