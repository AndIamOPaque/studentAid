import { useState } from "react";
import { CheckCircle, Info, ArrowRight } from "lucide-react";
import { COURSES } from "../data/courses";
import Footer from "../components/Footer";

const TABS = ["Submit a Doubt", "Request Material"];

export default function StudentPortal() {
  const [tab, setTab] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const [form, setForm] = useState({
    name: "",
    batch: "",
    course: "",
    topic: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.batch.trim()) e.batch = "Batch number is required";
    if (!form.course) e.course = "Please select a course";
    if (!form.message.trim()) e.message = "Please write your question";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setErrors({});

    // Save to localStorage
    const submissions = JSON.parse(localStorage.getItem("student_submissions") || "[]");
    submissions.unshift({
      id: Date.now(),
      type: tab === 0 ? "Doubt" : "Request",
      name: form.name || "Anonymous",
      batch: form.batch,
      course: form.course,
      topic: form.topic,
      message: form.message,
      date: new Date().toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
      status: "New",
    });
    localStorage.setItem("student_submissions", JSON.stringify(submissions));
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setForm({ name: "", batch: "", course: "", topic: "", message: "" });
    setCharCount(0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-2xl mx-auto w-full px-6 pt-28 pb-20">
        {/* Header */}
        <div className="text-center mb-10 animate-fade-up">
          <h1 className="font-headline font-bold text-on-surface text-4xl md:text-5xl tracking-tight mb-3">
            Student Portal
          </h1>
          <p className="text-secondary font-body text-lg">
            Ask doubts, request resources —{" "}
            <span className="text-primary font-medium">no WhatsApp needed.</span>
          </p>
        </div>

        {submitted ? (
          <SuccessCard onReset={handleReset} />
        ) : (
          <div className="bg-surface-lowest rounded-2xl overflow-hidden animate-fade-up delay-1"
            style={{ boxShadow: "0 4px 32px rgba(39,102,116,0.08)" }}>
            {/* Tabs */}
            <div className="flex gap-1 p-1.5 bg-surface-high rounded-t-2xl">
              {TABS.map((t, i) => (
                <button
                  key={t}
                  onClick={() => setTab(i)}
                  className={`flex-1 py-3 px-4 text-sm font-body font-medium rounded-xl transition-all duration-200
                    ${tab === i
                      ? "bg-surface-lowest text-on-surface tab-active"
                      : "text-secondary hover:bg-surface-container"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-7 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <Field label="Name (optional)" error={null}>
                  <input
                    type="text"
                    placeholder="Anonymous"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </Field>
                <Field label="Batch Number *" error={errors.batch}>
                  <input
                    type="text"
                    placeholder="e.g. 2022-26"
                    value={form.batch}
                    onChange={(e) => { setForm({ ...form, batch: e.target.value }); setErrors({ ...errors, batch: null }); }}
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Course *" error={errors.course}>
                <select
                  value={form.course}
                  onChange={(e) => { setForm({ ...form, course: e.target.value }); setErrors({ ...errors, course: null }); }}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">Select a course…</option>
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>{c.title}</option>
                  ))}
                </select>
              </Field>

              <Field
                label={tab === 0 ? "Chapter / Topic (optional)" : "What are you looking for?"}
                error={null}
              >
                <input
                  type="text"
                  placeholder={tab === 0 ? "e.g. Closures, Async/Await…" : "e.g. Practice problems for Module 2"}
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className={inputClass}
                />
              </Field>

              <Field
                label={tab === 0 ? "Your Question *" : "Details *"}
                error={errors.message}
                right={<span className="text-xs text-outline font-body">{charCount} / 500</span>}
              >
                <textarea
                  rows={5}
                  maxLength={500}
                  placeholder={tab === 0
                    ? "Be descriptive to get the best answer…"
                    : "Describe what material you need and why…"}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    setCharCount(e.target.value.length);
                    setErrors({ ...errors, message: null });
                  }}
                  className={`${inputClass} resize-none`}
                />
              </Field>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl font-body font-bold text-base
                    bg-gradient-to-br from-tertiary-container to-tertiary text-on-tertiary-container
                    hover:opacity-90 active:scale-[0.98] transition-all duration-200"
                  style={{ boxShadow: "0 4px 16px rgba(115,91,43,0.2)" }}
                >
                  {tab === 0 ? "Send Doubt" : "Send Request"}
                  <ArrowRight size={18} />
                </button>
                <p className="mt-4 text-center text-xs text-secondary/70 font-body italic flex items-center justify-center gap-1.5">
                  <Info size={13} />
                  Your submission is anonymous if you don't enter your name.
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function Field({ label, error, right, children }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between ml-1">
        <label className="text-sm font-body font-medium text-secondary">{label}</label>
        {right}
      </div>
      {children}
      {error && <p className="text-xs text-red-500 font-body ml-1">{error}</p>}
    </div>
  );
}

function SuccessCard({ onReset }) {
  return (
    <div className="bg-surface-lowest rounded-2xl p-12 text-center animate-fade-up"
      style={{ boxShadow: "0 4px 32px rgba(39,102,116,0.08)" }}>
      <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={32} className="text-green-500" />
      </div>
      <h2 className="font-headline font-bold text-on-surface text-2xl mb-2 tracking-tight">Got it!</h2>
      <p className="text-secondary font-body text-sm mb-8 max-w-xs mx-auto">
        Your submission has been recorded. We'll look into it and get back to you.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-3 rounded-xl bg-primary text-white font-body font-medium text-sm
          hover:bg-primary-dark transition-all active:scale-95"
      >
        Submit another
      </button>
    </div>
  );
}

const inputClass = `w-full px-4 py-3 bg-surface-container rounded-xl text-sm font-body text-on-surface
  focus:ring-2 focus:ring-primary/30 outline-none placeholder:text-outline/60
  transition-all duration-200`;
