import { useEffect, useRef } from "react";
import { JOURNEY_STEPS } from "../constants/data";

export default function JourneySection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
              setTimeout(() => (el as HTMLElement).classList.add("visible"), i * 90);
            });
          }
        });
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      data-cmp="JourneySection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <span
            className="scroll-reveal inline-block px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3"
            style={{
              background: "var(--brand-light)",
              color: "var(--brand)",
              border: "1px solid var(--card-border)",
            }}
          >
            Your Path to a Tech Career
          </span>
          <h2
            className="scroll-reveal text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            From Beginner to
            <span className="gradient-text"> Hired</span>, in Four Moves.
          </h2>
        </div>

        {/* Step cards */}
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Connecting dotted line behind cards (desktop only) */}
          <div
            aria-hidden
            className="hidden lg:block absolute top-1/2 left-[12.5%] right-[12.5%] -translate-y-1/2 h-px pointer-events-none"
            style={{
              background:
                "repeating-linear-gradient(to right, var(--card-border) 0, var(--card-border) 6px, transparent 6px, transparent 12px)",
            }}
          />

          {JOURNEY_STEPS.map((step) => (
            <div
              key={step.step}
              className="scroll-reveal card-glow-sm relative p-6 sm:p-7 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                boxShadow:
                  "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
              }}
            >
              <div
                className="text-5xl sm:text-6xl font-black leading-none mb-4 opacity-90"
                style={{ color: "var(--brand)" }}
              >
                {step.step}
              </div>
              <h3
                className="text-lg font-bold mb-2"
                style={{ color: "var(--foreground)" }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
