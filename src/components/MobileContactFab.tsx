import { Link, useLocation } from "react-router-dom";
import { PhoneIcon } from "lucide-react";

/**
 * Floating "Enquire" button shown only on mobile / tablet (hidden on lg+ desktop,
 * where the full navbar already exposes Contact + Enroll Now).
 * Hidden on the Contact page itself (the form is already there).
 */
export default function MobileContactFab() {
  const location = useLocation();
  if (location.pathname === "/contact") return null;

  return (
    <Link
      to="/contact"
      aria-label="Contact us"
      onClick={() => window.scrollTo({ top: 0 })}
      className="lg:hidden fixed bottom-5 right-5 z-[90] flex items-center justify-center"
    >
      {/* gentle attention ring */}
      <span
        className="absolute inline-flex h-14 w-14 rounded-full opacity-30 animate-ping"
        style={{ background: "var(--brand)" }}
        aria-hidden
      />
      {/* button */}
      <span
        className="relative inline-flex h-14 w-14 rounded-full items-center justify-center transition-transform duration-200 active:scale-95"
        style={{
          background: "var(--brand)",
          color: "var(--btn-primary-text)",
          boxShadow: "0 10px 28px var(--brand-glow), 0 4px 12px rgba(0,0,0,0.2)",
        }}
      >
        <PhoneIcon size={22} />
      </span>
    </Link>
  );
}
