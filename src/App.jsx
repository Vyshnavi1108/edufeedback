import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

// ─── THEME ───────────────────────────────────────────────────────────────────
const C = {
  purple: "#7C3AED",
  purpleDark: "#5B21B6",
  purpleLight: "#A78BFA",
  pink: "#EC4899",
  teal: "#06B6D4",
  amber: "#F59E0B",
  green: "#10B981",
  red: "#EF4444",
  bg: "#F5F3FF",
  white: "#FFFFFF",
  gray50: "#F9FAFB",
  gray100: "#F3F4F6",
  gray200: "#E5E7EB",
  gray400: "#9CA3AF",
  gray600: "#4B5563",
  gray800: "#1F2937",
};

const gradHeader = {
  background: "linear-gradient(135deg, #4F0DA3 0%, #7C3AED 50%, #C026D3 100%)",
};

// ─── MOCK DATA ────────────────────────────────────────────────────────────────
const forms = [
  {
    id: 1, title: "Mid-Semester Course Evaluation", status: "active",
    description: "Please provide feedback on the course content, teaching methods, and overall experience.",
    course: "Introduction to Computer Science", instructor: "Dr. Sarah Johnson",
    deadline: "28/02/2026", questions: 6, created: "01/02/2026", responses: 5,
  },
  {
    id: 2, title: "Instructor Evaluation - Data Structures", status: "active",
    description: "Share your thoughts on the teaching methods and course delivery.",
    course: "Data Structures and Algorithms", instructor: "Dr. Michael Chen",
    deadline: "15/03/2026", questions: 5, created: "10/02/2026", responses: 3,
  },
  {
    id: 3, title: "End of Semester Feedback", status: "closed",
    description: "Final evaluation for Linear Algebra course.",
    course: "Linear Algebra", instructor: "Dr. Emily Park",
    deadline: "15/01/2026", questions: 8, created: "01/01/2026", responses: 42,
  },
  {
    id: 4, title: "Physics Lab Equipment Feedback", status: "active",
    description: "Provide feedback on the lab facilities and equipment.",
    course: "Physics II: Electricity and Magnetism", instructor: "Dr. James Wilson",
    deadline: "26/02/2026", questions: 3, created: "15/02/2026", responses: 0,
  },
  {
    id: 5, title: "Spring 2026 Course Survey", status: "active",
    description: "General feedback about your overall experience this semester.",
    course: "Introduction to Computer Science", instructor: "Dr. Sarah Johnson",
    deadline: "20/03/2026", questions: 3, created: "18/02/2026", responses: 0,
  },
];

const recentActivity = [
  { title: "Instructor Evaluation - Data Structures", date: "22/02/2026" },
  { title: "Instructor Evaluation - Data Structures", date: "21/02/2026" },
  { title: "Instructor Evaluation - Data Structures", date: "20/02/2026" },
  { title: "Mid-Semester Course Evaluation", date: "19/02/2026" },
  { title: "Mid-Semester Course Evaluation", date: "18/02/2026" },
];

const barData = [
  { name: "Overall quality", rating: 4.6 },
  { name: "Teaching methods", rating: 4.8 },
  { name: "Course content", rating: 4.4 },
  { name: "Lecture clarity", rating: 4.7 },
];

const pieData = [
  { name: "5 Star", value: 11, color: "#7C3AED" },
  { name: "4 Star", value: 9, color: "#EF4444" },
  { name: "3 Star", value: 3, color: "#F59E0B" },
  { name: "1 Star", value: 0, color: "#D1FAE5" },
];

const studentForms = {
  dueSoon: [
    { id: 1, title: "Mid-Semester Course Evaluation", badge: "Due in 5 days", badgeColor: C.red,
      description: "Please provide feedback on the course content, teaching methods, and overall experience.",
      course: "Introduction to Computer Science", deadline: "28/02/2026", questions: 6 },
    { id: 4, title: "Physics Lab Equipment Feedback", badge: "Due in 3 days", badgeColor: C.red,
      description: "Provide feedback on the lab facilities and equipment.",
      course: "Physics II: Electricity and Magnetism", deadline: "26/02/2026", questions: 3 },
  ],
  upcoming: [
    { id: 2, title: "Instructor Evaluation - Data Structures", badge: "Upcoming", badgeColor: C.amber,
      description: "Share your thoughts on the teaching methods and course delivery.",
      course: "Data Structures and Algorithms", deadline: "15/03/2026", questions: 5 },
    { id: 5, title: "Spring 2026 Course Survey", badge: "Upcoming", badgeColor: C.amber,
      description: "General feedback about your overall experience this semester.",
      course: "Introduction to Computer Science", deadline: "20/03/2026", questions: 3 },
  ],
};

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Header({ role, user, onLogout }) {
  const isAdmin = role === "admin";
  const displayName = user?.name || "User";
  const displaySub = isAdmin
    ? `${displayName} • ${user?.email || ""}`
    : `${displayName} • ID: ${user?.id || ""}`;
  return (
    <div style={{ ...gradHeader, padding: "14px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12, background: "rgba(255,255,255,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20
        }}>🎓</div>
        <div>
          <div style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>
            {isAdmin ? "Admin Dashboard" : "Student Dashboard"}
          </div>
          <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 13 }}>
            {displaySub}
          </div>
        </div>
      </div>
      <button onClick={onLogout} style={{
        display: "flex", alignItems: "center", gap: 6,
        background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.3)",
        color: "#fff", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 14, fontWeight: 500
      }}>⬡ Logout</button>
    </div>
  );
}

function NavTab({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 4, padding: "16px 32px 0", background: C.bg }}>
      {tabs.map(t => (
        <button key={t.key} onClick={() => onChange(t.key)} style={{
          padding: "8px 18px", borderRadius: 8, border: "1px solid",
          borderColor: active === t.key ? C.gray200 : "transparent",
          background: active === t.key ? C.white : "transparent",
          color: C.gray800, fontWeight: 500, fontSize: 14, cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
          boxShadow: active === t.key ? "0 1px 3px rgba(0,0,0,0.08)" : "none",
        }}>{t.icon} {t.label}</button>
      ))}
    </div>
  );
}

function StatCard({ label, value, sub, icon, accent }) {
  return (
    <div style={{
      background: C.white, borderRadius: 14, padding: "22px 24px", flex: 1,
      borderTop: `3px solid ${accent}`,
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ color: C.gray600, fontSize: 14, fontWeight: 500 }}>{label}</div>
        {icon && <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: accent, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16
        }}>{icon}</div>}
      </div>
      <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 30, fontWeight: 700, color: icon ? C.gray800 : accent }}>{value}</span>
        {sub && <span style={{ color: C.gray400, fontSize: 13 }}>{sub}</span>}
      </div>
      {!icon && <div style={{ marginTop: 2 }}/>}
    </div>
  );
}

function Badge({ text, color }) {
  const bg = color + "22";
  return (
    <span style={{
      background: bg, color: color, fontSize: 12, fontWeight: 600,
      padding: "3px 10px", borderRadius: 20, border: `1px solid ${color}44`
    }}>{text}</span>
  );
}

function SectionBar({ color }) {
  return <div style={{ height: 3, background: `linear-gradient(90deg, ${color}, ${C.pink})`, borderRadius: 2, marginBottom: 16 }} />;
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [tab, setTab] = useState("student");
  const [form, setForm] = useState({ name: "", id: "", email: "", password: "" });

  const isAdmin = tab === "admin";

  const handleSubmit = () => {
    onLogin(tab, {
      name: form.name || (tab === "admin" ? "Admin" : "Student"),
      email: form.email,
      id: form.id,
    });
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "linear-gradient(135deg, #4F0DA3 0%, #7C3AED 50%, #C026D3 100%)",
      fontFamily: "'Segoe UI', system-ui, sans-serif",
    }}>
      <div style={{
        background: C.white, borderRadius: 20, padding: "40px 36px", width: 420,
        boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
      }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 18, background: C.purple,
            margin: "0 auto 14px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32
          }}>🎓</div>
          <div style={{ fontSize: 26, fontWeight: 800, color: C.purple }}>EduFeedback</div>
          <div style={{ color: C.gray400, fontSize: 14, marginTop: 4 }}>Modern feedback platform for educational excellence</div>
        </div>

        {/* Tab toggle */}
        <div style={{
          display: "flex", background: C.gray100, borderRadius: 10, padding: 4, marginBottom: 20
        }}>
          {["student", "admin"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              flex: 1, padding: "9px 0", borderRadius: 8, border: "none", cursor: "pointer",
              background: tab === t ? C.white : "transparent",
              color: tab === t ? C.gray800 : C.gray400,
              fontWeight: tab === t ? 700 : 500, fontSize: 14,
              boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
              transition: "all 0.2s",
              textTransform: "capitalize",
            }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
          ))}
        </div>

        {isAdmin && (
          <div style={{
            background: "#FEF3C7", border: "1px solid #FCD34D", borderRadius: 10,
            padding: "12px 14px", marginBottom: 18, display: "flex", gap: 8, alignItems: "flex-start"
          }}>
            <span>🔒</span>
            <span style={{ fontSize: 13, color: "#92400E" }}>Admin login requires additional authentication for security.</span>
          </div>
        )}

        <Field label="Full Name" placeholder="Enter your name" value={form.name} onChange={v => setForm({ ...form, name: v })} />
        <Field
          label={isAdmin ? "Faculty ID" : "Student College ID"}
          placeholder={isAdmin ? "Enter your faculty ID" : "Enter your college ID"}
          value={form.id} onChange={v => setForm({ ...form, id: v })}
        />
        <Field label="Email" placeholder={isAdmin ? "admin@university.edu" : "student@university.edu"} value={form.email} onChange={v => setForm({ ...form, email: v })} type="email" />
        {isAdmin && (
          <Field label="Password" placeholder="Enter your password" sub="Minimum 8 characters required" value={form.password} onChange={v => setForm({ ...form, password: v })} type="password" />
        )}

        <button onClick={handleSubmit} style={{
          width: "100%", padding: "13px", borderRadius: 10, border: "none",
          background: "#374151", color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer",
          marginTop: 4, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 6
        }}>
          {isAdmin ? "🔒 Secure Admin Sign In" : "Sign In as Student"}
        </button>
        <button onClick={handleSubmit} style={{
          width: "100%", padding: "13px", borderRadius: 10, border: `1px solid ${C.gray200}`,
          background: C.white, color: C.gray800, fontSize: 15, fontWeight: 600, cursor: "pointer"
        }}>
          Demo {isAdmin ? "Admin" : "Student"} Login
        </button>
      </div>
    </div>
  );
}

function Field({ label, placeholder, value, onChange, type = "text", sub }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: C.gray800, marginBottom: 6 }}>{label}</label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: "100%", padding: "11px 14px", borderRadius: 8, border: `1px solid ${C.gray200}`,
          background: C.gray50, fontSize: 14, color: C.gray800, outline: "none",
          boxSizing: "border-box",
        }}
      />
      {sub && <div style={{ fontSize: 11, color: C.gray400, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ─── ADMIN OVERVIEW ───────────────────────────────────────────────────────────
function AdminOverview() {
  const activeForms = forms.filter(f => f.status === "active");
  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.purple }}>Dashboard Overview</div>
        <div style={{ color: C.gray400, fontSize: 14, marginTop: 2 }}>Monitor feedback collection and engagement metrics</div>
      </div>

      <div style={{ display: "flex", gap: 20, marginBottom: 28 }}>
        <StatCard label="Total Forms" value="5" sub="4 currently active" icon="📄" accent={C.teal} />
        <StatCard label="Total Responses" value="8" sub="Across all forms" icon="✅" accent={C.green} />
        <StatCard label="Average Rating" value="4.6" sub="Out of 5 stars" icon="📈" accent={C.amber} />
        <StatCard label="Response Rate" value="16%" sub="Student participation" icon="⏰" accent={C.pink} />
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        {/* Recent Activity */}
        <div style={{ flex: 1, background: C.white, borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 4, height: 20, background: C.green, borderRadius: 2 }} />
            <div style={{ fontWeight: 700, fontSize: 16 }}>Recent Activity</div>
          </div>
          <div style={{ color: C.gray400, fontSize: 13, marginBottom: 16 }}>Latest feedback submissions</div>
          {recentActivity.map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: i < recentActivity.length - 1 ? `1px solid ${C.gray100}` : "none" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#D1FAE5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✅</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.gray800 }}>{a.title}</div>
                <div style={{ fontSize: 12, color: C.gray400 }}>New response received • {a.date}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Forms */}
        <div style={{ flex: 1, background: C.white, borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 4, height: 20, background: C.teal, borderRadius: 2 }} />
            <div style={{ fontWeight: 700, fontSize: 16 }}>Active Forms</div>
          </div>
          <div style={{ color: C.gray400, fontSize: 13, marginBottom: 16 }}>Currently collecting feedback</div>
          {activeForms.map((f, i) => (
            <div key={f.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 0", borderBottom: i < activeForms.length - 1 ? `1px solid ${C.gray100}` : "none" }}>
              <div style={{ width: 30, height: 30, borderRadius: 8, background: "#EDE9FE", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📄</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.gray800 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: C.gray400 }}>{f.course} • {f.responses} responses</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN FEEDBACK FORMS ─────────────────────────────────────────────────────
function AdminForms() {
  const [formList, setFormList] = useState(forms);

  const deleteForm = (id) => setFormList(f => f.filter(x => x.id !== id));

  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.gray800 }}>Feedback Forms</div>
        <button style={{
          display: "flex", alignItems: "center", gap: 6, background: C.gray800,
          color: "#fff", border: "none", borderRadius: 10, padding: "10px 20px", fontWeight: 700, fontSize: 14, cursor: "pointer"
        }}>+ Create New Form</button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {formList.map((f, i) => (
          <div key={f.id}>
            <SectionBar color={f.status === "active" ? C.purple : C.gray400} />
            <div style={{ background: C.white, borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, fontSize: 16 }}>{f.title}</span>
                    <Badge text={f.status} color={f.status === "active" ? C.green : C.red} />
                  </div>
                  <div style={{ color: C.gray400, fontSize: 13, marginBottom: 16 }}>{f.description}</div>
                  <div style={{ display: "flex", gap: 40, marginBottom: 12 }}>
                    <div>
                      <div style={{ fontSize: 12, color: C.gray400 }}>👤 Course</div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{f.course}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: C.gray400 }}>👤 Instructor</div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{f.instructor}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: 12, color: C.gray400 }}>📅 Deadline</div>
                      <div style={{ fontWeight: 600, fontSize: 14, marginTop: 2 }}>{f.deadline}</div>
                    </div>
                  </div>
                  <div style={{ borderTop: `1px solid ${C.gray100}`, paddingTop: 12, color: C.gray400, fontSize: 13 }}>
                    {f.questions} questions • Created on {f.created}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8, marginLeft: 16 }}>
                  <button style={{ background: C.gray50, border: `1px solid ${C.gray200}`, borderRadius: 8, padding: "8px 10px", cursor: "pointer", fontSize: 16 }}>✏️</button>
                  <button onClick={() => deleteForm(f.id)} style={{ background: "#FFF1F2", border: "1px solid #FCA5A5", borderRadius: 8, padding: "8px 10px", cursor: "pointer", fontSize: 16 }}>🗑️</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── ADMIN ANALYTICS ──────────────────────────────────────────────────────────
function AdminAnalytics() {
  const [selected, setSelected] = useState("Mid-Semester Course Evaluation");

  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <div style={{ fontSize: 24, fontWeight: 800, color: C.gray800 }}>Feedback Analytics</div>
          <div style={{ color: C.gray400, fontSize: 14, marginTop: 2 }}>Insights and trends from student feedback</div>
        </div>
        <select
          value={selected} onChange={e => setSelected(e.target.value)}
          style={{ padding: "9px 16px", borderRadius: 8, border: `1px solid ${C.gray200}`, fontSize: 14, color: C.gray800, background: C.white, cursor: "pointer" }}
        >
          {forms.map(f => <option key={f.id}>{f.title}</option>)}
        </select>
      </div>

      <div style={{ display: "flex", gap: 20, marginBottom: 28 }}>
        <StatCard label="Total Responses" value="5" accent={C.teal} />
        <StatCard label="Average Rating" value="4.55" sub="/ 5.0" accent={C.amber} />
        <StatCard label="Questions" value="6" accent={C.green} />
        <StatCard label="Status" value="Active" accent={C.pink} />
      </div>

      <div style={{ display: "flex", gap: 20 }}>
        <div style={{ flex: 3, background: C.white, borderRadius: 14, padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Average Ratings by Question</div>
          <div style={{ color: C.gray400, fontSize: 13, marginBottom: 20 }}>Performance across different aspects</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={barData} margin={{ top: 5, right: 10, bottom: 60, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={C.gray100} vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: C.gray400 }} angle={-25} textAnchor="end" />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: C.gray400 }} />
              <Tooltip formatter={(v) => v.toFixed(1)} />
              <Bar dataKey="rating" fill="#5B6AE8" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: 2, background: C.white, borderRadius: 14, padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Rating Distribution</div>
          <div style={{ color: C.gray400, fontSize: 13, marginBottom: 20 }}>Breakdown of all ratings received</div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} dataKey="value" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name}: ${value}`}>
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ─── STUDENT FEEDBACK FORMS ───────────────────────────────────────────────────
function StudentForms() {
  const FeedbackCard = ({ form, urgency }) => (
    <div style={{ background: C.white, borderRadius: 14, padding: "22px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
        <span style={{ fontWeight: 700, fontSize: 16 }}>{form.title}</span>
        <Badge text={form.badge} color={form.badgeColor} />
      </div>
      <div style={{ color: C.gray400, fontSize: 13, marginBottom: 16 }}>{form.description}</div>
      <div style={{ display: "flex", gap: 32, marginBottom: 14 }}>
        <span style={{ fontSize: 14, color: C.gray600 }}>👤 Course: <strong>{form.course}</strong></span>
        <span style={{ fontSize: 14, color: C.gray600 }}>📅 Deadline: <strong>{form.deadline}</strong></span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: `1px solid ${C.gray100}`, paddingTop: 14 }}>
        <span style={{ fontSize: 13, color: C.gray400 }}>{form.questions} questions</span>
        <button style={{
          background: C.purple, color: "#fff", border: "none", borderRadius: 8,
          padding: "10px 22px", fontWeight: 700, fontSize: 14, cursor: "pointer"
        }}>Start Feedback</button>
      </div>
    </div>
  );

  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.gray800 }}>Provide Feedback</div>
        <div style={{ color: C.gray400, fontSize: 14, marginTop: 2 }}>Help improve your courses by sharing your feedback</div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
        <span style={{ color: C.red, fontSize: 18 }}>⏰</span>
        <span style={{ fontWeight: 700, fontSize: 17 }}>Due Soon</span>
      </div>
      <SectionBar color={C.red} />
      {studentForms.dueSoon.map(f => <FeedbackCard key={f.id} form={f} />)}

      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, marginTop: 8 }}>
        <span style={{ color: C.amber, fontSize: 18 }}>⏰</span>
        <span style={{ fontWeight: 700, fontSize: 17 }}>Upcoming Feedback</span>
      </div>
      <SectionBar color={C.amber} />
      {studentForms.upcoming.map(f => <FeedbackCard key={f.id} form={f} />)}
    </div>
  );
}

function StudentResults() {
  return (
    <div style={{ padding: "28px 32px" }}>
      <div style={{ fontSize: 24, fontWeight: 800, color: C.gray800, marginBottom: 8 }}>Your Results</div>
      <div style={{ color: C.gray400, fontSize: 14, marginBottom: 24 }}>View feedback you've already submitted</div>
      <div style={{ background: C.white, borderRadius: 14, padding: 32, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>📊</div>
        <div style={{ fontWeight: 700, fontSize: 18, color: C.gray800 }}>No submitted feedback yet</div>
        <div style={{ color: C.gray400, fontSize: 14, marginTop: 6 }}>Once you submit feedback, your responses will appear here.</div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("overview");

  const handleLogin = (r, userData) => {
    setRole(r);
    setUser(userData);
    setTab(r === "admin" ? "overview" : "forms");
  };

  const handleLogout = () => {
    setRole(null);
    setUser(null);
    setTab("overview");
  };

  if (!role) return <Login onLogin={handleLogin} />;

  const adminTabs = [
    { key: "overview", label: "Overview", icon: "⊞" },
    { key: "forms", label: "Feedback Forms", icon: "📄" },
    { key: "analytics", label: "Analytics", icon: "📊" },
  ];

  const studentTabs = [
    { key: "forms", label: "Feedback Forms", icon: "📄" },
    { key: "results", label: "View Results", icon: "📊" },
  ];

  const renderContent = () => {
    if (role === "admin") {
      if (tab === "overview") return <AdminOverview />;
      if (tab === "forms") return <AdminForms />;
      if (tab === "analytics") return <AdminAnalytics />;
    } else {
      if (tab === "forms") return <StudentForms />;
      if (tab === "results") return <StudentResults />;
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'Segoe UI', system-ui, sans-serif" }}>
      <Header role={role} user={user} onLogout={handleLogout} />
      <NavTab tabs={role === "admin" ? adminTabs : studentTabs} active={tab} onChange={setTab} />
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {renderContent()}
      </div>
    </div>
  );
}
