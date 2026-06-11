import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TargetIcon,
  CompassIcon,
  HeartIcon,
  AwardIcon,
  UsersIcon,
  BriefcaseIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  BookOpenIcon,
  MapIcon,
  BarChart3Icon,
} from "lucide-react";
import { STATS } from "../constants/data";

// Derived from the active data set so the About copy stays in sync
const studentsTrained =
  STATS.find((s) => s.label === "Students Trained")?.value ?? "250+";
const hiringPartners =
  STATS.find((s) => s.label === "Hiring Partners")?.value ?? "20+";

const VALUES = [
  {
    icon: <TargetIcon size={22} strokeWidth={1.75} />,
    title: "Outcome-First Learning",
    desc: "Every program is built backward from the jobs our students want — not from a textbook syllabus.",
  },
  {
    icon: <UsersIcon size={22} strokeWidth={1.75} />,
    title: "Mentorship That Sticks",
    desc: "Live, small-batch cohorts with mentors who've built and shipped at top product companies.",
  },
  {
    icon: <BriefcaseIcon size={22} strokeWidth={1.75} />,
    title: "Career, Not Just Course",
    desc: "Placement support runs until you sign an offer — interview prep, referrals, and salary guidance included.",
  },
  {
    icon: <HeartIcon size={22} strokeWidth={1.75} />,
    title: "Built for Real Lives",
    desc: "Working professionals, recent grads, career switchers — schedules and pacing that fit your reality.",
  },
];

const TIMELINE = [
  {
    year: "2017",
    title: "Founded in Hyderabad",
    desc: "Started as a 3-person Full Stack bootcamp run from a coworking space.",
  },
  {
    year: "2019",
    title: "100+ Students Placed",
    desc: "Expanded to Data Science and Cloud tracks. First cohort of mentors from FAANG.",
  },
  {
    year: "2022",
    title: "Online + Offline Hybrid",
    desc: "Launched hybrid cohorts. Now serving learners across 18 cities in India.",
  },
  {
    year: "2026",
    title: `${studentsTrained} Alumni Network`,
    desc: `Trusted by ${hiringPartners} hiring partners. ISO 9001:2015 certified curriculum.`,
  },
];

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div data-cmp="AboutPage">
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
          <Pill icon={<CompassIcon size={12} />}>About Growth Minds</Pill>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-3 mt-3"
            style={{ color: "var(--foreground)" }}
          >
            We Turn Learners into{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              Employed Engineers.
            </em>
          </h1>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            We've trained {studentsTrained} students from every academic
            background and placed them across India's top tech companies — with
            a curriculum built alongside hiring managers, not professors.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div>
            <Pill icon={<BookOpenIcon size={12} />}>Our Story</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mb-4 mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Built to Fix a Broken System.
            </h2>
            <p
              className="text-base leading-relaxed mb-3"
              style={{ color: "var(--muted-foreground)" }}
            >
              We started Growth Minds because we kept meeting brilliant students
              with engineering degrees who couldn't land their first job —
              not because they weren't smart, but because no one had taught them
              what hiring teams actually look for.
            </p>
            <p
              className="text-base leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              So we rebuilt training from scratch. Live mentors who code daily.
              Real projects with code reviews. Interview prep that mirrors what
              top product companies ask. And a placement cell that doesn't stop
              until you sign an offer.
            </p>
          </div>
          <div
            className="relative rounded-2xl overflow-hidden border"
            style={{
              borderColor: "var(--card-border)",
              boxShadow:
                "0 0 40px var(--brand-glow), 0 20px 60px var(--shadow-color)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
              alt="Growth Minds classroom"
              className="w-full h-72 sm:h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<BarChart3Icon size={12} />}>By the Numbers</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Eight Years,{" "}
              <span className="gradient-text">Real Outcomes.</span>
            </h2>
          </div>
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
                  {stat.value}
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
      </section>

      {/* Values */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<HeartIcon size={12} />}>What We Stand For</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              Four Principles, One Outcome.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="card-glow-sm p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--card-border)",
                  boxShadow:
                    "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
                }}
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "var(--brand-light)",
                      color: "var(--brand)",
                    }}
                  >
                    {v.icon}
                  </div>
                  <h3
                    className="text-lg font-bold"
                    style={{ color: "var(--foreground)" }}
                  >
                    {v.title}
                  </h3>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--surface)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-5">
            <Pill icon={<MapIcon size={12} />}>Our Journey</Pill>
            <h2
              className="text-3xl sm:text-4xl font-black leading-tight mt-3"
              style={{ color: "var(--foreground)" }}
            >
              From a Coworking Space to{" "}
              <span className="gradient-text">{studentsTrained} Alumni.</span>
            </h2>
          </div>
          <div className="flex flex-col gap-3">
            {TIMELINE.map((t) => (
              <div
                key={t.year}
                className="flex items-start gap-4 p-5 rounded-2xl border"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--card-border)",
                  boxShadow:
                    "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
                }}
              >
                <div
                  className="font-serif text-2xl sm:text-3xl font-black flex-shrink-0 w-20 leading-none"
                  style={{ color: "var(--brand)" }}
                >
                  {t.year}
                </div>
                <div>
                  <h3
                    className="text-base sm:text-lg font-bold mb-1"
                    style={{ color: "var(--foreground)" }}
                  >
                    {t.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {t.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-4 sm:py-6"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            className="p-8 sm:p-10 rounded-2xl border relative overflow-hidden"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--brand)",
              boxShadow: "0 0 32px var(--brand-glow)",
            }}
          >
            <AwardIcon
              size={32}
              className="mx-auto mb-3"
              style={{ color: "var(--brand)" }}
            />
            <h2
              className="text-2xl sm:text-3xl font-black mb-2"
              style={{ color: "var(--foreground)" }}
            >
              Ready to Start Your Career Story?
            </h2>
            <p
              className="text-base mb-5 max-w-xl mx-auto"
              style={{ color: "var(--muted-foreground)" }}
            >
              Explore our programs and book a free counselling session with our
              admissions team.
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
                <CheckCircleIcon size={14} />
                Talk to Us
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
