import React, { useState, useEffect } from "react";
import {
  Lock, Users, BookOpen, CheckCircle2, XCircle, Trophy, Target, TrendingUp,
  Home, LogOut, BarChart3, Sparkles, ChevronLeft, Clock, Activity, RefreshCw
} from "lucide-react";
import { storageGet, storageSet } from "./storage";

// ============================================================
//  7D TRAINING — ADMIN DASHBOARD (PRIVATE)
//  Shares persistent storage with the public training app:
//    - "stats"  : { visits, trainingStarts, trainingCompletes }
//    - "exams"  : array of { ts, score, total, pct }
//    - "admin_pw" : btoa-encoded password (set on first run)
// ============================================================

// ---------- THEME (matches training app) ----------
const T = {
  bg0: "#070912", bg1: "#0D1020", bg2: "#141830", bg3: "#1B2042",
  line: "rgba(120,140,200,0.14)", lineStrong: "rgba(120,140,200,0.28)",
  text: "#E8ECF8", textDim: "#8892B8", textMuted: "#5A6488",
  neon: "#00F0C8", neonGlow: "rgba(0,240,200,0.45)",
  accent: "#7B61FF", accentGlow: "rgba(123,97,255,0.45)",
  warn: "#FFB547", danger: "#FF5C7C", ok: "#3DE8A6"
};

// ---------- UI ATOMS ----------
const NeonBtn = ({ children, onClick, variant = "primary", icon: Icon, disabled, full, size = "md" }) => {
  const variants = {
    primary: { bg: T.neon, fg: "#001A14", border: T.neon, glow: T.neonGlow },
    accent:  { bg: T.accent, fg: "#FFFFFF", border: T.accent, glow: T.accentGlow },
    ghost:   { bg: "transparent", fg: T.text, border: T.lineStrong, glow: "transparent" },
    danger:  { bg: "transparent", fg: T.danger, border: T.danger, glow: "rgba(255,92,124,0.3)" }
  };
  const v = variants[variant];
  const padding = size === "sm" ? "8px 14px" : size === "lg" ? "16px 28px" : "12px 22px";
  const fontSize = size === "sm" ? 13 : size === "lg" ? 16 : 14;
  return (
    <button
      onClick={onClick} disabled={disabled}
      style={{
        background: v.bg, color: v.fg, border: `1px solid ${v.border}`,
        padding, borderRadius: 10, fontFamily: "'JetBrains Mono', ui-monospace, monospace",
        fontWeight: 600, fontSize, letterSpacing: 0.4, cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1, display: "inline-flex", alignItems: "center", gap: 8,
        transition: "all 0.2s ease",
        boxShadow: variant !== "ghost" ? `0 0 20px ${v.glow}, 0 0 40px ${v.glow}` : "none",
        width: full ? "100%" : "auto", justifyContent: "center", textTransform: "uppercase",
        whiteSpace: "nowrap"
      }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = "translateY(-1px)"; }}
      onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {Icon && <Icon size={size === "sm" ? 14 : 16} />}
      {children}
    </button>
  );
};

const Panel = ({ children, style, padding = 24 }) => (
  <div style={{
    background: `linear-gradient(180deg, ${T.bg2} 0%, ${T.bg1} 100%)`,
    border: `1px solid ${T.line}`, borderRadius: 16, padding,
    boxShadow: "0 10px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)",
    ...style
  }}>{children}</div>
);

const Badge = ({ children, color = T.neon }) => (
  <span style={{
    display: "inline-block", padding: "3px 10px", borderRadius: 100,
    background: `${color}15`, color, border: `1px solid ${color}40`,
    fontSize: 11, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5,
    textTransform: "uppercase", fontWeight: 600
  }}>{children}</span>
);

// ---------- LOGIN / SETUP ----------
const AdminLogin = ({ onAuth, hasPassword }) => {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [err, setErr] = useState("");
  const mode = hasPassword ? "login" : "setup";

  const submit = async () => {
    setErr("");
    if (mode === "setup") {
      if (pw.length < 4) { setErr("Password must be at least 4 characters."); return; }
      if (pw !== pw2) { setErr("Passwords don't match."); return; }
      await storageSet("admin_pw", btoa(pw));
      onAuth();
    } else {
      const stored = await storageGet("admin_pw");
      if (stored && btoa(pw) === stored) onAuth();
      else setErr("Incorrect password.");
    }
  };

  return (
    <Panel padding={36} style={{ maxWidth: 460, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 56, height: 56, borderRadius: 14, margin: "0 auto 14px",
          background: `linear-gradient(135deg, ${T.accent}20 0%, ${T.neon}20 100%)`,
          border: `1px solid ${T.accent}40`,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>
          <Lock size={26} color={T.accent} />
        </div>
        <Badge color={T.accent}>Admin Access</Badge>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 700, margin: "12px 0 6px", color: T.text }}>
          {mode === "setup" ? "Set Admin Password" : "Sign In"}
        </h2>
        <p style={{ color: T.textDim, fontSize: 13, margin: 0, lineHeight: 1.5 }}>
          {mode === "setup"
            ? "This is the first time setup. Choose a password to protect the admin dashboard."
            : "Enter the admin password to view 7D Training analytics."}
        </p>
      </div>

      <input
        type="password" value={pw} onChange={e => setPw(e.target.value)} placeholder="Password"
        onKeyDown={e => e.key === "Enter" && mode !== "setup" && submit()}
        autoFocus
        style={{
          width: "100%", padding: 12, background: T.bg0, border: `1px solid ${T.lineStrong}`,
          borderRadius: 10, color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
          outline: "none", marginBottom: 10, boxSizing: "border-box"
        }}
      />
      {mode === "setup" && (
        <input
          type="password" value={pw2} onChange={e => setPw2(e.target.value)} placeholder="Confirm password"
          onKeyDown={e => e.key === "Enter" && submit()}
          style={{
            width: "100%", padding: 12, background: T.bg0, border: `1px solid ${T.lineStrong}`,
            borderRadius: 10, color: T.text, fontFamily: "'JetBrains Mono', monospace", fontSize: 14,
            outline: "none", marginBottom: 10, boxSizing: "border-box"
          }}
        />
      )}
      {err && <div style={{ color: T.danger, fontSize: 13, marginBottom: 10, fontFamily: "'JetBrains Mono', monospace" }}>{err}</div>}

      <NeonBtn onClick={submit} icon={mode === "setup" ? Sparkles : LogOut} full>
        {mode === "setup" ? "Set Password & Enter" : "Sign In"}
      </NeonBtn>

      <div style={{
        marginTop: 18, padding: 12, background: T.bg0, borderRadius: 8,
        border: `1px solid ${T.line}`, fontSize: 11, color: T.textMuted,
        fontFamily: "'JetBrains Mono', monospace", lineHeight: 1.6, letterSpacing: 0.3
      }}>
        ⓘ This admin app shares persistent storage with the public 7D Training app. Stats reflect all users.
      </div>
    </Panel>
  );
};

// ---------- STAT CARD ----------
const Stat = ({ icon: Icon, label, value, sub, color = T.neon }) => (
  <Panel padding={20}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
      <Icon size={18} color={color} />
      <div style={{ fontSize: 10, color: T.textMuted, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1.5, textTransform: "uppercase" }}>
        {label}
      </div>
    </div>
    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 32, fontWeight: 700, color: T.text, lineHeight: 1 }}>{value}</div>
    {sub && <div style={{ fontSize: 12, color: T.textDim, marginTop: 6 }}>{sub}</div>}
  </Panel>
);

// ---------- DASHBOARD ----------
const Dashboard = ({ onSignOut }) => {
  const [stats, setStats] = useState({ visits: 0, trainingStarts: 0, trainingCompletes: 0 });
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const loadData = async () => {
    setLoading(true);
    const s = (await storageGet("stats")) || { visits: 0, trainingStarts: 0, trainingCompletes: 0 };
    const e = (await storageGet("exams")) || [];
    setStats(s);
    setExams(e);
    setLoading(false);
  };

  useEffect(() => { loadData(); }, [refreshKey]);

  const totalExams = exams.length;
  const avgScore = totalExams > 0 ? Math.round(exams.reduce((s, e) => s + e.pct, 0) / totalExams) : 0;
  const passed = exams.filter(e => e.pct >= 70).length;
  const passRate = totalExams > 0 ? Math.round((passed / totalExams) * 100) : 0;
  const recent = exams.slice(-10).reverse();
  const completionRate = stats.trainingStarts > 0 ? Math.round((stats.trainingCompletes / stats.trainingStarts) * 100) : 0;

  // Score distribution buckets
  const buckets = [0, 0, 0, 0, 0];
  exams.forEach(e => {
    if (e.pct < 60) buckets[0]++;
    else if (e.pct < 70) buckets[1]++;
    else if (e.pct < 80) buckets[2]++;
    else if (e.pct < 90) buckets[3]++;
    else buckets[4]++;
  });
  const maxBucket = Math.max(...buckets, 1);

  // Time-of-day activity (exams by hour)
  const hourly = Array(24).fill(0);
  exams.forEach(e => {
    const h = new Date(e.ts).getHours();
    hourly[h]++;
  });
  const maxHourly = Math.max(...hourly, 1);

  // Last 7 days exam volume
  const now = Date.now();
  const days = Array(7).fill(0);
  const dayLabels = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now - i * 24 * 60 * 60 * 1000);
    dayLabels.push(d.toLocaleDateString("en-US", { weekday: "short" }));
  }
  exams.forEach(e => {
    const ageDays = Math.floor((now - e.ts) / (24 * 60 * 60 * 1000));
    if (ageDays >= 0 && ageDays < 7) {
      days[6 - ageDays]++;
    }
  });
  const maxDay = Math.max(...days, 1);

  const resetStats = async () => {
    if (!window.confirm("Reset ALL stats and exam history? This cannot be undone.")) return;
    await storageSet("stats", { visits: 0, trainingStarts: 0, trainingCompletes: 0 });
    await storageSet("exams", []);
    setRefreshKey(k => k + 1);
  };

  if (loading) {
    return <Panel padding={36} style={{ textAlign: "center", color: T.textDim }}>Loading analytics...</Panel>;
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22, flexWrap: "wrap", gap: 10 }}>
        <div>
          <Badge color={T.accent}>Admin Dashboard</Badge>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 26, fontWeight: 700, margin: "8px 0 0", color: T.text }}>
            Training Analytics
          </h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <NeonBtn onClick={() => setRefreshKey(k => k + 1)} variant="ghost" size="sm" icon={RefreshCw}>Refresh</NeonBtn>
          <NeonBtn onClick={onSignOut} variant="danger" size="sm" icon={LogOut}>Sign Out</NeonBtn>
        </div>
      </div>

      {/* Top stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14, marginBottom: 18 }}>
        <Stat icon={Users} label="Visitors" value={stats.visits || 0} sub="Unique sessions" color={T.neon} />
        <Stat icon={BookOpen} label="Trainings Started" value={stats.trainingStarts || 0} sub="Entered training flow" color={T.accent} />
        <Stat icon={CheckCircle2} label="Trainings Completed" value={stats.trainingCompletes || 0} sub={`${completionRate}% completion rate`} color={T.ok} />
        <Stat icon={Trophy} label="Exams Taken" value={totalExams} sub={`${passed} passed`} color={T.warn} />
        <Stat icon={Target} label="Average Score" value={`${avgScore}%`} sub="Across all attempts" color={T.neon} />
        <Stat icon={TrendingUp} label="Pass Rate" value={`${passRate}%`} sub="≥ 70% threshold" color={passRate >= 70 ? T.ok : T.danger} />
      </div>

      {/* Score Distribution */}
      <Panel padding={24} style={{ marginBottom: 18 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, flexWrap: "wrap", gap: 8 }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, margin: 0, color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
            <BarChart3 size={16} color={T.neon} /> Score Distribution
          </h3>
          <Badge color={T.textDim}>{totalExams} exams</Badge>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140, padding: "0 4px" }}>
          {[
            { label: "0–59%", color: T.danger, val: buckets[0] },
            { label: "60–69%", color: T.warn, val: buckets[1] },
            { label: "70–79%", color: T.neon, val: buckets[2] },
            { label: "80–89%", color: T.neon, val: buckets[3] },
            { label: "90–100%", color: T.ok, val: buckets[4] }
          ].map((b, i) => (
            <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <div style={{ color: b.color, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
                {b.val}
              </div>
              <div style={{
                width: "100%", height: `${(b.val / maxBucket) * 100}%`,
                background: `linear-gradient(180deg, ${b.color} 0%, ${b.color}50 100%)`,
                borderRadius: "6px 6px 0 0", boxShadow: `0 0 12px ${b.color}40`,
                minHeight: b.val > 0 ? 4 : 0, transition: "height 0.6s ease"
              }} />
              <div style={{ fontSize: 10, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5 }}>
                {b.label}
              </div>
            </div>
          ))}
        </div>
      </Panel>

      {/* Activity charts row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 16, marginBottom: 18 }}>
        {/* Last 7 days */}
        <Panel padding={24}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, margin: "0 0 18px", color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
            <Activity size={16} color={T.accent} /> Exams · Last 7 Days
          </h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
            {days.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ color: T.text, fontSize: 11, fontFamily: "'JetBrains Mono', monospace", fontWeight: 600 }}>
                  {v}
                </div>
                <div style={{
                  width: "100%", height: `${(v / maxDay) * 100}%`,
                  background: `linear-gradient(180deg, ${T.accent} 0%, ${T.accent}50 100%)`,
                  borderRadius: "4px 4px 0 0", boxShadow: `0 0 10px ${T.accent}40`,
                  minHeight: v > 0 ? 4 : 0, transition: "height 0.6s ease"
                }} />
                <div style={{ fontSize: 10, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 0.5, textTransform: "uppercase" }}>
                  {dayLabels[i]}
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Peak hours */}
        <Panel padding={24}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, margin: "0 0 18px", color: T.text, display: "flex", alignItems: "center", gap: 8 }}>
            <Clock size={16} color={T.warn} /> Activity by Hour
          </h3>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 2, height: 110 }}>
            {hourly.map((v, i) => (
              <div key={i} style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", alignItems: "center" }}>
                <div title={`${i}:00 — ${v} exams`} style={{
                  width: "85%", height: `${(v / maxHourly) * 95}%`,
                  background: v > 0 ? `linear-gradient(180deg, ${T.warn} 0%, ${T.warn}50 100%)` : T.bg0,
                  borderRadius: "3px 3px 0 0", minHeight: v > 0 ? 3 : 0,
                  transition: "height 0.6s ease"
                }} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 10, color: T.textDim, fontFamily: "'JetBrains Mono', monospace" }}>
            <span>00</span><span>06</span><span>12</span><span>18</span><span>23</span>
          </div>
        </Panel>
      </div>

      {/* Recent exams */}
      <Panel padding={24}>
        <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 16, fontWeight: 600, margin: "0 0 16px", color: T.text }}>
          Recent Exam Activity
        </h3>
        {recent.length === 0 ? (
          <div style={{ padding: 30, textAlign: "center", color: T.textDim, fontSize: 13 }}>
            No exam data yet. Stats will appear here once users take the exam.
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {recent.map((e, i) => {
              const isPass = e.pct >= 70;
              return (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "auto 1fr auto auto", gap: 14, alignItems: "center",
                  padding: "12px 16px", background: T.bg0, borderRadius: 10, border: `1px solid ${T.line}`
                }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: isPass ? `${T.ok}20` : `${T.danger}20`,
                    border: `1px solid ${isPass ? T.ok : T.danger}40`,
                    display: "flex", alignItems: "center", justifyContent: "center"
                  }}>
                    {isPass ? <CheckCircle2 size={14} color={T.ok} /> : <XCircle size={14} color={T.danger} />}
                  </div>
                  <div style={{ fontSize: 12, color: T.textDim, fontFamily: "'JetBrains Mono', monospace" }}>
                    {new Date(e.ts).toLocaleString()}
                  </div>
                  <div style={{ fontSize: 13, color: T.text, fontFamily: "'JetBrains Mono', monospace" }}>
                    {e.score}/{e.total}
                  </div>
                  <div style={{
                    fontSize: 14, color: isPass ? T.ok : T.danger, fontWeight: 600,
                    fontFamily: "'JetBrains Mono', monospace", minWidth: 50, textAlign: "right"
                  }}>
                    {e.pct}%
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <div style={{ marginTop: 22, paddingTop: 18, borderTop: `1px solid ${T.line}`, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
          <div style={{ fontSize: 11, color: T.textMuted, fontFamily: "'JetBrains Mono', monospace" }}>
            Data is stored persistently and reflects all users of the training app.
          </div>
          <button onClick={resetStats} style={{
            background: "transparent", color: T.danger, border: `1px solid ${T.danger}40`,
            padding: "6px 12px", borderRadius: 8, fontFamily: "'JetBrains Mono', monospace",
            fontSize: 11, cursor: "pointer", letterSpacing: 0.8, textTransform: "uppercase"
          }}>
            ⚠ Reset All Stats
          </button>
        </div>
      </Panel>
    </div>
  );
};

// ============================================================
//  MAIN APP
// ============================================================
export default function AdminApp() {
  const [authed, setAuthed] = useState(false);
  const [hasPw, setHasPw] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const pw = await storageGet("admin_pw");
      setHasPw(!!pw);
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div style={{
        minHeight: "100vh", background: T.bg0, color: T.textDim,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "'JetBrains Mono', monospace", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase"
      }}>
        <div style={{ width: 6, height: 6, borderRadius: 100, background: T.neon, boxShadow: `0 0 12px ${T.neon}`, marginRight: 10, animation: "pulse 1s ease-in-out infinite" }} />
        Initializing
      </div>
    );
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes gridShift { from { background-position: 0 0; } to { background-position: 40px 40px; } }
        body { margin: 0; }
        * { box-sizing: border-box; }
      `}</style>

      <div style={{
        minHeight: "100vh", color: T.text,
        background: `
          radial-gradient(ellipse at top left, ${T.accent}15 0%, transparent 50%),
          radial-gradient(ellipse at bottom right, ${T.neon}10 0%, transparent 50%),
          ${T.bg0}
        `,
        fontFamily: "'Space Grotesk', sans-serif", position: "relative", overflow: "hidden"
      }}>
        <div style={{
          position: "fixed", inset: 0,
          backgroundImage: `linear-gradient(${T.line} 1px, transparent 1px), linear-gradient(90deg, ${T.line} 1px, transparent 1px)`,
          backgroundSize: "40px 40px", opacity: 0.4, pointerEvents: "none", zIndex: 0,
          animation: "gridShift 30s linear infinite"
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: 1100, margin: "0 auto", padding: "20px 16px 40px" }}>
          {/* Top branding bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: `linear-gradient(135deg, ${T.accent} 0%, ${T.neon} 100%)`,
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: `0 0 20px ${T.accentGlow}`
            }}>
              <BarChart3 size={18} color={T.bg0} />
            </div>
            <div>
              <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 14, lineHeight: 1, letterSpacing: -0.3 }}>
                7D Training · Admin
              </div>
              <div style={{ fontSize: 10, color: T.textDim, fontFamily: "'JetBrains Mono', monospace", letterSpacing: 1, textTransform: "uppercase", marginTop: 2 }}>
                Analytics Dashboard
              </div>
            </div>
          </div>

          {authed ? (
            <Dashboard onSignOut={() => setAuthed(false)} />
          ) : (
            <AdminLogin onAuth={() => { setHasPw(true); setAuthed(true); }} hasPassword={hasPw} />
          )}
        </div>
      </div>
    </>
  );
}
