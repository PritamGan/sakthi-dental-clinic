// Thin wrapper around fetch() for the contact API.
// It always throws an Error with a friendly `message`, so components never
// need to know about HTTP status codes.

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

function toMessage(value, fallback) {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

async function request(path, options) {
  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new Error('Network error. Please check your internet connection and try again.');
  }

  const data = await readJson(response);

  if (!response.ok) {
    const error = new Error(toMessage(data && data.message, 'Something went wrong. Please try again.'));
    error.status = response.status;
    error.fieldErrors = (data && data.errors) || {};
    throw error;
  }

  return data;
}

const JSON_HEADERS = { 'Content-Type': 'application/json' };

/**
 * POST /api/contact  – store a contact form submission.
 * payload: { name, email, phone, message, intent, website }
 */
export function submitContactForm(payload) {
  return request('/api/contact', {
    method: 'POST',
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  });
}

/** GET /api/contact/:submissionId – fetch one submission by its reference ID. */
export function getSubmission(submissionId) {
  return request(`/api/contact/${encodeURIComponent(submissionId)}`);
}

/** GET /api/contact – list the latest 100 submissions (staff only, needs adminKey). */
export function listSubmissions(adminKey) {
  return request('/api/contact', { headers: { 'x-admin-key': adminKey } });
}

/** GET /api/health – quick check that the API and database are reachable. */
export function getApiHealth() {
  return request('/api/health');
}
