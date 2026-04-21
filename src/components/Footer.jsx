import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-outline-variant/20 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <BookOpen size={14} className="text-white" />
          </div>
          <span className="font-headline font-bold text-on-surface text-base tracking-tight">
            Technical Studio
          </span>
        </div>

        <nav className="flex flex-wrap justify-center gap-6">
          {[
            ["Courses", "/courses"],
            ["Student Portal", "/portal"],
            ["About", "/about"],
            ["Admin", "/admin"],
          ].map(([label, to]) => (
            <Link
              key={to}
              to={to}
              className="text-xs font-body text-secondary hover:text-primary transition-colors uppercase tracking-widest"
            >
              {label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-outline font-body">
          © 2024 Technical Studio. Built for clarity.
        </p>
      </div>
    </footer>
  );
}
