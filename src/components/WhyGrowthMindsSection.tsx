import { useEffect, useRef } from "react";
import {
  TargetIcon,
  BookOpenIcon,
  UsersIcon,
  LaptopIcon,
  AwardIcon,
  HeadphonesIcon,
  BriefcaseIcon,
  LanguagesIcon,
} from "lucide-react";
import { WHY_FEATURES } from "../constants/data";

const iconMap: Record<string, React.ReactNode> = {
  target: <TargetIcon size={22} strokeWidth={1.75} />,
  "book-open": <BookOpenIcon size={22} strokeWidth={1.75} />,
  users: <UsersIcon size={22} strokeWidth={1.75} />,
  laptop: <LaptopIcon size={22} strokeWidth={1.75} />,
  award: <AwardIcon size={22} strokeWidth={1.75} />,
  headphones: <HeadphonesIcon size={22} strokeWidth={1.75} />,
  briefcase: <BriefcaseIcon size={22} strokeWidth={1.75} />,
  languages: <LanguagesIcon size={22} strokeWidth={1.75} />,
};

export default function WhyGrowthMindsSection() {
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
      data-cmp="WhyGrowthMindsSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <span
            className="scroll-reveal inline-block px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3"
            style={{
              background: "var(--brand-light)",
              color: "var(--brand)",
              border: "1px solid var(--card-border)",
            }}
          >
            Why Growth Minds
          </span>
          <h2
            className="scroll-reveal text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.15] tracking-tight mb-3"
            style={{ color: "var(--foreground)" }}
          >
            Built for Real Careers,
            <span className="gradient-text"> Not Just Certificates</span>
          </h2>
          <p
            className="scroll-reveal text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            Practical programs across full stack, data, AI, cloud and cyber —
            backed by the structure, mentorship and placement outcomes you'd
            expect from a top institute.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {WHY_FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="scroll-reveal card-glow-sm group p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                boxShadow:
                  "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
              }}
            >
              <div className="flex items-center gap-3 mb-2.5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "var(--brand-light)",
                    color: "var(--brand)",
                  }}
                >
                  {iconMap[feature.icon]}
                </div>
                <h3
                  className="text-base sm:text-lg font-bold leading-snug"
                  style={{ color: "var(--foreground)" }}
                >
                  {feature.title}
                </h3>
              </div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
