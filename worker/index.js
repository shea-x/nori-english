// Cloudflare Worker: serves static assets from ./public and provides /api/state cloud sync via KV
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Cloud sync API: GET / POST /api/state?key=<uid>
    if (url.pathname === '/api/state') {
      const headers = {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store'
      };

      const rawKey = (url.searchParams.get('key') || 'main').trim();
      const key = rawKey.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'main';

      if (request.method === 'GET') {
        try {
          const val = await env.PROGRESS_KV.get(key, 'json');
          return new Response(JSON.stringify({ ok: true, mode: 'cloud', key, data: val || null }), { headers });
        } catch (err) {
          return new Response(JSON.stringify({ ok: false, error: String(err && err.message ? err.message : err) }), { status: 500, headers });
        }
      }

      if (request.method === 'POST') {
        try {
          const payload = await request.json();
          await env.PROGRESS_KV.put(key, JSON.stringify(payload));
          return new Response(JSON.stringify({ ok: true, mode: 'cloud', key, savedAt: new Date().toISOString() }), { headers });
        } catch (err) {
          return new Response(JSON.stringify({ ok: false, error: String(err && err.message ? err.message : err) }), { status: 400, headers });
        }
      }

      return new Response(JSON.stringify({ ok: false, error: 'Method Not Allowed' }), { status: 405, headers });
    }

    // Serve static assets (index.html, family-week/index.html, learn/index.html, etc.)
    return env.ASSETS.fetch(request);
  }
};
