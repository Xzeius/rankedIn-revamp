/**
 * Rankdin – Ollama Resume Parser
 */

const { Ollama } = require('ollama');

const ollama = new Ollama({
  host: process.env.OLLAMA_HOST || 'http://localhost:11434',
});

const MODEL = process.env.OLLAMA_MODEL || 'qwen3:8b';

function buildMessages(resumeText) {
  return [
    {
      role: 'system',
      content:
        'You are a resume data extractor. You output ONLY valid JSON. No markdown, no code blocks, no explanations, no thinking. Just the raw JSON object.',
    },
    {
      role: 'user',
      content: `Extract the following fields from the resume below and return a single JSON object.

Fields:
{
  "name": "Full Name",
  "email": "email or null",
  "skills": ["skill1", "skill2"],   ← MAX 15 unique, specific technical skills only. No duplicates. No vague descriptions.
  "skillsSimilarity": <0-10 float: skill breadth and technical strength>,
  "cgpa": <float as written, e.g. 8.5 or 3.7, or 0 if not found>,
  "experienceMonths": <integer: ONLY full-time work experience months — do NOT include internship months here>,
  "internshipsCount": <integer: total number of internships>,
  "projectsCount": <integer: number of distinct projects>,
  "projectScore": <0-10 float: project quality and complexity>,
  "certificationsCount": <integer: number of certifications or courses>,
  "achievementsCount": <integer: count of standout accomplishments — awards, hackathon wins, scholarships, OSS contributions, publications, rankings. Count each distinct achievement once. Use 0 if none found.>
}

Field rules:
- "experienceMonths": Count ONLY paid full-time jobs. Internships are separate — do NOT add their months here. Use 0 if only internship experience.
- "internshipsCount": Count all internship roles (paid or unpaid).
- "achievementsCount": Count awards, top placements, scholarships, conference talks, notable open source contributions, published papers, competitive programming ranks etc.
- Use 0 for missing counts. Use 5.0 for unknown score fields.
- Output ONLY the JSON object — nothing else.

Resume:
---
${resumeText.slice(0, 6000)}
---`,
    },
  ];
}

async function parseResumeWithOllama(resumeText) {
  const messages = buildMessages(resumeText);

  console.log(`\n🤖 Sending resume to Ollama (${MODEL})...`);

  const response = await ollama.chat({
    model: MODEL,
    messages,
    stream: false,
    think: false,
    options: {
      temperature: 0.1,
      num_predict: 1200,
      repeat_penalty: 1.15,
      stop: ["```", "---", "<|endoftext|>"],
    },
  });

  let raw = response.message?.content ?? '';
  console.log(`📦 Raw Ollama response (first 300 chars): ${raw.substring(0, 300)}`);

  raw = raw
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/g, '')
    .trim();

  raw = raw.replace(/<think>[\s\S]*?<\/think>/gi, '').trim();

  const start = raw.indexOf('{');
  let end = raw.lastIndexOf('}');

  // If JSON was truncated (no closing brace), try to repair it
  if (start !== -1 && end === -1) {
    console.warn('⚠️  JSON appears truncated — attempting repair...');
    let partial = raw.slice(start);
    // Close any open array then close the object
    const openArrays = (partial.match(/\[/g) || []).length - (partial.match(/\]/g) || []).length;
    const openObjects = (partial.match(/\{/g) || []).length - (partial.match(/\}/g) || []).length;
    // Truncate at last complete value (after last comma or colon+value)
    partial = partial.replace(/,\s*$/, '').replace(/:\s*$/, ': null');
    for (let i = 0; i < openArrays; i++) partial += ']';
    for (let i = 0; i < openObjects; i++) partial += '}';
    raw = partial;
    end = raw.lastIndexOf('}');
  }

  if (start === -1 || end === -1 || end < start) {
    console.error('❌ Ollama raw output (full):', raw);
    throw new Error(`Ollama (${MODEL}) did not return a JSON object. Raw: "${raw.substring(0, 200)}"`);
  }

  let parsed;
  try {
    parsed = JSON.parse(raw.slice(start, end + 1));
  } catch (err) {
    throw new Error('Failed to parse Ollama JSON output — the model response was malformed.');
  }

  console.log(`✅ Parsed OK: ${parsed.name} | skills: ${(parsed.skills || []).length} | achievements: ${parsed.achievementsCount}`);

  return {
    name:                String(parsed.name || 'Unknown').trim(),
    email:               parsed.email || null,
    skills:              Array.isArray(parsed.skills) ? parsed.skills.map(String).slice(0, 30) : [],
    skillsSimilarity:    clamp(parsed.skillsSimilarity, 0, 10, 5),
    cgpa:                clamp(parsed.cgpa, 0, 10, 0),
    experienceMonths:    Math.max(0, parseInt(parsed.experienceMonths) || 0),
    internshipsCount:    Math.max(0, parseInt(parsed.internshipsCount) || 0),
    projectsCount:       Math.max(0, parseInt(parsed.projectsCount) || 0),
    projectScore:        clamp(parsed.projectScore, 0, 10, 5),
    certificationsCount: Math.max(0, parseInt(parsed.certificationsCount) || 0),
    achievementsCount:   Math.max(0, parseInt(parsed.achievementsCount) || 0),
  };
}

function clamp(val, min, max, defaultVal) {
  const n = parseFloat(val);
  if (isNaN(n)) return defaultVal;
  return Math.min(max, Math.max(min, n));
}

module.exports = { parseResumeWithOllama };
