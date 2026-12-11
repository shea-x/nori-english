import { getStore } from "@netlify/blobs";

const NO_CACHE_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store, no-cache, must-revalidate"
};

function sanitizeKey(raw) {
  const cleaned = String(raw || "main").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 32);
  return cleaned || "main";
}

export default async (req) => {
  const url = new URL(req.url);
  const key = sanitizeKey(url.searchParams.get("key"));
  const store = getStore({ name: "english-comic-progress", consistency: "strong" });

  if (req.method === "GET") {
    const data = await store.get(key, { type: "json" });
    return new Response(
      JSON.stringify({ ok: true, mode: "cloud", key, data: data || null }),
      { status: 200, headers: NO_CACHE_HEADERS }
    );
  }

  if (req.method === "POST") {
    try {
      const payload = await req.json();
      if (!payload || typeof payload !== "object") {
        return new Response(
          JSON.stringify({ ok: false, error: "Invalid JSON payload" }),
          { status: 400, headers: NO_CACHE_HEADERS }
        );
      }
      const toSave = { ...payload, _cloudUpdatedAt: new Date().toISOString() };
      await store.setJSON(key, toSave);
      return new Response(
        JSON.stringify({ ok: true, mode: "cloud", key, savedAt: toSave._cloudUpdatedAt }),
        { status: 200, headers: NO_CACHE_HEADERS }
      );
    } catch {
      return new Response(
        JSON.stringify({ ok: false, error: "Invalid JSON" }),
        { status: 400, headers: NO_CACHE_HEADERS }
      );
    }
  }

  return new Response(
    JSON.stringify({ ok: false, error: "Method Not Allowed" }),
    { status: 405, headers: NO_CACHE_HEADERS }
  );
};

export const config = {
  path: "/api/state"
};
