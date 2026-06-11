import { useEffect, useRef } from "react";
import { LinkedinIcon, BriefcaseIcon, StarIcon } from "lucide-react";
import { MENTORS } from "../constants/data";

export default function MentorsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
              setTimeout(() => (el as HTMLElement).classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="mentors"
      data-cmp="MentorsSection"
      ref={sectionRef}
      className="py-20 relative"
      style={{ background: "var(--section-alt)" }}
    >
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, var(--brand-light) 0%, transparent 70%)`,
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-4 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <BriefcaseIcon size={12} />
            Learn from the Best
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4"
            style={{ color: "var(--foreground)" }}
          >
            Expert Mentors from
            <span className="gradient-text"> Top Companies</span>
          </h2>
          <p
            className="text-base sm:text-lg max-w-xl mx-auto"
            style={{ color: "var(--muted-foreground)" }}
          >
            Our instructors bring real-world experience from Fortune 500 companies,
            ensuring you learn skills that actually matter in production environments.
          </p>
        </div>

        {/* Mentors Grid */}
        <div className="flex flex-wrap gap-6 justify-center">
          {MENTORS.map((mentor) => (
            <div
              key={mentor.name}
              className="scroll-reveal card-glow rounded-2xl border overflow-hidden text-center p-6 flex flex-col items-center gap-4 transition-all duration-300 w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
              }}
            >
              {/* Avatar */}
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-full overflow-hidden border-2"
                  style={{ borderColor: "var(--brand)", boxShadow: "0 0 16px var(--brand-glow)" }}
                >
                  <img
                    src={mentor.avatar}
                    alt={mentor.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div
                  className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                  style={{ background: "var(--brand)", boxShadow: "0 0 8px var(--brand-glow)" }}
                >
                  <StarIcon size={10} style={{ color: "var(--btn-primary-text)" }} />
                </div>
              </div>

              {/* Info */}
              <div>
                <h3
                  className="text-base font-bold"
                  style={{ color: "var(--foreground)" }}
                >
                  {mentor.name}
                </h3>
                <p
                  className="text-xs font-medium mt-1"
                  style={{ color: "var(--brand)" }}
                >
                  {mentor.role}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-col gap-2 w-full">
                <div
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: "var(--brand-light)", color: "var(--brand)" }}
                >
                  <BriefcaseIcon size={11} />
                  {mentor.company}
                </div>
                <div
                  className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium"
                  style={{
                    background: "var(--surface)",
                    color: "var(--muted-foreground)",
                    border: "1px solid var(--card-border)",
                  }}
                >
                  {mentor.exp}
                </div>
              </div>

              <button
                className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold border transition-all duration-200 hover:scale-105"
                style={{
                  borderColor: "var(--card-border)",
                  color: "var(--muted-foreground)",
                }}
              >
                <LinkedinIcon size={12} />
                View Profile
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
