import { useState, useEffect, useMemo } from "react";
import { SearchIcon, GraduationCapIcon } from "lucide-react";
import { COURSES } from "../constants/data";
import CourseCard from "../components/CourseCard";

const CATEGORY_FILTERS = ["All", "Full Stack", "Data Science", "Cloud / DevOps", "Mobile", "Design", "Cybersecurity"];

export default function CoursesPage() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((c) => {
      const catOk = category === "All" || c.category === category;
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.shortDesc.toLowerCase().includes(q) ||
        c.technologies.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <div data-cmp="CoursesPage">
      {/* Hero */}
      <section
        className="pt-24 sm:pt-24 pb-4 sm:pb-6 relative overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-30 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse, rgba(217,119,6,0.18) 0%, transparent 65%)`,
            filter: "blur(70px)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--brand)",
              color: "var(--brand)",
            }}
          >
            <GraduationCapIcon size={12} />
            All Programs
          </span>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-3"
            style={{ color: "var(--foreground)" }}
          >
            Explore Every{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              Career Path
            </em>
          </h1>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            {COURSES.length} industry-aligned programs. Live mentor sessions, real
            projects, and dedicated placement support — pick the one that fits
            your career goal.
          </p>
        </div>
      </section>

      {/* Filter / Search bar — sticks flush against the scrolled navbar (~52px tall) */}
      <section
        className="sticky top-[52px] z-30 border-b nav-blur"
        style={{
          background: "var(--nav-bg)",
          borderColor: "var(--card-border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div
            className="flex items-center gap-2 px-3 py-2 rounded-xl border flex-1 max-w-md"
            style={{
              background: "var(--card)",
              borderColor: "var(--card-border)",
            }}
          >
            <SearchIcon size={16} style={{ color: "var(--muted-foreground)" }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by course name or technology..."
              className="flex-1 bg-transparent outline-none text-sm"
              style={{ color: "var(--foreground)" }}
            />
          </div>

          <div className="flex flex-wrap gap-2 lg:ml-auto">
            {CATEGORY_FILTERS.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 border"
                style={{
                  background: category === c ? "var(--brand)" : "transparent",
                  color: category === c ? "var(--btn-primary-text)" : "var(--muted-foreground)",
                  borderColor: category === c ? "var(--brand)" : "var(--card-border)",
                  boxShadow: category === c ? "0 0 10px var(--brand-glow)" : "none",
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="py-4 sm:py-6" style={{ background: "var(--background)" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm mb-3" style={{ color: "var(--muted-foreground)" }}>
            Showing <strong style={{ color: "var(--foreground)" }}>{filtered.length}</strong> of{" "}
            {COURSES.length} courses
          </p>

          {filtered.length === 0 ? (
            <div
              className="text-center py-20 rounded-2xl border"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                color: "var(--muted-foreground)",
              }}
            >
              <p className="text-base font-medium">No courses match your search.</p>
              <button
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="mt-3 text-sm font-semibold"
                style={{ color: "var(--brand)" }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
