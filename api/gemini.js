/**
 * BALAI — Vercel Serverless Gemini API Proxy (Node.js)
 * Keeps GEMINI_API_KEY secure inside Vercel Environment Variables.
 *
 * GET  /api/gemini -> Check whether server-side GEMINI_API_KEY is configured
 * POST /api/gemini -> Proxy generateContent calls with automatic model fallback
 */

const ALLOWED_MODELS = new Set([
  'gemini-3-flash-preview',
  'gemini-3.1-flash-lite',
  'gemini-3.8-flash',
  'gemini-3.1-pro-preview',
  'gemini-flash-latest',
]);

async function callGemini(apiKey, model, payload) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');

  const envApiKey = (process.env.GEMINI_API_KEY || '').trim();
  const defaultModel = (process.env.GEMINI_MODEL || 'gemini-3-flash-preview').trim();

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      server_key_configured: envApiKey.length > 0,
      default_model: defaultModel,
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  if (!envApiKey) {
    return res.status(400).json({
      ok: false,
      error: 'GEMINI_API_KEY belum diatur di Environment Variables Vercel.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const requestedModel = String(body.model || defaultModel).trim();
    let model = ALLOWED_MODELS.has(requestedModel) ? requestedModel : defaultModel;
    const payload = body.payload;

    if (!payload || !Array.isArray(payload.contents)) {
      return res.status(400).json({ ok: false, error: 'Payload tidak valid.' });
    }

    let result = await callGemini(envApiKey, model, payload);

    // Automatic fallback if primary model is temporarily overloaded
    if (!result.ok && model !== 'gemini-3.1-flash-lite') {
      const fb = await callGemini(envApiKey, 'gemini-3.1-flash-lite', payload);
      if (fb.ok) {
        result = fb;
        model = 'gemini-3.1-flash-lite';
      }
    }

    if (!result.ok) {
      const msg = result.data?.error?.message || `HTTP ${result.status}`;
      return res.status(result.status || 502).json({
        ok: false,
        error: `Gemini API Error: ${msg}`,
      });
    }

    return res.status(200).json({
      ok: true,
      model,
      data: result.data,
    });
  } catch (err) {
    return res.status(500).json({
      ok: false,
      error: `Serverless error: ${err.message}`,
    });
  }
};
