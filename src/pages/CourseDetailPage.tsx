import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  StarIcon,
  ClockIcon,
  UsersIcon,
  MonitorIcon,
  BriefcaseIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  CalendarIcon,
  BookOpenIcon,
  AwardIcon,
  UserIcon,
  PlayIcon,
  DownloadIcon,
  CreditCardIcon,
  PhoneIcon,
} from "lucide-react";
import { COURSES } from "../constants/data";
import type { CurriculumChapter } from "../types";

function CurriculumItem({ item, index }: { item: CurriculumChapter; index: number }) {
  const [open, setOpen] = useState(index === 0);
  return (
    <div
      className="rounded-xl border overflow-hidden transition-colors"
      style={{ borderColor: "var(--card-border)", background: "var(--card)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 sm:p-5 text-left hover:opacity-90 transition-opacity"
      >
        <div className="flex items-center gap-3">
          <span
            className="w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
            style={{ background: "var(--brand-light)", color: "var(--brand)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {item.chapter}
            </p>
            <p className="font-semibold" style={{ color: "var(--foreground)" }}>
              {item.title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <span className="text-xs hidden sm:block" style={{ color: "var(--muted-foreground)" }}>
            {item.duration}
          </span>
          {open ? (
            <ChevronUpIcon size={16} style={{ color: "var(--muted-foreground)" }} />
          ) : (
            <ChevronDownIcon size={16} style={{ color: "var(--muted-foreground)" }} />
          )}
        </div>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div
            className="px-5 pb-5 pt-1"
            style={{ background: "var(--surface-alt)" }}
          >
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-4">
              {item.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <PlayIcon size={12} style={{ color: "var(--brand)" }} className="shrink-0" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const course = COURSES.find((c) => c.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!course) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 pt-24 px-4">
        <p className="text-xl" style={{ color: "var(--muted-foreground)" }}>
          Course not found.
        </p>
        <button
          onClick={() => navigate("/courses")}
          className="px-6 py-3 rounded-xl font-bold text-sm"
          style={{ background: "var(--brand)", color: "var(--btn-primary-text)" }}
        >
          Back to Courses
        </button>
      </div>
    );
  }

  const discountPct = Math.round(
    ((course.originalPrice - course.price) / course.originalPrice) * 100
  );

  return (
    <div data-cmp="CourseDetailPage">
      {/* Hero Banner */}
      <section
        className="pt-24 sm:pt-20 pb-4 sm:pb-6 relative overflow-hidden"
        style={{ background: "var(--surface)" }}
      >
        <div
          className="absolute -top-20 left-1/3 w-[500px] h-[400px] rounded-full opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(217,119,6,0.18) 0%, transparent 65%)",
            filter: "blur(70px)",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-2 text-sm mb-3 transition-colors hover:opacity-80"
            style={{ color: "var(--brand)" }}
          >
            <ArrowLeftIcon size={14} /> Back to All Courses
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left: Info */}
            <div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ background: "var(--brand-light)", color: "var(--brand)" }}
                >
                  {course.category}
                </span>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold border"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--card-border)",
                    color: "var(--foreground)",
                  }}
                >
                  {course.level}
                </span>
                {course.badge && (
                  <span
                    className="px-3 py-1 rounded-full text-xs font-semibold border"
                    style={{
                      background: "var(--brand-light)",
                      borderColor: "var(--brand)",
                      color: "var(--brand)",
                    }}
                  >
                    ⭐ {course.badge}
                  </span>
                )}
              </div>

              <h1
                className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl leading-[1.05] tracking-tight"
                style={{ color: "var(--foreground)" }}
              >
                {course.title}
              </h1>
              <p
                className="mt-4 text-base lg:text-lg leading-relaxed"
                style={{ color: "var(--muted-foreground)" }}
              >
                {course.longDesc}
              </p>

              {/* Quick stats */}
              <div
                className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                <span className="flex items-center gap-1.5">
                  <StarIcon
                    size={14}
                    className="fill-yellow-500"
                    style={{ color: "#facc15" }}
                  />
                  <strong style={{ color: "var(--foreground)" }}>
                    {course.rating}
                  </strong>{" "}
                  ({course.reviews} reviews)
                </span>
                <span className="flex items-center gap-1.5">
                  <UsersIcon size={14} style={{ color: "var(--brand)" }} />
                  {course.enrolled.toLocaleString()} enrolled
                </span>
                <span className="flex items-center gap-1.5">
                  <ClockIcon size={14} style={{ color: "var(--brand)" }} />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1.5">
                  <MonitorIcon size={14} style={{ color: "var(--brand)" }} />
                  {course.mode}
                </span>
              </div>

              {/* Next Batch */}
              <div
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm border"
                style={{
                  background: "var(--brand-light)",
                  borderColor: "var(--brand)",
                  color: "var(--foreground)",
                }}
              >
                <CalendarIcon size={14} style={{ color: "var(--brand)" }} />
                <span>
                  Next Batch:{" "}
                  <strong style={{ color: "var(--brand)" }}>
                    {course.nextBatch}
                  </strong>
                </span>
              </div>
            </div>

            {/* Right: Image */}
            <div
              className="relative rounded-2xl overflow-hidden aspect-[4/3] border"
              style={{
                borderColor: "var(--card-border)",
                boxShadow:
                  "0 0 40px var(--brand-glow), 0 20px 60px var(--shadow-color)",
              }}
            >
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="py-6 sm:py-8"
        style={{ background: "var(--background)" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-10">
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-6">
              {/* Highlights */}
              <Card>
                <SectionHeading icon={<CheckCircleIcon size={18} />}>
                  What You'll Get
                </SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.highlights.map((h) => (
                    <div key={h} className="flex items-start gap-2.5">
                      <CheckCircleIcon
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--brand)" }}
                      />
                      <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Class Schedule */}
              <Card>
                <SectionHeading icon={<ClockIcon size={18} />}>Class Schedule</SectionHeading>
                <div className="space-y-3">
                  {course.classTimings.map((t, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 rounded-xl"
                      style={{ background: "var(--secondary)" }}
                    >
                      <div>
                        <p
                          className="font-semibold text-sm"
                          style={{ color: "var(--foreground)" }}
                        >
                          {t.day}
                        </p>
                        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                          {t.time}
                        </p>
                      </div>
                      <span
                        className="text-xs px-3 py-1 rounded-full border font-semibold"
                        style={{
                          borderColor: "var(--card-border)",
                          color: "var(--brand)",
                          background: "var(--brand-light)",
                        }}
                      >
                        {t.mode}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs" style={{ color: "var(--muted-foreground)" }}>
                  * Schedules may vary slightly by batch. Weekend batches available.
                </p>
              </Card>

              {/* Curriculum */}
              <div>
                <SectionHeading icon={<BookOpenIcon size={18} />}>Course Curriculum</SectionHeading>
                <p className="text-sm -mt-2 mb-5" style={{ color: "var(--muted-foreground)" }}>
                  {course.curriculum.length} chapters · {course.duration} total duration
                </p>
                <div className="space-y-3">
                  {course.curriculum.map((item, i) => (
                    <CurriculumItem key={i} item={item} index={i} />
                  ))}
                </div>
              </div>

              {/* Projects */}
              <Card>
                <SectionHeading icon={<PlayIcon size={18} />}>Projects You'll Build</SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.projects.map((p, i) => (
                    <div
                      key={p}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "var(--secondary)" }}
                    >
                      <span
                        className="w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0"
                        style={{ background: "var(--brand-light)", color: "var(--brand)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className="text-sm font-medium"
                        style={{ color: "var(--foreground)" }}
                      >
                        {p}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Mentor */}
              <Card>
                <SectionHeading icon={<UserIcon size={18} />}>Your Lead Instructor</SectionHeading>
                <div className="flex items-start gap-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0"
                    style={{ background: "var(--brand-light)", color: "var(--brand)" }}
                  >
                    {course.professor.avatar}
                  </div>
                  <div>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: "var(--foreground)" }}
                    >
                      {course.professor.name}
                    </p>
                    <p className="text-sm font-medium" style={{ color: "var(--brand)" }}>
                      {course.professor.title}
                    </p>
                    <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                      {course.professor.company} · {course.professor.experience}
                    </p>
                    <p
                      className="mt-3 text-sm leading-relaxed"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {course.professor.bio}
                    </p>
                  </div>
                </div>
              </Card>

              {/* Certifications */}
              <Card>
                <SectionHeading icon={<AwardIcon size={18} />}>Certifications</SectionHeading>
                <div className="space-y-3">
                  {course.certifications.map((cert) => (
                    <div
                      key={cert}
                      className="flex items-center gap-3 p-3 rounded-xl"
                      style={{ background: "var(--secondary)" }}
                    >
                      <AwardIcon size={16} className="shrink-0" style={{ color: "var(--brand)" }} />
                      <span
                        className="text-sm font-medium"
                        style={{ color: "var(--foreground)" }}
                      >
                        {cert}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Placement Support */}
              <div
                className="p-5 sm:p-6 rounded-2xl border"
                style={{
                  background: "var(--brand-light)",
                  borderColor: "var(--brand)",
                }}
              >
                <SectionHeading icon={<BriefcaseIcon size={18} />}>
                  Placement Support
                </SectionHeading>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {course.placementSupport.map((item) => (
                    <div key={item} className="flex items-start gap-2.5">
                      <CheckCircleIcon
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: "var(--brand)" }}
                      />
                      <span
                        className="text-sm"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <Card>
                <h2
                  className="text-xl font-bold mb-5"
                  style={{ color: "var(--foreground)" }}
                >
                  Technologies Covered
                </h2>
                <div className="flex flex-wrap gap-2">
                  {course.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-4 py-2 rounded-xl text-sm font-semibold"
                      style={{
                        background: "var(--secondary)",
                        color: "var(--secondary-foreground)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </Card>
            </div>

            {/* Right: Pricing Card (sticky) */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div
                  className="rounded-2xl border overflow-hidden"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--card-border)",
                    boxShadow: "0 20px 50px var(--shadow-color)",
                  }}
                >
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-5 sm:p-6 space-y-5">
                    {/* Price */}
                    <div>
                      <div className="flex items-end gap-2">
                        <span
                          className="text-3xl font-black"
                          style={{ color: "var(--foreground)" }}
                        >
                          ₹{course.price.toLocaleString()}
                        </span>
                        <span
                          className="text-base line-through mb-0.5"
                          style={{ color: "var(--muted-foreground)" }}
                        >
                          ₹{course.originalPrice.toLocaleString()}
                        </span>
                      </div>
                      <p
                        className="text-sm font-medium mt-1"
                        style={{ color: "var(--brand)" }}
                      >
                        or {course.emiPrice} (EMI available)
                      </p>
                      <p
                        className="text-xs mt-1"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {discountPct}% OFF · Limited time offer
                      </p>
                    </div>

                    {/* Key info */}
                    <div
                      className="space-y-3 py-4 border-y"
                      style={{ borderColor: "var(--card-border)" }}
                    >
                      {[
                        { icon: <ClockIcon size={14} />, label: "Duration", value: course.duration },
                        { icon: <MonitorIcon size={14} />, label: "Mode", value: course.mode },
                        {
                          icon: <CalendarIcon size={14} />,
                          label: "Next Batch",
                          value: course.nextBatch,
                        },
                        {
                          icon: <UsersIcon size={14} />,
                          label: "Enrolled",
                          value: `${course.enrolled.toLocaleString()} students`,
                        },
                        {
                          icon: <StarIcon size={14} />,
                          label: "Rating",
                          value: `${course.rating} / 5 (${course.reviews} reviews)`,
                        },
                      ].map(({ icon, label, value }) => (
                        <div key={label} className="flex items-center justify-between text-sm">
                          <span
                            className="flex items-center gap-2"
                            style={{ color: "var(--muted-foreground)" }}
                          >
                            {icon}
                            {label}
                          </span>
                          <span
                            className="font-medium text-right"
                            style={{ color: "var(--foreground)" }}
                          >
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="space-y-3">
                      <Link
                        to="/contact"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all hover:scale-[1.02] btn-glow"
                        style={{
                          background: "var(--brand)",
                          color: "var(--btn-primary-text)",
                        }}
                      >
                        <PhoneIcon size={14} />
                        Enquire Now — Free
                      </Link>
                      <button
                        type="button"
                        disabled
                        aria-disabled="true"
                        title="Coming soon"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold border cursor-not-allowed"
                        style={{
                          borderColor: "var(--card-border)",
                          color: "var(--muted-foreground)",
                          background: "transparent",
                          opacity: 0.6,
                        }}
                      >
                        <DownloadIcon size={14} />
                        Download Brochure
                      </button>
                    </div>

                    {/* EMI note */}
                    <div
                      className="p-3 rounded-xl text-center"
                      style={{ background: "var(--secondary)" }}
                    >
                      <CreditCardIcon
                        size={16}
                        className="mx-auto mb-1"
                        style={{ color: "var(--brand)" }}
                      />
                      <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                        0% EMI available · No-cost installments · All major banks
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="p-5 sm:p-6 rounded-2xl border"
      style={{
        background: "var(--card)",
        borderColor: "var(--card-border)",
        boxShadow:
          "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
      }}
    >
      {children}
    </div>
  );
}

function SectionHeading({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <h2
      className="text-xl font-bold mb-5 flex items-center gap-2"
      style={{ color: "var(--foreground)" }}
    >
      <span style={{ color: "var(--brand)" }}>{icon}</span>
      {children}
    </h2>
  );
}
