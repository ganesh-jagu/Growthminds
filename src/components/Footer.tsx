import { Link } from "react-router-dom";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  YoutubeIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "lucide-react";
import { CONTACT_INFO, STATS, COURSES } from "../constants/data";

const studentsTrained =
  STATS.find((s) => s.label === "Students Trained")?.value ?? "250+";

// Each footer course links straight to its own detail page
const courseLinks = COURSES.slice(0, 6).map((c) => ({
  label: c.title,
  slug: c.slug,
}));

const quickLinks: { label: string; href: string; type: "route" | "hash" }[] = [
  { label: "About Us", href: "/about", type: "route" },
  { label: "All Courses", href: "/courses", type: "route" },
  { label: "Placements", href: "/placements", type: "route" },
  { label: "Reviews", href: "/#reviews", type: "hash" },
  { label: "FAQ", href: "/#faq", type: "hash" },
  { label: "Contact Us", href: "/contact", type: "route" },
];

const socials = [
  { icon: <YoutubeIcon size={16} />, label: "YouTube", href: "#" },
  { icon: <InstagramIcon size={16} />, label: "Instagram", href: "#" },
  { icon: <LinkedinIcon size={16} />, label: "LinkedIn", href: "#" },
  { icon: <TwitterIcon size={16} />, label: "Twitter/X", href: "#" },
];

export default function Footer() {
  return (
    <footer
      data-cmp="Footer"
      className="pt-8 pb-6 relative overflow-hidden"
      style={{ background: "#f6eedb" }}
    >
      {/* Top gradient accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--brand), transparent)",
        }}
      />

      {/* Subtle gold halo at top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[260px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(217,119,6,0.10) 0%, transparent 70%)",
          filter: "blur(50px)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-10">
          {/* Brand column */}
          <div className="lg:col-span-4 text-center sm:text-left">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center mb-4"
              aria-label="GrowthMinds — Home"
            >
              <img
                src="/growthmindslogo1.png"
                alt="GrowthMinds"
                className="h-12 w-auto"
              />
            </Link>
            <p
              className="text-sm leading-relaxed mb-5 max-w-sm mx-auto sm:mx-0"
              style={{ color: "var(--muted-foreground)" }}
            >
              Transforming careers through industry-led training, mentorship,
              and guaranteed placement support. Join {studentsTrained} alumni
              building real tech careers.
            </p>

            {/* Social icons */}
            <div className="flex gap-2.5 justify-center sm:justify-start">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center border transition-all duration-200 hover:scale-110"
                  style={{
                    background: "var(--card)",
                    borderColor: "var(--card-border)",
                    color: "var(--muted-foreground)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--brand)";
                    e.currentTarget.style.borderColor = "var(--brand)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--muted-foreground)";
                    e.currentTarget.style.borderColor = "var(--card-border)";
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand)" }}
            >
              Courses
            </h4>
            <ul className="flex flex-col gap-2.5">
              {courseLinks.map((l) => (
                <li key={l.slug}>
                  <Link
                    to={`/courses/${l.slug}`}
                    onClick={() => window.scrollTo({ top: 0 })}
                    className="text-sm transition-colors"
                    style={{ color: "var(--muted-foreground)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--brand)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--muted-foreground)")
                    }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 text-center sm:text-left">
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand)" }}
            >
              Company
            </h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.href}
                    onClick={() => {
                      // plain route (no hash) → jump to top
                      if (!l.href.includes("#")) window.scrollTo({ top: 0 });
                    }}
                    className="text-sm transition-colors"
                    style={{ color: "var(--muted-foreground)" }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--brand)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--muted-foreground)")
                    }
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 text-center sm:text-left">
            <h4
              className="text-xs font-bold uppercase tracking-widest mb-4"
              style={{ color: "var(--brand)" }}
            >
              Get In Touch
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href={`tel:${CONTACT_INFO.phonePrimary.replace(/\s/g, "")}`}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-sm transition-colors"
                style={{ color: "var(--foreground)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--brand)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--foreground)")
                }
              >
                <PhoneIcon size={14} style={{ color: "var(--brand)" }} />
                {CONTACT_INFO.phonePrimary}
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-sm transition-colors"
                style={{ color: "var(--foreground)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--brand)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--foreground)")
                }
              >
                <MailIcon size={14} style={{ color: "var(--brand)" }} />
                {CONTACT_INFO.email}
              </a>
              <div
                className="flex items-start justify-center sm:justify-start gap-2.5 text-sm leading-relaxed"
                style={{ color: "var(--foreground)" }}
              >
                <MapPinIcon
                  size={14}
                  className="mt-1 flex-shrink-0"
                  style={{ color: "var(--brand)" }}
                />
                <span>
                  {CONTACT_INFO.addressLine},
                  <br />
                  {CONTACT_INFO.addressSub}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-5 border-t flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderColor: "var(--card-border)" }}
        >
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            © 2026 GrowthMinds India. All rights reserved. ISO 9001:2015 Certified.
          </p>
          <div className="flex items-center gap-5">
            {["Privacy Policy", "Terms of Service", "Refund Policy"].map((t) => (
              <a
                key={t}
                href="#"
                className="text-xs transition-colors"
                style={{ color: "var(--muted-foreground)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--brand)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--muted-foreground)")
                }
              >
                {t}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
