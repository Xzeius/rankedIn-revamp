/**
 * Rankdin – Job Seeker API Client
 *
 * submitToN8n  → POST /n8n/generate-resume  (backend proxy → n8n)
 * saveCandidate → POST /candidates           (persist to DB)
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Forward job-seeker data to the n8n webhook via backend proxy.
 * @param {Object} payload — full form data
 * @returns {Promise<{ resumeUrl: string, extractedFeatures: Object }>}
 */
export async function submitToN8n(payload) {
  const res = await fetch(`${API_URL}/n8n/generate-resume`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Resume generation failed');
  return json; // { resumeUrl, extractedFeatures }
}

/**
 * Persist the candidate + extracted features to the backend DB.
 * @param {string} name
 * @param {string} email
 * @param {string} resumeUrl
 * @param {Object} features  — extractedFeatures returned by n8n
 * @returns {Promise<Object>} created / updated candidate record
 */
export async function saveCandidate(name, email, resumeUrl, features) {
  const res = await fetch(`${API_URL}/candidates`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, resumeUrl, features }),
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Failed to save candidate');
  return json.data;
}
