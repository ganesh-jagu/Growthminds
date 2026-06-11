import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, Building2Icon } from "lucide-react";
import { STATS, HIRING_PARTNERS, HERO_TRACKS } from "../constants/data";
import CountUp from "./CountUp";

// [prefix1, italic1, prefix2, italic2]
const HEADLINES: [string, string, string, string][] = [
  ["Master", "modern tech,", "built around", "real placements."],
  ["Learn from", "expert mentors,", "hired by", "top companies."],
  ["Build", "real projects,", "land", "real offers."],
  ["Master", "new-age skills,", "get", "job-ready in months."],
];

const HEADLINE_INTERVAL_MS = 4000;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [headlineIdx, setHeadlineIdx] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".hero-anim");
    items.forEach((item, i) => {
      setTimeout(() => {
        (item as HTMLElement).style.opacity = "1";
        (item as HTMLElement).style.transform = "translateY(0)";
      }, i * 100);
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHeadlineIdx((i) => (i + 1) % HEADLINES.length);
    }, HEADLINE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, []);

  const [a, b, c, d] = HEADLINES[headlineIdx];

  return (
    <section
      id="home"
      ref={sectionRef}
      data-cmp="HeroSection"
      className="relative overflow-hidden pt-24 pb-6 lg:pt-20 lg:pb-8"
      style={{ background: "var(--surface)" }}
    >
      {/* Flowing curves backdrop — layered topographic paths */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 75% at 50% 35%, #000 30%, transparent 85%)",
          maskImage:
            "radial-gradient(ellipse 70% 75% at 50% 35%, #000 30%, transparent 85%)",
        }}
      >
        <svg
          className="absolute inset-0 w-full h-full"
          preserveAspectRatio="none"
          viewBox="0 0 1440 900"
          fill="none"
          aria-hidden
        >
          {/* Gold curves — top half */}
          <path
            className="curve-float"
            style={{ animationDuration: "16s", animationDelay: "0s" }}
            d="M -100 180 Q 360 80 720 230 T 1540 180"
            stroke="rgba(217,119,6,0.20)"
            strokeWidth="1.5"
          />
          <path
            className="curve-float"
            style={{ animationDuration: "13s", animationDelay: "-3s" }}
            d="M -100 280 Q 360 200 720 340 T 1540 300"
            stroke="rgba(217,119,6,0.16)"
            strokeWidth="1.5"
          />
          <path
            className="curve-float"
            style={{ animationDuration: "18s", animationDelay: "-6s" }}
            d="M -100 380 Q 360 320 720 450 T 1540 420"
            stroke="rgba(217,119,6,0.12)"
            strokeWidth="1.5"
          />

          {/* Cyan curves — bottom half */}
          <path
            className="curve-float"
            style={{ animationDuration: "15s", animationDelay: "-2s" }}
            d="M -100 520 Q 360 480 720 580 T 1540 560"
            stroke="rgba(8,145,178,0.14)"
            strokeWidth="1.5"
          />
          <path
            className="curve-float"
            style={{ animationDuration: "20s", animationDelay: "-8s" }}
            d="M -100 620 Q 360 600 720 680 T 1540 680"
            stroke="rgba(8,145,178,0.11)"
            strokeWidth="1.5"
          />
          <path
            className="curve-float"
            style={{ animationDuration: "12s", animationDelay: "-4s" }}
            d="M -100 720 Q 360 720 720 780 T 1540 800"
            stroke="rgba(8,145,178,0.08)"
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Gold halo from the top */}
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.45) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />

      {/* Cyan accent low-right */}
      <div
        className="absolute bottom-0 right-[5%] w-[400px] h-[400px] rounded-full opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(8,145,178,0.35) 0%, transparent 65%)",
          filter: "blur(100px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 lg:px-8 text-center">
        {/* Headline — cycles through phrases, italic gold accents */}
        <div className="hero-anim"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <h1
            key={headlineIdx}
            className="headline-cycle font-serif text-[2.25rem] sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight"
            style={{ color: "var(--foreground)" }}
          >
            {a}{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              {b}
            </em>
            <br className="hidden sm:block" /> {c}{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              {d}
            </em>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="hero-anim mt-4 mx-auto max-w-2xl text-base lg:text-lg leading-relaxed"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
            color: "var(--muted-foreground)",
          }}
        >
          Live mentor-led cohorts, capstone projects, and a dedicated placement
          cell — the same pillars top training institutes use to launch tech
          careers.
        </p>

        {/* CTAs */}
        <div
          className="hero-anim mt-6 flex flex-wrap items-center justify-center gap-3"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <Link
            to="/contact"
            className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300 hover:scale-105"
            style={{
              background: "var(--brand)",
              color: "var(--btn-primary-text)",
            }}
          >
            Book a Free Demo
            <ArrowRightIcon size={16} />
          </Link>
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold border transition-all duration-300 hover:scale-105"
            style={{
              borderColor: "var(--card-border)",
              color: "var(--foreground)",
              background: "var(--card)",
            }}
          >
            See All Courses
          </Link>
        </div>

        {/* Track chips */}
        <div
          className="hero-anim mt-6 flex flex-wrap justify-center gap-2.5"
          style={{
            opacity: 0,
            transform: "translateY(20px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          {HERO_TRACKS.map((t) => (
            <Link
              key={t}
              to="/courses"
              className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 hover:scale-105"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                color: "var(--foreground)",
                boxShadow: "0 1px 3px var(--shadow-color)",
              }}
            >
              {t}
            </Link>
          ))}
        </div>
      </div>

      {/* Stats bar — single card with hairline dividers */}
      <div
        className="hero-anim relative z-10 mx-auto max-w-6xl px-5 lg:px-8 mt-6 lg:mt-6"
        style={{
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden border"
          style={{
            background: "var(--card-border)",
            borderColor: "var(--card-border)",
            boxShadow:
              "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
          }}
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-6 text-center"
              style={{ background: "var(--card)" }}
            >
              <div
                className="font-serif text-3xl lg:text-4xl leading-none"
                style={{ color: "var(--brand)" }}
              >
                <CountUp value={stat.value} />
              </div>
              <div
                className="mt-2 text-[10px] lg:text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hiring partners — large serif marquee */}
      <div
        className="hero-anim relative z-10 mt-10 lg:mt-12"
        style={{
          opacity: 0,
          transform: "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
        }}
      >
        <div className="flex justify-center mb-5">
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--brand)",
              color: "var(--brand)",
            }}
          >
            <Building2Icon size={12} />
            Graduates Hired At
          </span>
        </div>
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex items-center gap-12 lg:gap-16 w-max">
            {[...HIRING_PARTNERS, ...HIRING_PARTNERS].map((partner, i) => (
              <span
                key={`${partner.name}-${i}`}
                className="font-serif text-2xl lg:text-3xl whitespace-nowrap transition-colors duration-300"
                style={{ color: "rgba(0,0,0,0.32)" }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "var(--brand)")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = "rgba(0,0,0,0.32)")
                }
              >
                {partner.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
