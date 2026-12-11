// Serves ONLY the public Supabase settings (Project URL + publishable/anon key)
// to the browser. Values come from Netlify environment variables, so nothing
// is hardcoded in index.html. A secret / service_role key is never returned.

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });

// Detects keys that must never reach the browser.
function isSecretKey(key) {
  if (key.startsWith('sb_secret_')) return true;
  // Legacy JWT keys: inspect the role claim (service_role = secret).
  const parts = key.split('.');
  if (parts.length === 3) {
    try {
      const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
      if (payload?.role && payload.role !== 'anon') return true;
    } catch {
      return false;
    }
  }
  return false;
}

export default async () => {
  const url = (Netlify.env.get('SUPABASE_URL') || '').trim().replace(/\/+$/, '');
  const key = (
    Netlify.env.get('SUPABASE_PUBLISHABLE_KEY') ||
    Netlify.env.get('SUPABASE_ANON_KEY') ||
    ''
  ).trim();

  if (!url || !key) {
    return json({ configured: false, reason: 'missing' });
  }
  if (!url.startsWith('https://')) {
    return json({ configured: false, reason: 'invalid_url' });
  }
  if (isSecretKey(key)) {
    console.error('SUPABASE_PUBLISHABLE_KEY contains a secret/service_role key. Refusing to expose it.');
    return json({ configured: false, reason: 'secret_key_rejected' });
  }

  return json({ configured: true, url, publishableKey: key });
};

export const config = {
  path: '/api/public-config',
};
