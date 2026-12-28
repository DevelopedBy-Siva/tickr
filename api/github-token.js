// Vercel Serverless Function: place this file at `api/github-token.js` in your repo.
// Uses CommonJS so it works on Vercel with zero package.json or build step.
//
// Endpoints:
//   - GET  /api/github-token -> returns public cloud config (GitHub Client ID & Google Drive
//                               public keys) so index.html stays clean with zero hardcoded keys.
//   - POST /api/github-token -> exchanges a temporary GitHub OAuth `code` for a user
//                               access token. Stateless: no database, no logging, no CSV data.
//
// Vercel Environment Variables (Project Settings -> Environment Variables):
//   GITHUB_CLIENT_ID      = Your GitHub App's Client ID (e.g. Iv23li...)
//   GITHUB_CLIENT_SECRET  = Your GitHub App's Client Secret
//   GOOGLE_CLIENT_ID      = Google OAuth 2.0 Web Client ID (...apps.googleusercontent.com)
//   GOOGLE_API_KEY        = Browser-restricted Google API Key (Drive + Picker APIs)
//   GOOGLE_APP_ID         = Optional Google Cloud Project Number (auto-derived from Client ID if omitted)
//   ALLOWED_ORIGIN        = Optional production URL (default: https://gettickr.vercel.app)

const DEFAULT_ORIGIN = 'https://gettickr.vercel.app';

function getAllowedOrigin(req) {
  const origin = req.headers.origin || '';
  const configured = (process.env.ALLOWED_ORIGIN || DEFAULT_ORIGIN).replace(/\/+$/, '');
  if (!origin) return configured;
  if (origin === configured) return origin;
  if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return origin;
  if (/^https:\/\/[a-z0-9-]+-[a-z0-9-]+\.vercel\.app$/i.test(origin)) return origin;
  return null;
}

module.exports = async function handler(req, res) {
  const allowedOrigin = getAllowedOrigin(req);
  if (allowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', allowedOrigin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const clientId = (process.env.GITHUB_CLIENT_ID || '').trim();
  const clientSecret = (process.env.GITHUB_CLIENT_SECRET || '').trim();
  const googleClientId = (process.env.GOOGLE_CLIENT_ID || '').trim();
  const googleApiKey = (process.env.GOOGLE_API_KEY || '').trim();
  const googleAppId = (process.env.GOOGLE_APP_ID || '').trim() || (googleClientId.includes('-') ? googleClientId.split('-')[0] : '');

  // Public discovery endpoint so the static frontend loads public OAuth/Picker config from Vercel env vars.
  if (req.method === 'GET') {
    const ghReady = Boolean(clientId && clientSecret);
    const googleReady = Boolean(googleClientId && googleApiKey);
    return res.status(200).json({
      configured: ghReady,
      clientId: ghReady ? clientId : '',
      googleConfigured: googleReady,
      googleClientId: googleReady ? googleClientId : '',
      googleApiKey: googleReady ? googleApiKey : '',
      googleAppId: googleReady ? googleAppId : ''
    });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (req.headers.origin && !allowedOrigin) {
    return res.status(403).json({ error: 'Origin not allowed' });
  }

  if (!clientId || !clientSecret) {
    return res.status(500).json({
      error: 'GitHub OAuth is not configured on this server. Set GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in Vercel.'
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    const code = typeof body.code === 'string' ? body.code.trim() : '';
    const redirectUri = typeof body.redirect_uri === 'string' ? body.redirect_uri.trim() : '';

    if (!code) {
      return res.status(400).json({ error: 'Missing OAuth code.' });
    }

    const payload = {
      client_id: clientId,
      client_secret: clientSecret,
      code
    };
    if (redirectUri) payload.redirect_uri = redirectUri;

    const ghRes = await fetch('https://github.com/login/oauth/access_token', {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'User-Agent': 'Tickr-App'
      },
      body: JSON.stringify(payload)
    });

    const data = await ghRes.json();
    if (!ghRes.ok || data.error || !data.access_token) {
      return res.status(400).json({
        error: data.error_description || data.error || 'GitHub token exchange failed.'
      });
    }

    return res.status(200).json({
      access_token: data.access_token,
      token_type: data.token_type || 'bearer',
      scope: data.scope || ''
    });
  } catch (err) {
    return res.status(500).json({ error: 'Token exchange failed.' });
  }
};
