import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { MenuIcon, XIcon, PhoneIcon } from "lucide-react";
import { NAV_ITEMS, CONTACT_INFO } from "../constants/data";

const TEL_HREF = `tel:${CONTACT_INFO.phonePrimary.replace(/\s/g, "")}`;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/" && !location.hash;
    if (href.startsWith("/#")) {
      return location.pathname === "/" && location.hash === href.slice(1);
    }
    return location.pathname === href || location.pathname.startsWith(href + "/");
  };

  const handleNav = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const hash = href.slice(1);
      if (location.pathname === "/") {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", hash);
      } else {
        navigate(href);
      }
      return;
    }
    navigate(href);
    if (href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <nav
      data-cmp="Navbar"
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 nav-blur ${
        scrolled ? "py-2 shadow-custom" : "py-4"
      }`}
      style={{
        background: scrolled ? "var(--nav-bg)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--card-border)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center group"
            aria-label="GrowthMinds — Home"
          >
            <img
              src="/growthmindslogo1.png"
              alt="GrowthMinds"
              className="h-14 sm:h-14 w-auto -my-2 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <button
                  key={item.href}
                  onClick={() => handleNav(item.href)}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:opacity-100"
                  style={{
                    color: active ? "var(--brand)" : "var(--muted-foreground)",
                    background: active ? "var(--brand-light)" : "transparent",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2">
            <a
              href={TEL_HREF}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
              style={{
                background: "var(--brand)",
                color: "var(--btn-primary-text)",
                boxShadow: "0 0 10px var(--brand-glow)",
              }}
            >
              <PhoneIcon size={11} />
              <span>Enroll Now</span>
            </a>

            <button
              className="lg:hidden p-2 rounded-lg transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: "var(--foreground)", background: "var(--surface)" }}
            >
              {mobileOpen ? <XIcon size={20} /> : <MenuIcon size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
        style={{ background: "var(--nav-bg)", borderTop: "1px solid var(--card-border)" }}
      >
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="px-4 py-3 rounded-lg text-sm font-medium text-left transition-all duration-200"
                style={{
                  color: active ? "var(--brand)" : "var(--foreground)",
                  background: active ? "var(--brand-light)" : "transparent",
                }}
              >
                {item.label}
              </button>
            );
          })}
          <a
            href={TEL_HREF}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold"
            style={{
              background: "var(--brand)",
              color: "var(--btn-primary-text)",
            }}
          >
            <PhoneIcon size={14} />
            Enroll Now – Free Demo
          </a>
        </div>
      </div>
    </nav>
  );
}
