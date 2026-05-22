// Replacement for window.storage that calls our Vercel serverless function.
// Behaves like window.storage from the Claude artifact environment:
//   storageGet(key) -> parsed value or null
//   storageSet(key, value) -> boolean

const API = "/api/storage";

export async function storageGet(key) {
  try {
    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "get", key })
    });
    if (!r.ok) return null;
    const data = await r.json();
    // Upstash Redis auto-deserializes JSON, so data.value is already parsed
    return data.value ?? null;
  } catch (err) {
    console.warn("storageGet error:", err);
    return null;
  }
}

export async function storageSet(key, value) {
  try {
    const r = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "set", key, value })
    });
    return r.ok;
  } catch (err) {
    console.warn("storageSet error:", err);
    return false;
  }
}
