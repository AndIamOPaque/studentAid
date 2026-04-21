import { useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight } from "lucide-react";
import { COURSES } from "../data/courses";
import Footer from "../components/Footer";

const FILTERS = ["All", "Sem 3", "Sem 5", "Electives"];

export default function CoursesHub() {
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All"
    ? COURSES
    : COURSES.filter((c) => c.semester === filter);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 md:px-10 pt-28 pb-20">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <h1 className="font-headline font-bold text-on-surface text-4xl md:text-5xl tracking-tight mb-3">
            My Courses
          </h1>
          <p className="text-secondary font-body text-lg max-w-xl">
            Access your technical curriculum and engineering blueprints.
            Track your progress across all active subjects.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-10 animate-fade-up delay-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200
                ${filter === f
                  ? "bg-on-surface text-white"
                  : "bg-surface-container text-secondary hover:bg-surface-high hover:text-on-surface"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} delay={i + 1} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <div className="text-5xl mb-4">📭</div>
            <p className="font-headline font-semibold text-on-surface text-xl mb-2">No courses yet</p>
            <p className="text-secondary font-body text-sm">Check back soon or try a different filter.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

function CourseCard({ course, delay }) {
  const pct = Math.round((course.topicsCompleted / course.totalTopics) * 100);
  return (
    <div
      className={`bg-surface-lowest rounded-2xl overflow-hidden group animate-fade-up delay-${delay}`}
      style={{ boxShadow: "0 2px 16px rgba(39,102,116,0.07)" }}
    >
      <div className="h-1 bg-gradient-to-r from-primary to-primary-light" />
      <div className="p-8">
        <div className="flex items-start justify-between mb-4">
          <span className="px-2.5 py-1 rounded-md bg-tertiary-container text-on-tertiary-container text-xs font-semibold tracking-wide">
            {course.code}
          </span>
          <span className="text-xs text-outline font-body">{course.semester}</span>
        </div>

        <h3 className="font-headline font-bold text-on-surface text-2xl mb-2 tracking-tight">
          {course.title}
        </h3>
        <p className="text-secondary font-body text-sm leading-relaxed mb-6">
          {course.description}
        </p>

        <div className="flex items-center gap-5 text-xs text-outline font-body mb-4">
          <span className="flex items-center gap-1.5">
            <BookOpen size={13} /> {course.chapters} Chapters
          </span>
          <span>📎 {course.resources} Resources</span>
        </div>

        <div className="mb-7">
          <div className="flex justify-between text-xs font-body text-outline mb-1.5">
            <span>{course.topicsCompleted} TOPICS COMPLETED</span>
            <span>{pct}%</span>
          </div>
          <div className="h-1.5 bg-surface-container rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <Link
          to={`/courses/${course.id}`}
          className="flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-widest
            hover:gap-3 transition-all duration-200"
        >
          Open Course <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
