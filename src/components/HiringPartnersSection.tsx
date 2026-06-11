import { useEffect, useRef } from "react";
import { BuildingIcon } from "lucide-react";
import { HIRING_PARTNERS } from "../constants/data";

export default function HiringPartnersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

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
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const doubled = [...HIRING_PARTNERS, ...HIRING_PARTNERS];

  return (
    <section
      data-cmp="HiringPartnersSection"
      ref={sectionRef}
      className="py-16 relative overflow-hidden"
      style={{ background: "var(--section-alt)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <BuildingIcon size={12} />
            Trusted by 200+ Companies
          </div>
          <h2
            className="text-2xl sm:text-3xl font-black"
            style={{ color: "var(--foreground)" }}
          >
            Our{" "}
            <span className="gradient-text">Hiring Partners</span>
          </h2>
        </div>
      </div>

      {/* Infinite scroll marquee */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to right, var(--section-alt), transparent)",
          }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{
            background: "linear-gradient(to left, var(--section-alt), transparent)",
          }}
        />

        <div
          ref={trackRef}
          className="flex gap-4"
          style={{
            animation: "marquee 30s linear infinite",
            width: "max-content",
          }}
        >
          {doubled.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl border transition-all duration-200 hover:scale-105"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                color: "var(--foreground)",
                minWidth: "max-content",
              }}
            >
              <span className="text-base">{partner.logo}</span>
              <span className="text-sm font-semibold">{partner.name}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
