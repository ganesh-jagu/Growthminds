import { useState, useEffect, useRef } from "react";
import { StarIcon, QuoteIcon } from "lucide-react";
import { TESTIMONIALS } from "../constants/data";

const ADVANCE_MS = 5000;

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".scroll-reveal").forEach((el, i) => {
              setTimeout(() => (el as HTMLElement).classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => {
      setActive((a) => (a === TESTIMONIALS.length - 1 ? 0 : a + 1));
    }, ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  return (
    <section
      id="reviews"
      data-cmp="ReviewsSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative overflow-hidden"
      style={{ background: "var(--section-alt)" }}
    >
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 100%, var(--brand-light) 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8 scroll-reveal">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--card-border)",
              color: "var(--brand)",
            }}
          >
            <StarIcon size={12} />
            Student Success Stories
          </div>
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3"
            style={{ color: "var(--foreground)" }}
          >
            From Learners to
            <span className="gradient-text"> Earners.</span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: "var(--muted-foreground)" }}
          >
            Don't take our word for it. Here's what our alumni have to say about
            their GrowthMinds India experience.
          </p>
        </div>

        {/* Main featured review */}
        <div
          className="scroll-reveal max-w-3xl mx-auto"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="relative p-6 sm:p-7 rounded-2xl border transition-all duration-500"
            style={{
              background: "var(--card)",
              borderColor: "var(--card-border)",
              boxShadow: "0 0 32px var(--brand-glow), 0 14px 40px var(--shadow-color)",
            }}
          >
            {/* Quote icon */}
            <div
              className="absolute top-5 right-5 opacity-20"
              style={{ color: "var(--brand)" }}
            >
              <QuoteIcon size={44} />
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-3">
              {[1, 2, 3, 4, 5].map((s) => (
                <StarIcon key={s} size={16} className="fill-yellow-400" style={{ color: "#facc15" }} />
              ))}
            </div>

            {/* Review text */}
            <p
              className="text-base sm:text-lg leading-relaxed mb-4 relative z-10"
              style={{ color: "var(--foreground)" }}
            >
              "{TESTIMONIALS[active].review}"
            </p>

            {/* Author */}
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{ background: "var(--brand-light)", color: "var(--brand)" }}
                >
                  {TESTIMONIALS[active].name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div
                    className="font-bold text-sm"
                    style={{ color: "var(--foreground)" }}
                  >
                    {TESTIMONIALS[active].name}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {TESTIMONIALS[active].role} @ {TESTIMONIALS[active].company}
                  </div>
                </div>
              </div>
              <div
                className="px-4 py-2 rounded-xl text-sm font-bold border"
                style={{
                  background: "var(--brand-light)",
                  borderColor: "var(--brand)",
                  color: "var(--brand)",
                }}
              >
                CTC: {TESTIMONIALS[active].salary}
              </div>
            </div>
          </div>

          {/* Progress dots — empty circles, active one fills like a loading bar */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {TESTIMONIALS.map((_, i) => {
              const isActive = i === active;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="relative rounded-full overflow-hidden transition-all duration-300"
                  style={{
                    width: isActive ? "32px" : "8px",
                    height: "8px",
                    background: isActive ? "var(--brand-light)" : "transparent",
                    border: isActive ? "none" : "1.5px solid var(--card-border)",
                  }}
                >
                  {isActive && (
                    <span
                      key={`${active}-${paused}`}
                      className="absolute inset-0 origin-left"
                      style={{
                        background: "var(--brand)",
                        animation: `progress-fill ${ADVANCE_MS}ms linear forwards`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Thumbnail row */}
        <div className="scroll-reveal flex flex-wrap gap-3 justify-center mt-6">
          {TESTIMONIALS.map((t, i) => {
            const initials = t.name
              .split(" ")
              .map((n) => n[0])
              .join("");
            return (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border transition-all duration-200 hover:scale-105 ${
                  active === i ? "ring-1" : ""
                }`}
                style={{
                  background: active === i ? "var(--brand-light)" : "var(--card)",
                  borderColor: active === i ? "var(--brand)" : "var(--card-border)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                  style={{
                    background: active === i ? "var(--brand)" : "var(--brand-light)",
                    color: active === i ? "var(--btn-primary-text)" : "var(--brand)",
                  }}
                >
                  {initials}
                </div>
                <div className="text-left">
                  <div
                    className="text-xs font-bold"
                    style={{ color: active === i ? "var(--brand)" : "var(--foreground)" }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-[10px]"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {t.company}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
