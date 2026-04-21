import { Link } from "react-router-dom";
import { ArrowRight, Rocket, BookOpen, MessageSquare, ChevronRight } from "lucide-react";
import { COURSES } from "../data/courses";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative bg-on-surface overflow-hidden pt-32 pb-24 px-6">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "linear-gradient(rgba(148,208,224,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(148,208,224,0.3) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-on-surface/80 pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/20 text-primary-light text-xs font-body font-medium mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-light" />
            Curriculum · Notes · Doubts — all in one place
          </div>

          <h1 className="font-headline font-bold text-white text-5xl md:text-7xl tracking-tight leading-none mb-6 animate-fade-up delay-1">
            Learn.{" "}
            <span className="text-primary-light">Build.</span>{" "}
            Grow.
          </h1>

          <p className="text-white/60 font-body text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-up delay-2">
            Master modern engineering with a curriculum designed by your instructor.
            Access notes, videos, and submit doubts — without the WhatsApp chaos.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-3">
            <Link
              to="/courses"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-white font-body font-semibold
                hover:bg-primary-dark transition-all duration-200 active:scale-95"
            >
              Browse Courses <ArrowRight size={18} />
            </Link>
            <Link
              to="/portal"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/20 text-white font-body font-medium
                hover:bg-white/10 transition-all duration-200 active:scale-95"
            >
              Submit a Doubt
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-surface-low border-b border-outline-variant/20">
        <div className="max-w-4xl mx-auto px-6 py-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            ["📚", "2 Courses"],
            ["👥", "210 Students"],
            ["🎬", "12+ Videos"],
            ["📄", "Free Notes"],
          ].map(([icon, label]) => (
            <div key={label} className="flex items-center gap-2.5">
              <span className="text-xl">{icon}</span>
              <span className="font-headline font-semibold text-on-surface text-sm">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-headline font-bold text-on-surface text-3xl md:text-4xl tracking-tight">
                Courses
              </h2>
              <p className="text-secondary font-body mt-2">
                Intensive modules designed to build real skills.
              </p>
            </div>
            <Link to="/courses" className="hidden md:flex items-center gap-1 text-primary text-sm font-medium font-body hover:gap-2 transition-all">
              View all <ChevronRight size={16} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {COURSES.map((course, i) => (
              <CourseCard key={course.id} course={course} delay={i + 1} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 px-6 bg-surface-low">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline font-bold text-on-surface text-3xl tracking-tight mb-2">
            The Learning Pipeline
          </h2>
          <div className="w-12 h-0.5 bg-primary mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "Pick your course", desc: "Browse the curated curriculum and choose your subject." },
              { icon: Rocket, title: "Access notes & videos", desc: "Watch embedded lectures and download class notes directly." },
              { icon: MessageSquare, title: "Ask doubts anytime", desc: "Submit questions through the portal. No WhatsApp needed." },
            ].map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="flex flex-col items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Icon size={24} className="text-primary" />
                </div>
                <h3 className="font-headline font-semibold text-on-surface text-lg">{title}</h3>
                <p className="text-secondary font-body text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl bg-primary p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8"
            style={{ background: "linear-gradient(135deg, #1a4a54 0%, #276674 60%, #95d0e0 100%)" }}>
            <div>
              <h2 className="font-headline font-bold text-white text-2xl md:text-3xl tracking-tight mb-2">
                Got a question?<br />
                <span className="text-white/80">Don't spam WhatsApp.</span>
              </h2>
              <p className="text-white/60 font-body text-sm max-w-xs">
                Your queries are tracked, documented, and resolved.
              </p>
            </div>
            <Link
              to="/portal"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white text-primary font-body font-semibold whitespace-nowrap
                hover:bg-surface-low transition-all duration-200 active:scale-95 shrink-0"
            >
              <Rocket size={18} /> Student Portal
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function CourseCard({ course, delay }) {
  const pct = Math.round((course.topicsCompleted / course.totalTopics) * 100);
  return (
    <div className={`bg-surface-lowest rounded-2xl overflow-hidden group animate-fade-up delay-${delay}`}
      style={{ boxShadow: "0 2px 16px rgba(39,102,116,0.07)" }}>
      {/* Top color strip */}
      <div className="h-1 bg-gradient-to-r from-primary to-primary-light" />
      <div className="p-7">
        <div className="flex items-start justify-between mb-4">
          <span className="px-2.5 py-1 rounded-md bg-tertiary-container text-on-tertiary-container text-xs font-label font-semibold tracking-wide">
            {course.code}
          </span>
          <span className="text-xs text-outline font-body">{course.tag}</span>
        </div>

        <h3 className="font-headline font-bold text-on-surface text-xl mb-2 tracking-tight">
          {course.title}
        </h3>
        <p className="text-secondary font-body text-sm leading-relaxed mb-6 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center gap-5 text-xs text-outline font-body mb-4">
          <span className="flex items-center gap-1.5">
            <BookOpen size={13} /> {course.chapters} Chapters
          </span>
          <span className="flex items-center gap-1.5">
            📎 {course.resources} Resources
          </span>
        </div>

        <div className="mb-5">
          <div className="flex justify-between text-xs font-body text-outline mb-1.5">
            <span>{course.topicsCompleted} TOPICS COMPLETED</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1 bg-surface-container rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="flex items-center gap-1.5 text-primary text-sm font-body font-semibold uppercase tracking-widest
            hover:gap-3 transition-all duration-200 group-hover:text-primary-dark"
        >
          Open Course <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
