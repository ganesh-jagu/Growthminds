import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUpIcon,
  BriefcaseIcon,
  GraduationCapIcon,
  LayersIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  Building2Icon,
  HandshakeIcon,
  TargetIcon,
} from "lucide-react";
import {
  RECENT_PLACEMENTS,
  PLACEMENT_DEGREES,
  PLACEMENT_STREAMS,
  HIRING_PARTNERS,
  PLACEMENT_STATS,
  PLACEMENT_BENEFITS,
} from "../constants/data";

const placementRate =
  PLACEMENT_STATS.find((s) => s.label === "Placement Rate")?.value ?? "90%";
const timeToOffer =
  PLACEMENT_STATS.find((s) => s.label === "Avg. Time to Offer")?.value ?? "45 Days";
const studentsPlaced =
  PLACEMENT_STATS.find((s) => s.label === "Students Placed")?.value ?? "250+";

export default function PlacementsPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div data-cmp="PlacementsPage">
      {/* Hero */}
      <section
        className="pt-24 sm:pt-20 pb-4 sm:pb-6 relative overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(217,119,6,0.18) 0%, transparent 65%)",
            filter: "blur(70px)",
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Pill icon={<TrendingUpIcon size={12} />}>Placements</Pill>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-3 mt-3"
            style={{ color: "var(--foreground)" }}
          >
            {studentsPlaced} Careers,{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              Launched.
            </em>
          </h1>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            {placementRate} of our graduates sign their first offer within{" "}
            {timeToOffer.toLowerCase()} of completing the program — at salaries
            that beat the industry average for freshers.
          </p>
        </div>
      </section>

      {/* Stats grid */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-2 lg:grid-cols-3 gap-px rounded-2xl overflow-hidden border"
            style={{
              background: "var(--card-border)",
              borderColor: "var(--card-border)",
              boxShadow:
                "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
            }}
          >
            {PLACEMENT_STATS.map((s) => (
              <div
                key={s.label}
                className="px-5 py-6 text-center"
                style={{ background: "var(--card)" }}
              >
                <div
                  className="font-serif text-3xl lg:text-4xl leading-none"
                  style={{ color: "var(--brand)" }}
                >
                  {s.value}
                </div>
                <div
                  className="mt-2 text-[10px] lg:text-xs font-semibold uppercase tracking-[0.18em]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent placements grid */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<BriefcaseIcon size={12} />}>Recent Offers</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Fresh Hires from{" "}
              <span className="gradient-text">Recent Cohorts.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {RECENT_PLACEMENTS.map((p) => {
              const initials = p.name
                .split(" ")
                .map((n) => n[0])
                .join("");
              return (
                <div
                  key={p.name}
                  className="card-glow-sm rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1"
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
                      style={{
                        background: "var(--brand-light)",
                        color: "var(--brand)",
                      }}
                    >
                      {initials}
                    </div>
                    <div className="min-w-0">
                      <p
                        className="font-bold text-sm leading-tight truncate"
                        style={{ color: "var(--foreground)" }}
                      >
                        {p.name}
                      </p>
                      <p
                        className="text-xs truncate mt-0.5"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {p.role}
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
                        <BriefcaseIcon
                          size={13}
                          style={{ color: "var(--brand)" }}
                        />
                        <span className="truncate">{p.company}</span>
                      </p>
                      <p
                        className="text-xs mt-1"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {p.date}
                      </p>
                    </div>
                    <span
                      className="text-sm font-black whitespace-nowrap"
                      style={{ color: "var(--brand)" }}
                    >
                      {p.salary}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who we place — degrees + streams */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<TargetIcon size={12} />}>Who We Place</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Talent from{" "}
              <span className="gradient-text">Every Background.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <PlacementGroupCard
              icon={<GraduationCapIcon size={22} />}
              title="From Various Degrees"
              desc="Undergraduate and postgraduate programs represented in our hiring cohorts."
              items={PLACEMENT_DEGREES}
            />
            <PlacementGroupCard
              icon={<LayersIcon size={22} />}
              title="From Various Streams"
              desc="Engineering and technology branches placing into product and service roles."
              items={PLACEMENT_STREAMS}
            />
          </div>
        </div>
      </section>

      {/* Placement support benefits */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<HandshakeIcon size={12} />}>How We Place You</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Our Placement Cell, in Detail.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {PLACEMENT_BENEFITS.map((b) => (
              <div
                key={b}
                className="flex items-start gap-3 p-4 rounded-xl border"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--card-border)",
                }}
              >
                <CheckCircleIcon
                  size={16}
                  className="mt-0.5 flex-shrink-0"
                  style={{ color: "var(--brand)" }}
                />
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--foreground)" }}
                >
                  {b}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring partners — single logo per company */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<Building2Icon size={12} />}>Hiring Partners</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Where Our Graduates Work.
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {HIRING_PARTNERS.map((p) => {
              const initials = p.name
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 3)
                .toUpperCase();
              return (
                <div
                  key={p.name}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--card-border)",
                    boxShadow: "0 2px 8px var(--shadow-color)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-[11px] font-black flex-shrink-0"
                    style={{
                      background: "var(--brand-light)",
                      color: "var(--brand)",
                    }}
                  >
                    {initials}
                  </div>
                  <span
                    className="text-sm font-semibold truncate"
                    style={{ color: "var(--foreground)" }}
                  >
                    {p.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="p-8 sm:p-10 rounded-2xl border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--brand)",
              boxShadow: "0 0 32px var(--brand-glow)",
            }}
          >
            <h2
              className="text-2xl sm:text-3xl font-black mb-2"
              style={{ color: "var(--foreground)" }}
            >
              Ready to Be Our Next Placement Story?
            </h2>
            <p
              className="text-base mb-5 max-w-xl mx-auto"
              style={{ color: "var(--muted-foreground)" }}
            >
              Pick a program, join a cohort, and let our placement cell take it
              from there.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/courses"
                className="btn-glow inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all hover:scale-105"
                style={{
                  background: "var(--brand)",
                  color: "var(--btn-primary-text)",
                }}
              >
                Explore Courses
                <ArrowRightIcon size={14} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold border transition-all hover:scale-105"
                style={{
                  borderColor: "var(--card-border)",
                  color: "var(--foreground)",
                  background: "var(--card)",
                }}
              >
                Talk to Admissions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Pill({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border"
      style={{
        background: "var(--brand-light)",
        borderColor: "var(--brand)",
        color: "var(--brand)",
      }}
    >
      {icon}
      {children}
    </span>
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
          <h4
            className="text-lg font-bold"
            style={{ color: "var(--foreground)" }}
          >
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
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border"
            style={{
              background: "var(--surface)",
              borderColor: "var(--card-border)",
              color: "var(--foreground)",
            }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
