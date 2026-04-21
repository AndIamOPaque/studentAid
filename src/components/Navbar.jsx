import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Menu, X, MessageSquare } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { to: "/courses", label: "Courses" },
    { to: "/portal", label: "Student Portal" },
    { to: "/about", label: "About" },
    { to: "/admin", label: "Admin" },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl border-b border-outline-variant/30"
      style={{ boxShadow: "0 2px 24px rgba(39,102,116,0.06)" }}>
      <div className="flex items-center justify-between h-16 px-6 md:px-10 max-w-7xl mx-auto">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <BookOpen size={16} className="text-white" />
          </div>
          <span className="font-headline font-bold text-on-surface text-lg tracking-tight">
            Technical Studio
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`px-4 py-2 rounded-lg text-sm font-body font-medium transition-all duration-200
                ${pathname.startsWith(l.to)
                  ? "bg-primary/10 text-primary"
                  : "text-secondary hover:text-on-surface hover:bg-surface-container"
                }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/portal"
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-medium font-body
              hover:bg-primary-dark transition-all duration-200 active:scale-95"
          >
            <MessageSquare size={15} />
            Submit a Doubt
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-secondary hover:bg-surface-container"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-outline-variant/20 px-6 py-4 flex flex-col gap-2 animate-fade-in">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="px-4 py-3 rounded-lg text-sm font-body text-secondary hover:bg-surface-container hover:text-on-surface transition-all"
            >
              {l.label}
            </Link>
          ))}
          <Link
            to="/portal"
            onClick={() => setOpen(false)}
            className="mt-2 px-4 py-3 rounded-lg bg-primary text-white text-sm font-medium text-center"
          >
            Submit a Doubt
          </Link>
        </div>
      )}
    </header>
  );
}
