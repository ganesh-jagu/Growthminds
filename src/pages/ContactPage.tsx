import { useEffect } from "react";
import { MessageSquareIcon } from "lucide-react";
import ContactSection from "../components/ContactSection";

export default function ContactPage() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div data-cmp="ContactPage">
      {/* Page hero */}
      <section
        className="pt-24 sm:pt-20 pb-3 sm:pb-4 relative overflow-hidden"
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
          <span
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3 border"
            style={{
              background: "var(--brand-light)",
              borderColor: "var(--brand)",
              color: "var(--brand)",
            }}
          >
            <MessageSquareIcon size={12} />
            Get In Touch
          </span>
          <h1
            className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.05] tracking-tight mb-3"
            style={{ color: "var(--foreground)" }}
          >
            Let's Plan Your{" "}
            <em
              className="not-italic font-serif italic"
              style={{ color: "var(--brand)" }}
            >
              Career Move.
            </em>
          </h1>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "var(--muted-foreground)" }}
          >
            Fill out the form below or reach us directly. Our admissions team
            replies within 24 hours with a personalised learning plan.
          </p>
        </div>
      </section>

      {/* Contact form + info — header hidden because the page hero above already serves that role */}
      <ContactSection showHeader={false} />
    </div>
  );
}
