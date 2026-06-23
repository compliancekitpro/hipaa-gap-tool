import { useState } from "react";

// ── DESIGN TOKENS — clinical teal, distinct from GDPR navy and SOC2 terminal ──
const C = {
  bg: "#F8FAFA",
  surface: "#FFFFFF",
  surfaceAlt: "#ECFDF5",
  border: "#D1D5DB",
  borderBright: "rgba(13,148,136,0.4)",
  darkTeal: "#0F3D3E",
  accent: "#0D9488",
  accentDim: "rgba(13,148,136,0.1)",
  text: "#1F2937",
  textMid: "#6B7280",
  textDim: "#9CA3AF",
  green: "#065F46",
  greenBg: "#D1FAE5",
  amber: "#92400E",
  amberBg: "#FEF3C7",
  red: "#991B1B",
  redBg: "#FEE2E2",
};

// ── ASSESSMENT DATA — 7 categories mirroring the 14-template kit ─────────────
const CATEGORIES = [
  {
    id: "admin", title: "Administrative Safeguards", icon: "📋", weight: 25, color: C.accent,
    questions: [
      { id: "a1", text: "We have appointed a Privacy Officer and Security Officer", risk: "high", template: "06" },
      { id: "a2", text: "A formal Security Risk Assessment has been completed in the last 12 months", risk: "high", template: "03" },
      { id: "a3", text: "A documented Risk Management Plan tracks remediation of identified risks", risk: "high", template: "04" },
      { id: "a4", text: "All workforce members with PHI access complete HIPAA training annually", risk: "high", template: "06" },
      { id: "a5", text: "A documented sanctions policy is enforced for violations", risk: "medium", template: "06" },
      { id: "a6", text: "Business Associate Agreements are signed with all vendors handling PHI", risk: "high", template: "02" },
    ],
  },
  {
    id: "physical", title: "Physical Safeguards", icon: "🏢", weight: 15, color: "#0E7490",
    questions: [
      { id: "p1", text: "Facility access controls are in place (badges, locks, visitor sign-in)", risk: "medium", template: "11" },
      { id: "p2", text: "Server/data closet access is restricted to authorized IT staff", risk: "medium", template: "11" },
      { id: "p3", text: "Workstation screens are positioned away from public view with auto-lock enabled", risk: "medium", template: "11" },
      { id: "p4", text: "Device inventory is maintained and kept current", risk: "medium", template: "09" },
      { id: "p5", text: "A documented device/media disposal process (NIST 800-88 wipe) is in place", risk: "high", template: "09" },
    ],
  },
  {
    id: "technical", title: "Technical Safeguards", icon: "🔐", weight: 25, color: "#1E40AF",
    questions: [
      { id: "t1", text: "All PHI systems require unique user IDs — no shared logins", risk: "high", template: "07" },
      { id: "t2", text: "Multi-factor authentication is enabled on all systems containing PHI", risk: "high", template: "07" },
      { id: "t3", text: "Automatic logoff is configured after a period of inactivity", risk: "medium", template: "07" },
      { id: "t4", text: "ePHI is encrypted at rest (e.g. AES-256)", risk: "high", template: "07" },
      { id: "t5", text: "ePHI is encrypted in transit (e.g. TLS 1.2+)", risk: "high", template: "07" },
      { id: "t6", text: "Audit logging is enabled on all systems containing ePHI", risk: "high", template: "08" },
      { id: "t7", text: "Audit logs are reviewed on a regular schedule", risk: "medium", template: "08" },
      { id: "t8", text: "An emergency access ('break the glass') procedure is documented", risk: "low", template: "07" },
    ],
  },
  {
    id: "patient_rights", title: "Patient Rights", icon: "🧑‍⚖️", weight: 15, color: "#7C3AED",
    questions: [
      { id: "r1", text: "Notice of Privacy Practices is posted and provided to all patients", risk: "high", template: "01" },
      { id: "r2", text: "A documented process exists for patient access requests (§164.524)", risk: "high", template: "13" },
      { id: "r3", text: "A documented process exists for amendment requests (§164.526)", risk: "medium", template: "13" },
      { id: "r4", text: "A documented process exists for accounting of disclosures (§164.528)", risk: "medium", template: "13" },
      { id: "r5", text: "A complaint process is documented and communicated to patients", risk: "medium", template: "01" },
    ],
  },
  {
    id: "breach", title: "Incident & Breach Response", icon: "🚨", weight: 12, color: C.red,
    questions: [
      { id: "b1", text: "A documented Incident Response Plan covers all security incidents", risk: "high", template: "12" },
      { id: "b2", text: "A breach risk assessment procedure is documented (acquired/viewed test)", risk: "high", template: "05" },
      { id: "b3", text: "We can notify affected individuals and HHS within 60 days of discovery", risk: "high", template: "05" },
      { id: "b4", text: "Incident response roles and responsibilities are clearly assigned", risk: "medium", template: "12" },
    ],
  },
  {
    id: "minimum_necessary", title: "Minimum Necessary & Access", icon: "🎯", weight: 8, color: "#B45309",
    questions: [
      { id: "m1", text: "Role-based access limits PHI exposure to the minimum necessary", risk: "medium", template: "10" },
      { id: "m2", text: "Routine disclosure protocols define minimum necessary data sets", risk: "low", template: "10" },
    ],
  },
];

const ALL_QUESTIONS = CATEGORIES.flatMap(c => c.questions);

const STATUS_OPTIONS = [
  { v: "yes", label: "Yes", color: C.green, bg: C.greenBg, score: 1 },
  { v: "partial", label: "Partial", color: C.amber, bg: C.amberBg, score: 0.5 },
  { v: "no", label: "No", color: C.red, bg: C.redBg, score: 0 },
  { v: "na", label: "N/A", color: C.textMid, bg: "#F3F4F6", score: 1 },
];

const RISK_COLORS = { high: C.red, medium: C.amber, low: C.green };
const RISK_BG = { high: C.redBg, medium: C.amberBg, low: C.greenBg };

function getRiskLevel(score) {
  if (score >= 85) return { label: "Strong Posture", color: C.green, bg: C.greenBg, desc: "Your HIPAA compliance program is well-established. Focus on maintaining documentation and annual reviews." };
  if (score >= 65) return { label: "Moderate Risk", color: C.amber, bg: C.amberBg, desc: "Meaningful gaps exist. OCR cites incomplete risk assessments as the #1 finding in enforcement actions — prioritize Section 3 (Security Risk Assessment) first." };
  if (score >= 40) return { label: "Elevated Risk", color: "#C2410C", bg: "#FFEDD5", desc: "Significant compliance gaps detected. These are exactly the gaps OCR investigates after a breach report." };
  return { label: "Critical Risk", color: C.red, bg: C.redBg, desc: "Major HIPAA gaps that materially increase breach and enforcement risk. Immediate remediation recommended." };
}

function ScoreDial({ score, size = 130 }) {
  const r = size * 0.38;
  const circ = 2 * Math.PI * r;
  const fill = (score / 100) * circ;
  const risk = getRiskLevel(score);
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#E5E7EB" strokeWidth={size*0.09} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={risk.color} strokeWidth={size*0.09}
          strokeDasharray={`${fill} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
        <text x={size/2} y={size/2 - 2} textAnchor="middle" fontSize={size*0.24} fontWeight="800" fill={risk.color} fontFamily="Georgia, serif">{score}</text>
        <text x={size/2} y={size/2 + size*0.16} textAnchor="middle" fontSize={size*0.1} fill={C.textMid} fontFamily="Georgia, serif">/ 100</text>
      </svg>
      <div style={{
        background: risk.bg, color: risk.color, fontWeight: 700, fontSize: 13,
        padding: "4px 14px", borderRadius: 20, border: `1px solid ${risk.color}30`,
      }}>{risk.label}</div>
    </div>
  );
}

function CategoryBar({ cat, answers }) {
  const qs = cat.questions;
  const score = Math.round(
    (qs.reduce((sum, q) => sum + (STATUS_OPTIONS.find(s => s.v === answers[q.id])?.score ?? 0), 0) / qs.length) * 100
  );
  const answered = qs.filter(q => answers[q.id]).length;
  const color = score >= 80 ? C.green : score >= 60 ? C.amber : C.red;

  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 12, color: C.text, fontWeight: 600 }}>{cat.icon} {cat.title}</span>
        <span style={{ fontSize: 12, color, fontWeight: 700 }}>{score}%</span>
      </div>
      <div style={{ background: "#E5E7EB", borderRadius: 4, height: 7, overflow: "hidden" }}>
        <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 4, transition: "width 0.8s ease" }} />
      </div>
      <div style={{ fontSize: 10, color: C.textDim, marginTop: 3 }}>{answered}/{qs.length} answered</div>
    </div>
  );
}

export default function HIPAAAssessment() {
  const [answers, setAnswers] = useState({});
  const [activeCategory, setActiveCategory] = useState(0);
  const [view, setView] = useState("assess");
  const [orgName, setOrgName] = useState("");
  const [animIn, setAnimIn] = useState(true);

  const answeredCount = Object.keys(answers).length;
  const totalCount = ALL_QUESTIONS.length;
  const progress = Math.round((answeredCount / totalCount) * 100);

  const overallScore = totalCount === 0 ? 0 : Math.round(
    (ALL_QUESTIONS.reduce((sum, q) => sum + (STATUS_OPTIONS.find(s => s.v === answers[q.id])?.score ?? 0), 0) / totalCount) * 100
  );

  const gaps = ALL_QUESTIONS
    .filter(q => answers[q.id] === "no" || answers[q.id] === "partial")
    .sort((a, b) => ({ high: 0, medium: 1, low: 2 }[a.risk] - ({ high: 0, medium: 1, low: 2 }[b.risk])));

  const risk = getRiskLevel(overallScore);

  function setAnswer(qId, val) {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  }

  function switchCategory(idx) {
    setAnimIn(false);
    setTimeout(() => { setActiveCategory(idx); setAnimIn(true); }, 150);
  }

  const cat = CATEGORIES[activeCategory];
  const catAnswered = cat.questions.filter(q => answers[q.id]).length;
  const catComplete = catAnswered === cat.questions.length;

  const templateNames = {
    "01": "Notice of Privacy Practices", "02": "Business Associate Agreement",
    "03": "Security Risk Assessment", "04": "Risk Management Plan",
    "05": "Breach Notification Procedure", "06": "Workforce Training & Sanctions Policy",
    "07": "Access Control Policy", "08": "Audit Controls & Activity Review Policy",
    "09": "Device & Media Controls Policy", "10": "Minimum Necessary Standard Procedures",
    "11": "Workstation & Physical Security Policy", "12": "Incident Response Plan",
    "13": "Patient Rights Request Procedures", "14": "HIPAA Compliance Checklist",
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Georgia', serif", color: C.text }}>
      {/* Header */}
      <div style={{
        background: C.darkTeal, borderBottom: `3px solid ${C.accent}`,
        padding: "18px 32px", display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
      }}>
        <div>
          <div style={{ fontSize: 11, color: "#A7F3D0", letterSpacing: 2, textTransform: "uppercase", marginBottom: 2, fontFamily: "Helvetica, sans-serif" }}>
            HIPAA Compliance Kit
          </div>
          <div style={{ fontSize: 19, fontWeight: 700, color: "#fff" }}>
            Risk Assessment & Gap Tool
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "#A7F3D0", fontFamily: "Helvetica, sans-serif" }}>Progress</div>
            <div style={{ fontSize: 21, fontWeight: 800, color: "#fff" }}>{progress}%</div>
          </div>
          {view === "assess" ? (
            <button onClick={() => setView("results")} style={{
              background: "#fff", color: C.darkTeal, border: "none", borderRadius: 8,
              padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "Helvetica, sans-serif", boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            }}>View Results →</button>
          ) : (
            <button onClick={() => setView("assess")} style={{
              background: "transparent", color: "#A7F3D0", border: "1px solid #A7F3D0",
              borderRadius: 8, padding: "10px 20px", fontSize: 13, fontWeight: 700,
              cursor: "pointer", fontFamily: "Helvetica, sans-serif",
            }}>← Back to Assessment</button>
          )}
        </div>
      </div>

      {view === "assess" ? (
        <div style={{ maxWidth: 1120, margin: "0 auto", padding: "28px 24px", display: "grid", gridTemplateColumns: "270px 1fr", gap: 24 }}>
          {/* Sidebar */}
          <div>
            <div style={{
              background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16,
              padding: "22px 16px", marginBottom: 16, textAlign: "center", boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <div style={{ fontSize: 11, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, fontFamily: "Helvetica, sans-serif" }}>Live Score</div>
              <ScoreDial score={answeredCount > 0 ? overallScore : 0} />
              <div style={{ fontSize: 11, color: C.textMid, marginTop: 10, fontFamily: "Helvetica, sans-serif", lineHeight: 1.5 }}>{risk.desc}</div>
            </div>

            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 16, marginBottom: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 11, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "Helvetica, sans-serif" }}>Categories</div>
              {CATEGORIES.map((c, i) => {
                const done = c.questions.filter(q => answers[q.id]).length;
                const isActive = i === activeCategory;
                return (
                  <button key={c.id} onClick={() => switchCategory(i)} style={{
                    width: "100%", textAlign: "left", background: isActive ? C.accentDim : "transparent",
                    border: isActive ? `1px solid ${C.borderBright}` : "1px solid transparent",
                    borderRadius: 8, padding: "8px 10px", marginBottom: 4, cursor: "pointer",
                    color: isActive ? C.darkTeal : C.textMid, fontSize: 12,
                    fontFamily: "Helvetica, sans-serif", fontWeight: isActive ? 700 : 400,
                    display: "flex", justifyContent: "space-between", alignItems: "center", transition: "all 0.2s",
                  }}>
                    <span>{c.icon} {c.title}</span>
                    <span style={{
                      fontSize: 10, background: done === c.questions.length ? C.green : done > 0 ? C.amber : "#D1D5DB",
                      color: "white", borderRadius: 10, padding: "1px 7px", minWidth: 28, textAlign: "center",
                    }}>{done}/{c.questions.length}</span>
                  </button>
                );
              })}
            </div>

            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: 16, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 11, color: C.textDim, letterSpacing: 2, textTransform: "uppercase", marginBottom: 12, fontFamily: "Helvetica, sans-serif" }}>Breakdown</div>
              {CATEGORIES.map(c => <CategoryBar key={c.id} cat={c} answers={answers} />)}
            </div>
          </div>

          {/* Main panel */}
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px 32px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            opacity: animIn ? 1 : 0, transform: animIn ? "translateY(0)" : "translateY(8px)",
            transition: "opacity 0.15s, transform 0.15s",
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.text }}>{cat.icon} {cat.title}</div>
                <div style={{ fontSize: 12, color: C.textMid, marginTop: 4, fontFamily: "Helvetica, sans-serif" }}>
                  {catAnswered} of {cat.questions.length} questions answered
                  {catComplete && <span style={{ color: C.green, marginLeft: 8 }}>✓ Complete</span>}
                </div>
              </div>
              <div style={{ fontSize: 11, color: cat.color, background: cat.color + "15", padding: "4px 12px", borderRadius: 20, fontFamily: "Helvetica, sans-serif" }}>
                Weight: {cat.weight}%
              </div>
            </div>

            {cat.questions.map((q, qi) => {
              const current = answers[q.id];
              return (
                <div key={q.id} style={{
                  background: current ? C.bg : "#FAFAFA",
                  border: `1px solid ${current ? C.borderBright : "#E5E7EB"}`,
                  borderRadius: 12, padding: "16px 20px", marginBottom: 12, transition: "all 0.2s",
                }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 12, marginBottom: 12 }}>
                    <div style={{
                      minWidth: 24, height: 24, borderRadius: "50%",
                      background: current ? C.accentDim : "#F3F4F6",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 11, fontWeight: 700, color: current ? C.accent : C.textDim,
                      fontFamily: "Helvetica, sans-serif", flexShrink: 0, marginTop: 1,
                    }}>{qi + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: C.text, lineHeight: 1.5, marginBottom: 6 }}>{q.text}</div>
                      <span style={{
                        fontSize: 10, background: RISK_BG[q.risk], color: RISK_COLORS[q.risk],
                        padding: "2px 8px", borderRadius: 10, fontFamily: "Helvetica, sans-serif", fontWeight: 700,
                      }}>{q.risk.toUpperCase()} RISK</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 8, paddingLeft: 36 }}>
                    {STATUS_OPTIONS.map(opt => (
                      <button key={opt.v} onClick={() => setAnswer(q.id, opt.v)} style={{
                        padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 700,
                        fontFamily: "Helvetica, sans-serif", cursor: "pointer",
                        background: current === opt.v ? opt.bg : "#fff",
                        color: current === opt.v ? opt.color : C.textMid,
                        border: current === opt.v ? `1.5px solid ${opt.color}` : "1px solid #D1D5DB",
                        transition: "all 0.15s", transform: current === opt.v ? "scale(1.05)" : "scale(1)",
                      }}>{opt.label}</button>
                    ))}
                  </div>
                </div>
              );
            })}

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
              <button onClick={() => switchCategory(Math.max(0, activeCategory - 1))} disabled={activeCategory === 0}
                style={{
                  background: "transparent", color: activeCategory === 0 ? "#D1D5DB" : C.accent,
                  border: `1px solid ${activeCategory === 0 ? "#E5E7EB" : C.accent}`,
                  borderRadius: 8, padding: "10px 20px", fontSize: 13,
                  cursor: activeCategory === 0 ? "not-allowed" : "pointer",
                  fontFamily: "Helvetica, sans-serif", fontWeight: 600,
                }}>← Previous</button>
              {activeCategory < CATEGORIES.length - 1 ? (
                <button onClick={() => switchCategory(activeCategory + 1)} style={{
                  background: C.darkTeal, color: "white", border: "none", borderRadius: 8,
                  padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer",
                  fontFamily: "Helvetica, sans-serif", boxShadow: "0 4px 12px rgba(15,61,62,0.3)",
                }}>Next Section →</button>
              ) : (
                <button onClick={() => setView("results")} style={{
                  background: C.green, color: "white", border: "none", borderRadius: 8,
                  padding: "10px 20px", fontSize: 13, fontWeight: 700, cursor: "pointer",
                  fontFamily: "Helvetica, sans-serif", boxShadow: "0 4px 12px rgba(6,95,70,0.3)",
                }}>✓ Complete — View Results →</button>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* RESULTS VIEW */
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "28px 24px" }}>
          <div style={{
            background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16,
            padding: "18px 26px", marginBottom: 22, display: "flex", alignItems: "center", gap: 16,
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
          }}>
            <span style={{ fontSize: 14, color: C.textMid, fontFamily: "Helvetica, sans-serif", whiteSpace: "nowrap" }}>Organization:</span>
            <input value={orgName} onChange={e => setOrgName(e.target.value)}
              placeholder="Enter your organization name for the report..."
              style={{
                flex: 1, background: C.bg, border: `1px solid ${C.border}`, borderRadius: 8,
                padding: "10px 14px", color: C.text, fontSize: 14, fontFamily: "Georgia, serif", outline: "none",
              }} />
          </div>

          <div style={{
            background: C.darkTeal, borderRadius: 20, padding: "40px",
            marginBottom: 22, display: "flex", alignItems: "center", gap: 40,
            boxShadow: `0 8px 40px rgba(15,61,62,0.25)`,
          }}>
            <ScoreDial score={overallScore} size={150} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, color: "#A7F3D0", letterSpacing: 2, textTransform: "uppercase", marginBottom: 8, fontFamily: "Helvetica, sans-serif" }}>
                HIPAA Compliance Assessment
              </div>
              <div style={{ fontSize: 27, fontWeight: 800, color: "#fff", marginBottom: 8 }}>
                {orgName || "Your Organization"}
              </div>
              <div style={{ fontSize: 14, color: "#D1FAE5", marginBottom: 16, lineHeight: 1.6 }}>{risk.desc}</div>
              <div style={{ display: "flex", gap: 14 }}>
                {[
                  { label: "Compliant", count: ALL_QUESTIONS.filter(q => answers[q.id] === "yes").length, color: "#34D399" },
                  { label: "Partial", count: ALL_QUESTIONS.filter(q => answers[q.id] === "partial").length, color: "#FBBF24" },
                  { label: "Gaps", count: ALL_QUESTIONS.filter(q => answers[q.id] === "no").length, color: "#F87171" },
                  { label: "Unanswered", count: totalCount - answeredCount, color: "#9CA3AF" },
                ].map(r => (
                  <div key={r.label} style={{ textAlign: "center", background: "rgba(255,255,255,0.06)", border: `1px solid ${r.color}40`, borderRadius: 10, padding: "10px 18px" }}>
                    <div style={{ fontSize: 22, fontWeight: 800, color: r.color }}>{r.count}</div>
                    <div style={{ fontSize: 11, color: "#fff", fontFamily: "Helvetica, sans-serif" }}>{r.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px", marginBottom: 22, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 20 }}>Score by Category</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {CATEGORIES.map(c => {
                const score = Math.round((c.questions.reduce((sum, q) => sum + (STATUS_OPTIONS.find(s => s.v === answers[q.id])?.score ?? 0), 0) / c.questions.length) * 100);
                const color = score >= 80 ? C.green : score >= 60 ? C.amber : C.red;
                const gapCount = c.questions.filter(q => answers[q.id] === "no").length;
                return (
                  <div key={c.id} style={{ background: C.bg, borderRadius: 12, padding: "16px 18px", border: "1px solid #E5E7EB" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: C.text }}>{c.icon} {c.title}</span>
                      <span style={{ fontSize: 16, fontWeight: 800, color }}>{score}%</span>
                    </div>
                    <div style={{ background: "#E5E7EB", borderRadius: 4, height: 8, overflow: "hidden", marginBottom: 6 }}>
                      <div style={{ width: `${score}%`, height: "100%", background: color, borderRadius: 4, transition: "width 1s ease" }} />
                    </div>
                    <div style={{ fontSize: 11, color: C.textDim, fontFamily: "Helvetica, sans-serif" }}>
                      {gapCount > 0 ? <span style={{ color: C.red }}>⚠ {gapCount} gap{gapCount > 1 ? "s" : ""} identified</span> : <span style={{ color: C.green }}>✓ No critical gaps</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {gaps.length > 0 && (
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 16, padding: "28px", marginBottom: 22, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 6 }}>📋 Priority Action Plan</div>
              <div style={{ fontSize: 13, color: C.textMid, marginBottom: 18, fontFamily: "Helvetica, sans-serif" }}>
                {gaps.length} items need attention — sorted by OCR enforcement risk
              </div>
              {gaps.slice(0, 10).map((q, i) => {
                const catName = CATEGORIES.find(c => c.questions.some(qi => qi.id === q.id))?.title;
                const isNo = answers[q.id] === "no";
                return (
                  <div key={q.id} style={{
                    display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 16px",
                    borderRadius: 10, marginBottom: 8,
                    background: isNo ? C.redBg : C.amberBg, border: `1px solid ${isNo ? "#FCA5A5" : "#FDE68A"}`,
                  }}>
                    <div style={{
                      minWidth: 28, height: 28, borderRadius: "50%", background: isNo ? C.red : C.amber,
                      color: "white", display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 12, fontWeight: 800, fontFamily: "Helvetica, sans-serif", flexShrink: 0,
                    }}>{i + 1}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, color: C.text, marginBottom: 6 }}>{q.text}</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <span style={{ fontSize: 10, color: C.textMid, background: "#fff", padding: "2px 8px", borderRadius: 10, fontFamily: "Helvetica, sans-serif" }}>{catName}</span>
                        <span style={{ fontSize: 10, background: RISK_BG[q.risk], color: RISK_COLORS[q.risk], padding: "2px 8px", borderRadius: 10, fontFamily: "Helvetica, sans-serif", fontWeight: 700 }}>{q.risk.toUpperCase()}</span>
                        <span style={{ fontSize: 10, color: C.accent, background: C.accentDim, padding: "2px 8px", borderRadius: 10, fontFamily: "Helvetica, sans-serif", fontWeight: 700 }}>📄 Template {q.template}: {templateNames[q.template]}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
              {gaps.length > 10 && (
                <div style={{ fontSize: 12, color: C.textDim, textAlign: "center", marginTop: 8, fontFamily: "Helvetica, sans-serif" }}>
                  +{gaps.length - 10} more gaps — answer all questions to see full list
                </div>
              )}
            </div>
          )}

          <div style={{
            background: "linear-gradient(135deg, rgba(13,148,136,0.08), rgba(15,61,62,0.04))",
            border: `1px solid ${C.borderBright}`, borderRadius: 16, padding: "28px",
          }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: C.text, marginBottom: 6 }}>⚠ The Most Critical Gap</div>
            <div style={{ fontSize: 13, color: C.textMid, marginBottom: 16, fontFamily: "Helvetica, sans-serif" }}>
              OCR cites an inadequate or missing Security Risk Assessment as the #1 finding in HIPAA enforcement actions.
            </div>
            <div style={{
              display: "flex", alignItems: "center", gap: 14, padding: "14px 18px",
              borderRadius: 10, background: answers["a2"] === "yes" ? C.greenBg : C.redBg,
              border: `1px solid ${answers["a2"] === "yes" ? "#6EE7B7" : "#FCA5A5"}`,
            }}>
              <span style={{ fontSize: 22 }}>{answers["a2"] === "yes" ? "✅" : "⚠️"}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.text }}>Template 03 — Security Risk Assessment</div>
                <div style={{ fontSize: 12, color: C.textMid, fontFamily: "Helvetica, sans-serif" }}>
                  {answers["a2"] === "yes" ? "Marked complete — keep it current annually." : "Not yet complete — this is the highest-priority document in your kit."}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
