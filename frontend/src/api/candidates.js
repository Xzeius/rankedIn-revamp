/**
 * Rankdin – API Client
 * Centralised fetch functions for backend communication
 */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Fetch all candidates with their feature data (called once on load)
 * @returns {Promise<Array>} array of candidate objects
 */
export async function fetchCandidates() {
  const res = await fetch(`${API_URL}/candidates`);
  if (!res.ok) throw new Error(`Failed to fetch candidates: ${res.statusText}`);
  const json = await res.json();
  return json.data;
}

/**
 * Upload a resume PDF for Gemini parsing
 * @param {File} file - PDF file object
 * @returns {Promise<Object>} newly created candidate with features
 */
export async function uploadResume(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const res = await fetch(`${API_URL}/upload-resume`, {
    method: 'POST',
    body: formData,
  });

  const json = await res.json();
  if (!res.ok) throw new Error(json.error || 'Upload failed');
  return json.data;
}

export const API_BASE = API_URL;
