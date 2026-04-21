import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Download, Eye, BookOpen, MessageSquare, Clock, ChevronDown, X } from "lucide-react";
import { COURSES } from "../data/courses";
import Footer from "../components/Footer";

const ADMIN_PASSWORD = "studio2024";

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("admin_auth") === "1");
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem("admin_auth", "1");
      setAuthed(true);
    } else {
      setPwError(true);
      setTimeout(() => setPwError(false), 2000);
    }
  };

  if (!authed) return <PasswordGate pw={pw} setPw={setPw} error={pwError} onSubmit={handleLogin} />;
  return <Dashboard onLogout={() => { sessionStorage.removeItem("admin_auth"); setAuthed(false); }} />;
}

function PasswordGate({ pw, setPw, error, onSubmit }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-surface px-6">
      <div className="w-full max-w-sm animate-fade-up">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
            <BookOpen size={20} className="text-white" />
          </div>
          <h1 className="font-headline font-bold text-on-surface text-2xl tracking-tight">Admin Access</h1>
          <p className="text-secondary font-body text-sm mt-1">Technical Studio — Lead Educator</p>
        </div>

        <form onSubmit={onSubmit} className="bg-surface-lowest rounded-2xl p-7 space-y-5"
          style={{ boxShadow: "0 4px 32px rgba(39,102,116,0.1)" }}>
          <div>
            <label className="text-sm font-body font-medium text-secondary block mb-1.5">Password</label>
            <input
              type="password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Enter admin password"
              className={`w-full px-4 py-3 rounded-xl text-sm font-body outline-none transition-all
                bg-surface-container text-on-surface placeholder:text-outline/50
                ${error ? "ring-2 ring-red-400" : "focus:ring-2 focus:ring-primary/30"}`}
            />
            {error && <p className="text-xs text-red-500 font-body mt-1">Incorrect password</p>}
          </div>
          <button type="submit"
            className="w-full py-3 rounded-xl bg-primary text-white font-body font-semibold text-sm
              hover:bg-primary-dark transition-all active:scale-95">
            Enter Dashboard
          </button>
          <p className="text-center text-xs text-outline font-body">Demo password: <code className="bg-surface-container px-1.5 py-0.5 rounded">studio2024</code></p>
        </form>
      </div>
    </div>
  );
}

function Dashboard({ onLogout }) {
  const [submissions, setSubmissions] = useState(() =>
    JSON.parse(localStorage.getItem("student_submissions") || "[]")
  );
  const [filter, setFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All Courses");
  const [expanded, setExpanded] = useState(null);
  const [activeNav, setActiveNav] = useState("dashboard");

  const doubts = submissions.filter((s) => s.type === "Doubt").length;
  const requests = submissions.filter((s) => s.type === "Request" && s.status === "New").length;

  const allTopics = COURSES.flatMap((c) => c.modules.flatMap((m) => m.topics)).length;

  const filtered = submissions.filter((s) => {
    const typeMatch = filter === "All" || s.type === filter.replace("Doubts", "Doubt").replace("Requests", "Request");
    const courseMatch = courseFilter === "All Courses" || s.course === courseFilter;
    return typeMatch && courseMatch;
  });

  const markSeen = (id) => {
    const updated = submissions.map((s) => s.id === id ? { ...s, status: "Seen" } : s);
    setSubmissions(updated);
    localStorage.setItem("student_submissions", JSON.stringify(updated));
  };

  const markAllSeen = () => {
    const updated = submissions.map((s) => ({ ...s, status: "Seen" }));
    setSubmissions(updated);
    localStorage.setItem("student_submissions", JSON.stringify(updated));
  };

  const exportCSV = () => {
    const rows = [["Type", "Name", "Batch", "Course", "Topic", "Message", "Date", "Status"],
      ...submissions.map((s) => [s.type, s.name, s.batch, s.course, s.topic, `"${s.message}"`, s.date, s.status])];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "submissions.csv";
    a.click();
  };

  // Seed demo data if empty
  useEffect(() => {
    if (submissions.length === 0) {
      const demo = [
        { id: 1, type: "Doubt", name: "Anonymous", batch: "2022-26", course: "JavaScript Core Concepts", topic: "Closures", message: "Can you explain how closures work with a real example? I'm confused about the scope chain.", date: "Oct 24, 10:30 AM", status: "New" },
        { id: 2, type: "Request", name: "Priya K.", batch: "2023-27", course: "HTML Fundamentals", topic: "", message: "Need notes for Module 3 Forms section. The ones on Drive seem outdated.", date: "Oct 23, 04:15 PM", status: "Seen" },
        { id: 3, type: "Doubt", name: "Anonymous", batch: "2022-26", course: "JavaScript Core Concepts", topic: "Async/Await", message: "Async/Await error handling — when do I use try/catch vs .catch()?", date: "Oct 23, 09:00 AM", status: "New" },
      ];
      setSubmissions(demo);
      localStorage.setItem("student_submissions", JSON.stringify(demo));
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1 pt-16">
        {/* Sidebar */}
        <aside className="w-56 shrink-0 bg-surface-low border-r border-outline-variant/20 fixed left-0 top-16 bottom-0 flex flex-col py-6 px-3">
          <div className="px-3 mb-6">
            <p className="font-headline font-bold text-on-surface text-sm">Admin Workspace</p>
            <p className="text-xs text-outline font-body uppercase tracking-widest mt-0.5">The Kinetic Blueprint</p>
          </div>

          {[
            { id: "dashboard", label: "Dashboard", icon: "📊" },
            { id: "editor", label: "Course Editor", icon: "✏️" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body text-left mb-1 transition-all
                ${activeNav === item.id
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-secondary hover:bg-surface-container"}`}
            >
              <span>{item.icon}</span> {item.label}
            </button>
          ))}

          <div className="mt-auto px-3">
            <div className="flex items-center gap-2.5 mb-4 p-2 rounded-lg bg-surface-container">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold">A</div>
              <div>
                <p className="text-xs font-body font-medium text-on-surface">Admin User</p>
                <p className="text-xs text-outline font-body">Lead Educator</p>
              </div>
            </div>
            <button onClick={onLogout} className="w-full text-xs text-outline font-body hover:text-red-500 transition-colors text-left px-1">
              Log out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 ml-56 p-8 overflow-y-auto">
          {activeNav === "dashboard" ? (
            <DashboardView
              doubts={doubts} requests={requests}
              courses={COURSES.length} topics={allTopics}
              filtered={filtered} filter={filter} setFilter={setFilter}
              courseFilter={courseFilter} setCourseFilter={setCourseFilter}
              expanded={expanded} setExpanded={setExpanded}
              markSeen={markSeen} markAllSeen={markAllSeen}
              exportCSV={exportCSV}
            />
          ) : (
            <CourseEditorView />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function DashboardView({ doubts, requests, courses, topics, filtered, filter, setFilter, courseFilter, setCourseFilter, expanded, setExpanded, markSeen, markAllSeen, exportCSV }) {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="font-headline font-bold text-on-surface text-3xl tracking-tight">Dashboard Overview</h1>
        <p className="text-secondary font-body text-sm mt-1">Recent student interactions across all active courses.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Doubts", value: doubts, icon: "💬", color: "bg-primary/10 text-primary" },
          { label: "Pending Requests", value: requests, icon: "⏳", color: "bg-tertiary-container text-on-tertiary-container" },
          { label: "Total Courses", value: courses, icon: "📚", color: "bg-primary/10 text-primary" },
          { label: "Total Topics", value: topics, icon: "📄", color: "bg-surface-container text-secondary" },
        ].map((s) => (
          <div key={s.label} className="bg-surface-lowest rounded-xl p-5"
            style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
            <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center mb-3 text-base`}>
              {s.icon}
            </div>
            <p className="text-secondary font-body text-xs mb-1">{s.label}</p>
            <p className="font-headline font-bold text-on-surface text-3xl">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Submissions table */}
      <div className="bg-surface-lowest rounded-2xl p-6" style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="font-headline font-semibold text-on-surface text-xl">Recent Submissions</h2>
          <div className="flex flex-wrap items-center gap-2">
            {["All", "Doubts", "Requests"].map((f) => (
              <button key={f} onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-all
                  ${filter === f ? "bg-on-surface text-white" : "border border-outline-variant/40 text-secondary hover:bg-surface-container"}`}>
                {f}
              </button>
            ))}
            <select value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-outline-variant/40 text-xs font-body text-secondary bg-surface-lowest outline-none">
              <option>All Courses</option>
              {COURSES.map((c) => <option key={c.id}>{c.title}</option>)}
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">📭</p>
            <p className="font-body text-secondary text-sm">No submissions yet</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="border-b border-outline-variant/20">
                    {["TYPE", "BATCH", "COURSE", "QUESTION / TOPIC", "DATE", "STATUS"].map((h) => (
                      <th key={h} className="text-left text-xs text-outline uppercase tracking-widest pb-3 pr-4 font-normal">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((s) => (
                    <>
                      <tr key={s.id}
                        onClick={() => setExpanded(expanded === s.id ? null : s.id)}
                        className="border-b border-outline-variant/10 hover:bg-surface-low cursor-pointer transition-colors">
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-1.5">
                            {s.status === "New" && <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                            <span className={s.type === "Doubt" ? "text-primary" : "text-tertiary"}>{s.type}</span>
                          </div>
                        </td>
                        <td className="py-4 pr-4 text-secondary">{s.batch}</td>
                        <td className="py-4 pr-4 font-medium text-on-surface">{s.course}</td>
                        <td className="py-4 pr-4 text-secondary max-w-xs truncate">{s.topic || s.message}</td>
                        <td className="py-4 pr-4 text-outline whitespace-nowrap">{s.date}</td>
                        <td className="py-4">
                          {s.status === "New" ? (
                            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">• New</span>
                          ) : (
                            <span className="text-xs text-outline">Seen</span>
                          )}
                        </td>
                      </tr>
                      {expanded === s.id && (
                        <tr key={`${s.id}-exp`}>
                          <td colSpan={6} className="pb-4 pt-1">
                            <div className="bg-surface-low rounded-xl p-4 flex items-start justify-between gap-4">
                              <div>
                                <p className="text-xs text-outline font-body mb-1 uppercase tracking-widest">Full message</p>
                                <p className="font-body text-sm text-on-surface leading-relaxed">{s.message}</p>
                                <p className="text-xs text-outline mt-2">From: {s.name} · Batch: {s.batch}</p>
                              </div>
                              <div className="flex gap-2 shrink-0">
                                {s.status === "New" && (
                                  <button onClick={() => markSeen(s.id)}
                                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-body hover:bg-primary-dark transition-all">
                                    <Eye size={12} /> Mark Seen
                                  </button>
                                )}
                                <button onClick={() => setExpanded(null)}
                                  className="p-1.5 rounded-lg hover:bg-surface-container text-outline transition-colors">
                                  <X size={14} />
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-outline-variant/20">
              <button onClick={exportCSV}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-outline-variant/40 text-sm font-body text-secondary hover:bg-surface-container transition-all">
                <Download size={14} /> Export CSV
              </button>
              <button onClick={markAllSeen}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-body hover:bg-primary-dark transition-all">
                <Eye size={14} /> Mark All Seen
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function CourseEditorView() {
  return (
    <div className="max-w-5xl">
      <div className="mb-8">
        <h1 className="font-headline font-bold text-on-surface text-3xl tracking-tight">Course Editor</h1>
        <p className="text-secondary font-body text-sm mt-1">
          Manage course structure, YouTube links, and Drive files.
        </p>
      </div>

      <div className="bg-surface-lowest rounded-2xl p-8 text-center" style={{ boxShadow: "0 2px 12px rgba(39,102,116,0.06)" }}>
        <div className="text-5xl mb-4">🚧</div>
        <h2 className="font-headline font-bold text-on-surface text-xl mb-2">Course Editor coming soon</h2>
        <p className="text-secondary font-body text-sm mb-6 max-w-sm mx-auto">
          The full drag-and-drop course editor with YouTube and Drive integration will be built in the next phase.
          For now, edit <code className="bg-surface-container px-1.5 py-0.5 rounded text-xs">src/data/courses.js</code> directly.
        </p>
        <Link to="/courses"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-body font-medium hover:bg-primary-dark transition-all">
          View Courses
        </Link>
      </div>
    </div>
  );
}
