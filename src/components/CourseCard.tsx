import { Link } from "react-router-dom";
import {
  StarIcon,
  ClockIcon,
  UsersIcon,
  MonitorIcon,
  BadgeCheckIcon,
  TagIcon,
  ArrowRightIcon,
} from "lucide-react";
import type { Course } from "../types";

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div
      className="card-glow-sm relative rounded-2xl border overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
      style={{
        background: "var(--card)",
        borderColor: "var(--card-border)",
        boxShadow:
          "var(--shadow-x) var(--shadow-y) var(--shadow-blur) var(--shadow-spread) var(--shadow-color)",
      }}
    >
      {/* Course Image */}
      <div className="relative overflow-hidden h-44">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, transparent 50%, var(--card) 100%)`,
          }}
        />
        <div
          className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold"
          style={{ background: "var(--brand)", color: "var(--btn-primary-text)" }}
        >
          {course.badge}
        </div>
        <div
          className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-semibold border"
          style={{
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(8px)",
            borderColor: "var(--card-border)",
            color: "#ffffff",
          }}
        >
          {course.level}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        <h3
          className="text-base font-bold leading-snug"
          style={{ color: "var(--foreground)" }}
        >
          {course.title}
        </h3>

        <p
          className="text-sm leading-relaxed line-clamp-2"
          style={{ color: "var(--muted-foreground)" }}
        >
          {course.shortDesc}
        </p>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1" style={{ color: "var(--muted-foreground)" }}>
            <ClockIcon size={12} style={{ color: "var(--brand)" }} />
            {course.duration}
          </div>
          <div className="flex items-center gap-1" style={{ color: "var(--muted-foreground)" }}>
            <UsersIcon size={12} style={{ color: "var(--brand)" }} />
            {course.enrolled.toLocaleString()} enrolled
          </div>
          <div className="flex items-center gap-1" style={{ color: "var(--muted-foreground)" }}>
            <MonitorIcon size={12} style={{ color: "var(--brand)" }} />
            {course.mode}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5">
            {[1, 2, 3, 4, 5].map((s) => (
              <StarIcon
                key={s}
                size={12}
                className={s <= Math.floor(course.rating) ? "fill-yellow-400" : ""}
                style={{
                  color: s <= Math.floor(course.rating) ? "#facc15" : "var(--muted-foreground)",
                }}
              />
            ))}
          </div>
          <span className="text-xs font-bold" style={{ color: "#facc15" }}>
            {course.rating}
          </span>
          <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            ({course.reviews.toLocaleString()} reviews)
          </span>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5">
          {course.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[10px] font-semibold"
              style={{
                background: "var(--tag-bg)",
                color: "var(--tag-text)",
                border: "1px solid var(--card-border)",
              }}
            >
              {tech}
            </span>
          ))}
          {course.technologies.length > 4 && (
            <span
              className="px-2 py-0.5 rounded-md text-[10px] font-semibold"
              style={{ background: "var(--tag-bg)", color: "var(--muted-foreground)" }}
            >
              +{course.technologies.length - 4} more
            </span>
          )}
        </div>

        {/* Placement badge */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
          style={{ background: "var(--brand-light)", color: "var(--brand)" }}
        >
          <BadgeCheckIcon size={12} />
          Placement Assistance Included
        </div>

        {/* Pricing */}
        <div
          className="flex items-center justify-between pt-2 border-t"
          style={{ borderColor: "var(--card-border)" }}
        >
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-black" style={{ color: "var(--brand)" }}>
                ₹{course.price.toLocaleString()}
              </span>
              <span className="text-sm line-through" style={{ color: "var(--muted-foreground)" }}>
                ₹{course.originalPrice.toLocaleString()}
              </span>
            </div>
            <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              <TagIcon size={10} className="inline mr-1" />
              {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% off
            </div>
          </div>
          <Link
            to={`/courses/${course.slug}`}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs font-bold transition-all duration-200 hover:scale-105 btn-glow"
            style={{
              background: "var(--brand)",
              color: "var(--btn-primary-text)",
            }}
          >
            View Details
            <ArrowRightIcon size={12} />
          </Link>
        </div>
      </div>
    </div>
  );
}
