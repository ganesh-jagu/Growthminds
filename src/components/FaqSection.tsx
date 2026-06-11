import { useState, useEffect, useRef } from "react";
import { ChevronDownIcon, ChevronUpIcon, HelpCircleIcon } from "lucide-react";
import { FAQ_ITEMS } from "../constants/data";

export default function FaqSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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
      id="faq"
      data-cmp="FaqSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative"
      style={{ background: "var(--background)" }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <HelpCircleIcon size={12} />
            Common Questions
          </div>
          <h2
            className="text-3xl sm:text-4xl font-black mb-3"
            style={{ color: "var(--foreground)" }}
          >
            Frequently Asked
            <span className="gradient-text"> Questions</span>
          </h2>
        </div>

        {/* FAQ Items — two per row on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-start">
          {FAQ_ITEMS.map((faq, i) => (
            <div
              key={faq.question}
              className="scroll-reveal rounded-2xl border overflow-hidden transition-all duration-300"
              style={{
                background: "var(--card)",
                borderColor: openIndex === i ? "var(--brand)" : "var(--card-border)",
                boxShadow: openIndex === i ? `0 0 16px var(--brand-glow)` : "none",
              }}
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span
                  className="text-sm font-semibold pr-4"
                  style={{ color: openIndex === i ? "var(--brand)" : "var(--foreground)" }}
                >
                  {faq.question}
                </span>
                <span style={{ color: "var(--brand)", flexShrink: 0 }}>
                  {openIndex === i ? (
                    <ChevronUpIcon size={18} />
                  ) : (
                    <ChevronDownIcon size={18} />
                  )}
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: openIndex === i ? "1fr" : "0fr" }}
              >
                <div className="overflow-hidden">
                  <div
                    className="px-5 pb-5 pt-4 text-sm leading-relaxed border-t"
                    style={{
                      color: "var(--muted-foreground)",
                      borderColor: "var(--card-border)",
                    }}
                  >
                    {faq.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-6 scroll-reveal">
          <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            Still have questions?{" "}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="font-semibold transition-colors hover:underline"
              style={{ color: "var(--brand)" }}
            >
              Chat with our team →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
