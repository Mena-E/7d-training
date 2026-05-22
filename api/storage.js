import { Redis } from "@upstash/redis";

// Upstash Redis client. Reads UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN
// from environment variables (auto-injected when you add the Upstash integration
// in Vercel Marketplace).
const redis = Redis.fromEnv();

// Single endpoint that handles get/set for our three storage keys.
// Body shape: { action: "get" | "set", key: string, value?: any }
export default async function handler(req, res) {
  // Allow only POST
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Whitelist keys to prevent abuse
  const ALLOWED_KEYS = ["stats", "exams", "admin_pw"];

  try {
    const { action, key, value } = req.body || {};

    if (!ALLOWED_KEYS.includes(key)) {
      return res.status(400).json({ error: "Invalid key" });
    }

    if (action === "get") {
      const v = await redis.get(key);
      return res.status(200).json({ value: v });
    }

    if (action === "set") {
      // For exams, cap the array size to prevent unbounded growth
      let toStore = value;
      if (key === "exams" && Array.isArray(value) && value.length > 1000) {
        toStore = value.slice(-1000);
      }
      await redis.set(key, toStore);
      return res.status(200).json({ ok: true });
    }

    return res.status(400).json({ error: "Invalid action" });
  } catch (err) {
    console.error("Storage API error:", err);
    return res.status(500).json({ error: "Server error", detail: String(err) });
  }
}
