import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ChevronRightIcon, ArrowRightIcon } from "lucide-react";
import { COURSES } from "../constants/data";
import CourseCard from "./CourseCard";

export default function CoursesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Online", "Offline", "Beginner", "Advanced"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
              setTimeout(() => (el as HTMLElement).classList.add("visible"), i * 80);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredCourses = COURSES.filter((c) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Online") return c.mode.includes("Online");
    if (activeFilter === "Offline") return c.mode.includes("Offline");
    if (activeFilter === "Beginner") return c.level.toLowerCase().includes("beginner");
    if (activeFilter === "Advanced") return c.level.toLowerCase().includes("advanced");
    return true;
  }).slice(0, 6);

  return (
    <section
      id="courses"
      data-cmp="CoursesSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <ChevronRightIcon size={12} />
            Industry-Aligned Programs
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3"
            style={{ color: "var(--foreground)" }}
          >
            Courses Built for
            <span className="gradient-text"> Real Careers</span>
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            Each program is designed with inputs from industry hiring managers, featuring
            live projects, mentor guidance, and end-to-end placement support.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-6 scroll-reveal">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 border hover:scale-105"
              style={{
                background: activeFilter === f ? "var(--brand)" : "var(--surface)",
                color: activeFilter === f ? "var(--btn-primary-text)" : "var(--muted-foreground)",
                borderColor: activeFilter === f ? "var(--brand)" : "var(--card-border)",
                boxShadow: activeFilter === f ? "0 0 12px var(--brand-glow)" : "none",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-8 scroll-reveal">
          <p className="text-sm mb-3" style={{ color: "var(--muted-foreground)" }}>
            Explore the full catalog and pick the program that fits you best.
          </p>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:scale-105 btn-glow"
            style={{
              borderColor: "var(--brand)",
              color: "var(--brand)",
              background: "var(--brand-light)",
            }}
          >
            View All Courses
            <ArrowRightIcon size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
