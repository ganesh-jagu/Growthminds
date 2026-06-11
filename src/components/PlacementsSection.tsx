import { useEffect, useRef } from "react";
import {
  TrendingUpIcon,
  GraduationCapIcon,
  LayersIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  UsersIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  PLACEMENT_DEGREES,
  PLACEMENT_STREAMS,
  RECENT_PLACEMENTS,
  PLACEMENT_STATS,
} from "../constants/data";

// Home page shows the first four headline placement stats
const placementStats = PLACEMENT_STATS.slice(0, 4);

const placementRate =
  PLACEMENT_STATS.find((s) => s.label === "Placement Rate")?.value ?? "90%";
const timeToOffer =
  PLACEMENT_STATS.find((s) => s.label === "Avg. Time to Offer")?.value ?? "45 Days";

export default function PlacementsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      id="placements"
      data-cmp="PlacementsSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative overflow-hidden"
      style={{ background: "var(--background)" }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1 opacity-60"
        style={{ background: "linear-gradient(90deg, transparent, var(--brand), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main heading */}
        <div className="text-center mb-6 sm:mb-8 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <TrendingUpIcon size={12} />
            Career Outcomes
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3"
            style={{ color: "var(--foreground)" }}
          >
            We Don't Just Teach —
            <span className="gradient-text"> We Place</span>
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto"
            style={{ color: "var(--muted-foreground)" }}
          >
            Our placement record speaks louder than any promise. {placementRate} of
            our graduates secure their first job within {timeToOffer.toLowerCase()} of
            course completion.
          </p>
        </div>

        {/* Stats bar */}
        <div className="scroll-reveal grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {placementStats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center px-6 py-5 rounded-2xl border"
              style={{
                background: "var(--surface)",
                borderColor: "var(--card-border)",
                boxShadow: "0 0 18px var(--brand-glow)",
              }}
            >
              <div className="text-2xl sm:text-3xl font-black" style={{ color: "var(--brand)" }}>
                {stat.value}
              </div>
              <div
                className="text-xs font-medium mt-1 text-center"
                style={{ color: "var(--muted-foreground)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Who we place — heading row (left-aligned, pill + gradient accent) */}
        <div className="scroll-reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-6">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-3 border"
              style={{
                background: "var(--brand-light)",
                borderColor: "var(--card-border)",
                color: "var(--brand)",
              }}
            >
              <UsersIcon size={12} />
              Who We Place
            </div>
            <h3
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black leading-[1.1] tracking-tight"
              style={{ color: "var(--foreground)" }}
            >
              Talent from{" "}
              <span className="gradient-text">Every Background.</span>
            </h3>
            <p
              className="text-sm sm:text-base mt-3 leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              Students from diverse academic backgrounds, successfully placed
              across top IT companies nationwide.
            </p>
          </div>
          <Link
            to="/courses"
            className="btn-glow self-start lg:self-end inline-flex items-center gap-2 px-5 py-3 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105"
            style={{
              background: "var(--brand)",
              color: "var(--btn-primary-text)",
            }}
          >
            View all placements
            <ArrowRightIcon size={14} />
          </Link>
        </div>

        {/* Two large cards: degrees + streams */}
        <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 mb-10 sm:mb-12">
          <PlacementGroupCard
            icon={<GraduationCapIcon size={22} />}
            title="From various degrees"
            desc="Undergraduate and postgraduate programs represented in our hiring cohorts."
            items={PLACEMENT_DEGREES}
          />
          <PlacementGroupCard
            icon={<LayersIcon size={22} />}
            title="From various streams"
            desc="Engineering and technology branches placing into product and service roles."
            items={PLACEMENT_STREAMS}
          />
        </div>

        {/* Recent placements heading — centered, matches section header pattern */}
        <div className="text-center mb-6 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <BriefcaseIcon size={12} />
            Recent Placements
          </div>
          <h3
            className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight"
            style={{ color: "var(--foreground)" }}
          >
            Where Talent Meets
            <span className="gradient-text"> Opportunity</span>
          </h3>
        </div>
      </div>

      {/* Recent placements marquee — full-bleed for edge-to-edge scroll */}
      <div className="scroll-reveal marquee-mask overflow-hidden">
        <div className="marquee-track flex gap-4 sm:gap-5 w-max py-2">
          {[...RECENT_PLACEMENTS, ...RECENT_PLACEMENTS].map((p, i) => (
            <PlacementCard key={`${p.name}-${i}`} placement={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PlacementGroupCard({
  icon,
  title,
  desc,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  items: string[];
}) {
  return (
    <div
      className="card-glow-sm p-6 sm:p-7 rounded-2xl border transition-all duration-300"
      style={{
        background: "var(--card)",
        borderColor: "var(--card-border)",
        boxShadow:
          "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
      }}
    >
      <div className="flex items-start gap-4 mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{
            background: "var(--brand-light)",
            color: "var(--brand)",
          }}
        >
          {icon}
        </div>
        <div>
          <h4 className="text-lg font-bold" style={{ color: "var(--foreground)" }}>
            {title}
          </h4>
          <p
            className="text-sm leading-relaxed mt-1"
            style={{ color: "var(--muted-foreground)" }}
          >
            {desc}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mt-5">
        {items.map((item) => (
          <span
            key={item}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors"
            style={{
              background: "var(--surface)",
              borderColor: "var(--card-border)",
              color: "var(--foreground)",
            }}
          >
            {item}
          </span>
        ))}
        <span
          className="px-3.5 py-1.5 rounded-full text-xs font-semibold"
          style={{
            background: "var(--brand-light)",
            color: "var(--brand)",
          }}
        >
          More...
        </span>
      </div>
    </div>
  );
}

function PlacementCard({ placement }: { placement: typeof RECENT_PLACEMENTS[number] }) {
  const initials = placement.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <div
      className="card-glow-sm rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 w-[260px] sm:w-[280px] flex-shrink-0"
      style={{
        background: "var(--card)",
        borderColor: "var(--card-border)",
        boxShadow:
          "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
      }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
          style={{ background: "var(--brand-light)", color: "var(--brand)" }}
        >
          {initials}
        </div>
        <div className="min-w-0">
          <p
            className="font-bold text-sm leading-tight truncate"
            style={{ color: "var(--foreground)" }}
          >
            {placement.name}
          </p>
          <p
            className="text-xs truncate mt-0.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            {placement.role}
          </p>
        </div>
      </div>

      <div
        className="pt-3 border-t flex items-end justify-between gap-2"
        style={{ borderColor: "var(--card-border)" }}
      >
        <div className="min-w-0">
          <p
            className="font-bold text-base flex items-center gap-1.5"
            style={{ color: "var(--foreground)" }}
          >
            <BriefcaseIcon size={13} style={{ color: "var(--brand)" }} />
            <span className="truncate">{placement.company}</span>
          </p>
          <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
            {placement.date}
          </p>
        </div>
        <span
          className="text-sm font-black whitespace-nowrap"
          style={{ color: "var(--brand)" }}
        >
          {placement.salary}
        </span>
      </div>
    </div>
  );
}
