# 7D Training — Deployment Guide

A free, interactive 7D pre-service training course for Massachusetts school pupil transport drivers, plus a private admin dashboard.

- **`/`** — Public training app (18 topics, scenarios, 100-question practice exam pool)
- **`/admin`** — Password-protected analytics dashboard

Both apps share persistent storage so the admin sees data from all users.

---

## 🚀 Deploy to Vercel — Quick Path

### 1. Get the code onto GitHub

```bash
# In this folder:
git init
git add .
git commit -m "Initial 7D Training app"

# Create a new repo on github.com (e.g. "7d-training"), then:
git remote add origin https://github.com/YOUR_USERNAME/7d-training.git
git branch -M main
git push -u origin main
```

### 2. Import to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Sign in (with GitHub is easiest)
3. Click **Import** next to your `7d-training` repo
4. Leave the defaults — Vercel auto-detects Vite
5. Click **Deploy**

It'll deploy in ~30 seconds and give you a URL like `7d-training-yourname.vercel.app`.

⚠️ **At this point the app works, but the admin dashboard won't save data yet.** You need to add Redis storage. Continue to step 3.

### 3. Add Upstash Redis (free)

> Vercel's previous "Vercel KV" product was renamed and now uses Upstash Redis through the Vercel Marketplace. Same free tier, same one-click setup.

1. In your Vercel project, click the **Storage** tab
2. Click **Create Database** → choose **Upstash Redis** (or **Redis** from the Marketplace)
3. Pick a name (e.g. `7d-training-redis`), region close to your users (e.g. `iad1` for US East), click **Create**
4. When prompted, **Connect to this project** — this auto-injects two environment variables:
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
5. Click **Redeploy** in your project (Vercel may prompt you automatically)

That's it. Your free tier includes ~10,000 commands/day and 256 MB storage — more than enough for this app.

### 4. Test it

1. Visit `https://your-app.vercel.app/` — walk through a topic or two, take the exam
2. Visit `https://your-app.vercel.app/admin` — first time you'll set the admin password, then you'll see live stats reflecting your test session

Share the public URL with anyone. The `/admin` URL is for you.

---

## 🛠️ Running Locally

If you want to test before deploying:

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

⚠️ Locally, the `/api/storage` endpoint won't work unless you run `vercel dev` (install the Vercel CLI: `npm i -g vercel`) and set up local Redis env vars. For just previewing the UI, the apps will still render — the storage calls will just fail silently and stats won't persist.

---

## 📁 Project Structure

```
7d-app/
├── api/
│   └── storage.js          # Vercel serverless function — Redis read/write
├── src/
│   ├── TrainingApp.jsx     # Public training app
│   ├── AdminApp.jsx        # Admin dashboard
│   ├── storage.js          # Client → API helper
│   └── main.jsx            # Router (/ and /admin)
├── index.html              # HTML entry
├── package.json
├── vite.config.js
├── vercel.json             # SPA routing config
└── README.md
```

---

## 🔐 About the Admin Password

The admin password is stored in Redis as a base64-encoded string. **This is light obfuscation, not real security.** For a private training tool where the admin URL is shared with one or two people, this is fine. If you ever want stronger auth (e.g. for a public-facing dashboard), consider:

- Vercel's built-in [Password Protection](https://vercel.com/docs/security/password-protection) (Pro plan)
- A real auth provider like Clerk or NextAuth
- Hashed passwords (bcrypt) instead of base64

To reset the admin password, you can delete the `admin_pw` key in your Upstash Redis console.

---

## 💾 Storage Keys

All data lives in three Redis keys:

| Key         | Type    | Description                                              |
| ----------- | ------- | -------------------------------------------------------- |
| `stats`     | object  | `{ visits, trainingStarts, trainingCompletes }`          |
| `exams`     | array   | List of `{ ts, score, total, pct }` (capped at 1000)     |
| `admin_pw`  | string  | base64-encoded admin password                            |

To reset everything, you can use the **Reset All Stats** button on the admin dashboard.

---

## 📝 What This App Is Based On

This training is built around publicly available Massachusetts RMV regulations for 7D school pupil transport vehicles (M.G.L. c. 90 §7D and related Code of Massachusetts Regulations). The content covers:

- Pre-trip and post-trip inspection requirements
- 7D vehicle equipment and the Child Reminder System
- Mirrors, visual search, and reference points
- On-road skills, turns, backing, highway, and city driving
- Night driving and defensive driving
- Following distance and space cushion management
- Student pick-up and drop-off procedures
- Cell phone prohibitions
- Student management and bullying response
- Special needs student transport
- Vehicle reliability and preventative measures

The 100-question practice exam pool is modeled on the structure of the RMV's 7D knowledge test.

---

## 🤝 Free for Everyone

This app is free for anyone to use. If you find it useful, share the public URL with your team.

For questions or contributions, edit the source and redeploy.
