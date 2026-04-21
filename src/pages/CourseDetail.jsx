import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  FileText,
  Video,
  Download,
  ArrowLeft,
  ArrowRight,
  Play,
} from "lucide-react";
import { getCourseById } from "../data/courses";
import Footer from "../components/Footer";

export default function CourseDetail() {
  const { courseId } = useParams();
  const course = getCourseById(courseId);

  const [openModules, setOpenModules] = useState({ m1: true });
  const [activeTopic, setActiveTopic] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-headline font-bold text-2xl mb-2">Course not found</p>
          <Link to="/courses" className="text-primary text-sm">← Back to courses</Link>
        </div>
      </div>
    );
  }

  const toggleModule = (id) =>
    setOpenModules((prev) => ({ ...prev, [id]: !prev[id] }));

  // Flat list of all topics for prev/next
  const allTopics = course.modules.flatMap((m) => m.topics);
  const activeIndex = activeTopic ? allTopics.findIndex((t) => t.id === activeTopic.id) : -1;
  const prevTopic = activeIndex > 0 ? allTopics[activeIndex - 1] : null;
  const nextTopic = activeIndex < allTopics.length - 1 ? allTopics[activeIndex + 1] : null;

  const handleTopicSelect = (topic, mod) => {
    setActiveTopic({ ...topic, moduleName: mod.title });
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-1 flex pt-16" style={{ height: "calc(100vh - 0px)" }}>
        {/* Sidebar */}
        <aside
          className={`
            ${sidebarOpen ? "w-72" : "w-0 overflow-hidden"}
            shrink-0 bg-surface-low border-r border-outline-variant/20
            flex flex-col transition-all duration-300
            fixed lg:relative top-16 bottom-0 left-0 z-40 lg:z-auto
          `}
          style={{ height: "calc(100vh - 64px)", overflowY: "auto" }}
        >
          {/* Course header */}
          <div className="p-5 border-b border-outline-variant/20">
            <div className="flex items-center gap-2 mb-3">
              <Link to="/courses" className="text-outline hover:text-primary transition-colors">
                <ArrowLeft size={16} />
              </Link>
              <span className="text-xs text-outline font-body uppercase tracking-widest">Curriculum</span>
              <span className="ml-auto px-2 py-0.5 rounded bg-surface-container text-xs text-outline font-mono">v1.0</span>
            </div>
            <h2 className="font-headline font-bold text-on-surface text-base tracking-tight leading-snug">
              {course.title}
            </h2>
          </div>

          {/* Tree */}
          <div className="flex-1 py-3">
            {course.modules.map((mod) => (
              <div key={mod.id}>
                {/* Module row */}
                <button
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-body font-medium text-on-surface
                    hover:bg-surface-container transition-colors text-left"
                >
                  {openModules[mod.id] ? (
                    <ChevronDown size={14} className="text-outline shrink-0" />
                  ) : (
                    <ChevronRight size={14} className="text-outline shrink-0" />
                  )}
                  {openModules[mod.id] ? (
                    <FolderOpen size={15} className="text-primary shrink-0" />
                  ) : (
                    <Folder size={15} className="text-outline shrink-0" />
                  )}
                  <span className="truncate">{mod.title}</span>
                </button>

                {/* Topics */}
                {openModules[mod.id] && (
                  <div>
                    {mod.topics.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => handleTopicSelect(topic, mod)}
                        className={`w-full flex items-center gap-2 pl-10 pr-4 py-2.5 text-sm font-body text-left
                          tree-item ${activeTopic?.id === topic.id ? "active" : "text-secondary"}`}
                      >
                        {topic.tags.includes("Video") ? (
                          <Video size={13} className="shrink-0 text-primary" />
                        ) : (
                          <FileText size={13} className="shrink-0 text-outline" />
                        )}
                        <span className="truncate">{topic.title}</span>
                      </button>
                    ))}

                    {/* Draft placeholder */}
                    <div className="pl-10 pr-4 py-2.5 text-xs text-outline/50 font-body italic">
                      Draft new topic...
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Download all */}
          <div className="p-4 border-t border-outline-variant/20">
            <button className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-body font-semibold
              text-primary uppercase tracking-widest hover:bg-surface-container rounded-lg transition-colors">
              <Download size={13} /> Download Assets
            </button>
          </div>
        </aside>

        {/* Sidebar toggle for mobile */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden fixed bottom-6 left-4 z-50 w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg"
        >
          {sidebarOpen ? <ArrowLeft size={18} /> : <Folder size={18} />}
        </button>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto bg-surface">
          {activeTopic ? (
            <TopicView
              topic={activeTopic}
              prevTopic={prevTopic}
              nextTopic={nextTopic}
              allTopics={allTopics}
              activeIndex={activeIndex}
              onSelectTopic={(t) => {
                const mod = course.modules.find((m) => m.topics.some((tp) => tp.id === t.id));
                if (mod) handleTopicSelect(t, mod);
              }}
            />
          ) : (
            <WelcomePanel
              course={course}
              firstTopic={allTopics[0]}
              onStart={() => {
                const mod = course.modules[0];
                handleTopicSelect(mod.topics[0], mod);
              }}
            />
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

function WelcomePanel({ course, onStart }) {
  return (
    <div className="flex items-center justify-center min-h-full p-10">
      <div className="text-center max-w-md animate-fade-up">
        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
          <BookOpenIcon />
        </div>
        <h2 className="font-headline font-bold text-on-surface text-2xl mb-3 tracking-tight">
          {course.title}
        </h2>
        <p className="text-secondary font-body text-sm leading-relaxed mb-8">
          {course.description}
        </p>
        <div className="flex justify-center gap-6 text-xs text-outline font-body mb-8">
          <span>{course.modules.length} Modules</span>
          <span>•</span>
          <span>{course.modules.flatMap((m) => m.topics).length} Topics</span>
          <span>•</span>
          <span>{course.resources} Resources</span>
        </div>
        <button
          onClick={onStart}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-body font-semibold
            hover:bg-primary-dark transition-all active:scale-95"
        >
          Start with Chapter 1 <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}

function TopicView({ topic, prevTopic, nextTopic, allTopics, activeIndex, onSelectTopic }) {
  return (
    <div className="max-w-4xl mx-auto px-6 md:px-10 py-8 animate-fade-in">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs font-body text-outline mb-6 uppercase tracking-widest">
        <span className="text-primary">{topic.moduleName}</span>
        <ChevronRight size={12} />
        <span>Topic Editor</span>
        <span className="ml-auto flex items-center gap-1.5 text-green-600">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Saved
        </span>
      </div>

      {/* Topic title */}
      <h1 className="font-headline font-bold text-on-surface text-3xl md:text-4xl tracking-tight mb-2">
        {topic.title}
      </h1>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-8">
        {topic.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 rounded-full bg-surface-container text-secondary text-xs font-body font-medium">
            {tag}
          </span>
        ))}
        <span className="ml-auto text-xs text-outline font-body self-center">
          Lesson {activeIndex + 1} of {allTopics.length}
        </span>
      </div>

      {/* Video */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
            <Play size={13} className="text-primary" />
          </div>
          <h2 className="font-headline font-semibold text-on-surface text-lg">Video Lesson</h2>
        </div>

        {topic.youtubeId ? (
          <div className="rounded-2xl overflow-hidden bg-on-surface"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.12)" }}>
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe
                src={`https://www.youtube.com/embed/${topic.youtubeId}`}
                title={topic.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              />
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-surface-container p-12 text-center">
            <p className="text-outline font-body text-sm">No video for this topic yet</p>
          </div>
        )}
      </div>

      {/* Concept highlight */}
      {topic.description && (
        <div className="mb-8 p-5 rounded-xl bg-primary/5 border-l-4 border-primary">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm">💡</span>
            <span className="font-headline font-semibold text-on-surface text-sm">Core Concept</span>
          </div>
          <p className="font-body text-secondary text-sm leading-relaxed">{topic.description}</p>
        </div>
      )}

      {/* Download card */}
      <div className="mb-10">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-7 h-7 rounded-lg bg-tertiary-container flex items-center justify-center">
            <Download size={13} className="text-on-tertiary-container" />
          </div>
          <h2 className="font-headline font-semibold text-on-surface text-lg">Downloadable Asset</h2>
        </div>

        {topic.driveFileId ? (
          <div className="flex items-center justify-between p-5 rounded-xl bg-surface-lowest border border-outline-variant/30">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                <span className="text-sm">📄</span>
              </div>
              <div>
                <p className="font-body font-medium text-on-surface text-sm">Class Notes — {topic.title}</p>
                <p className="text-xs text-outline font-body">PDF Document</p>
              </div>
            </div>
            <a
              href={`https://drive.google.com/uc?export=download&id=${topic.driveFileId}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-body font-medium
                hover:bg-primary-dark transition-all active:scale-95"
            >
              <Download size={14} /> Download
            </a>
          </div>
        ) : (
          <div className="p-5 rounded-xl bg-surface-container">
            <div className="mb-3">
              <label className="block text-xs text-secondary font-body mb-2">Google Drive File ID</label>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  placeholder="e.g. 1BxiMVs0Xrb5pnx7IiqP80R100_w3WlQZ"
                  className="flex-1 px-3 py-2.5 rounded-lg bg-surface-highest text-sm font-mono text-on-surface
                    focus:ring-2 focus:ring-primary/30 outline-none placeholder:text-outline/50"
                  readOnly
                />
                <button className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-outline-variant/40 text-sm font-body text-secondary hover:bg-surface-high transition-colors">
                  <Download size={14} /> Test Download
                </button>
              </div>
              <p className="mt-2 text-xs text-outline font-body flex items-center gap-1">
                <span>ℹ️</span> Notes not uploaded yet for this topic.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Prev / Next */}
      <div className="flex items-center justify-between pt-6 border-t border-outline-variant/20">
        {prevTopic ? (
          <button
            onClick={() => onSelectTopic(prevTopic)}
            className="flex items-center gap-2 text-sm font-body text-secondary hover:text-primary transition-colors"
          >
            <ArrowLeft size={15} /> {prevTopic.title}
          </button>
        ) : <div />}
        {nextTopic ? (
          <button
            onClick={() => onSelectTopic(nextTopic)}
            className="flex items-center gap-2 text-sm font-body text-primary font-medium hover:text-primary-dark transition-colors"
          >
            {nextTopic.title} <ArrowRight size={15} />
          </button>
        ) : <div />}
      </div>
    </div>
  );
}

// Inline icon to avoid import issue
function BookOpenIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#276674" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  );
}
