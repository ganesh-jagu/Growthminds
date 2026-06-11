import { useState, useEffect, useRef } from "react";
import {
  PhoneIcon,
  MailIcon,
  MapPinIcon,
  SendIcon,
  MessageSquareIcon,
  ClockIcon,
} from "lucide-react";
import { toast } from "sonner";
import { CONTACT_INFO, COURSES } from "../constants/data";

interface ContactSectionProps {
  showHeader?: boolean;
}

// Google Apps Script Web App endpoint (writes submissions to the Google Sheet).
// To change it later, just replace this URL with your new /exec deployment URL.
const GOOGLE_SHEETS_WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbxkb527Pc_gl0_pyZcp7GSu152puKOpzvyKeYK3C82s_kyBbiEGk4kl0mbNp0t7V1zN/exec";

type FormState = {
  name: string;
  email: string;
  phone: string;
  course: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

function validateForm(data: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!data.name.trim()) {
    errors.name = "Please enter your name.";
  } else if (data.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  } else if (!/^[a-zA-Z\s'.-]+$/.test(data.name.trim())) {
    errors.name = "Name can only contain letters and spaces.";
  }

  if (!data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = "Enter a valid email like name@example.com.";
  }

  const phoneDigits = data.phone.replace(/\D/g, "");
  if (!data.phone.trim()) {
    errors.phone = "Please enter your phone number.";
  } else if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = "Enter a valid phone number (10–13 digits).";
  } else if (phoneDigits.length === 10 && !/^[6-9]/.test(phoneDigits)) {
    errors.phone = "Indian mobile numbers start with 6, 7, 8, or 9.";
  }

  if (!data.course) {
    errors.course = "Please select a course you're interested in.";
  }

  if (data.message && data.message.length > 500) {
    errors.message = "Message is too long (max 500 characters).";
  }

  return errors;
}

export default function ContactSection({ showHeader = true }: ContactSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear this field's error as the user corrects it
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const fieldErrors = validateForm(form);
    const key = e.target.name as keyof FormState;
    if (fieldErrors[key]) {
      setErrors((prev) => ({ ...prev, [key]: fieldErrors[key] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      // focus first errored field for accessibility
      const firstError = Object.keys(validationErrors)[0];
      const el = document.querySelector<HTMLElement>(`[name="${firstError}"]`);
      el?.focus();
      toast.error("Please fix the highlighted fields and try again.");
      return;
    }

    setSubmitting(true);
    try {
      await fetch(GOOGLE_SHEETS_WEBAPP_URL, {
        method: "POST",
        // no-cors: Apps Script doesn't send CORS headers, so we send a
        // "simple" request (text/plain) and treat completion as success.
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          course: form.course,
          message: form.message.trim(),
          submittedAt: new Date().toLocaleString("en-IN"),
          source: window.location.href,
        }),
      });

      toast.success(`Thanks ${form.name}! We'll contact you within 24 hours. 🚀`);
      setForm({ name: "", email: "", phone: "", course: "", message: "" });
      setErrors({});
    } catch {
      toast.error(
        "Couldn't send right now. Please try again, or reach us on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldStyle = (hasError: boolean) => ({
    background: "var(--surface)",
    borderColor: hasError ? "#dc2626" : "var(--card-border)",
    color: "var(--foreground)",
  });

  const contactItems = [
    {
      icon: <PhoneIcon size={18} />,
      label: "Phone / WhatsApp",
      value: CONTACT_INFO.phonePrimary,
      sub: CONTACT_INFO.phoneSecondary,
    },
    {
      icon: <MailIcon size={18} />,
      label: "Email Us",
      value: CONTACT_INFO.email,
      sub: CONTACT_INFO.emailSecondary,
    },
    {
      icon: <MapPinIcon size={18} />,
      label: "Visit Us",
      value: CONTACT_INFO.addressLine,
      sub: CONTACT_INFO.addressSub,
    },
    {
      icon: <ClockIcon size={18} />,
      label: "Office Hours",
      value: CONTACT_INFO.officeHours,
      sub: CONTACT_INFO.officeHoursSub,
    },
  ];

  // Course dropdown is derived from the actual course catalogue
  const courseOptions = [...COURSES.map((c) => c.title), "Other"];

  return (
    <section
      id="contact"
      data-cmp="ContactSection"
      ref={sectionRef}
      className="py-6 sm:py-8 relative overflow-hidden"
      style={{ background: "var(--section-alt)" }}
    >
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 20% 50%, var(--brand-light) 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header — hidden when rendered inside a page with its own hero */}
        {showHeader && (
          <div className="text-center mb-6 sm:mb-8 scroll-reveal">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-3 border"
              style={{
                background: "var(--brand-light)",
                borderColor: "var(--card-border)",
                color: "var(--brand)",
              }}
            >
              <MessageSquareIcon size={12} />
              Get In Touch
            </div>
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-black mb-3"
              style={{ color: "var(--foreground)" }}
            >
              Start Your Journey
              <span className="gradient-text"> Today</span>
            </h2>
            <p
              className="text-base max-w-xl mx-auto"
              style={{ color: "var(--muted-foreground)" }}
            >
              Fill out the form and our admissions team will reach out within 24 hours
              with a personalised learning plan.
            </p>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left — Contact Info */}
          <div className="lg:w-5/12 flex flex-col gap-4">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="scroll-reveal flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200"
                style={{
                  background: "var(--card)",
                  borderColor: "var(--card-border)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--brand-light)",
                    color: "var(--brand)",
                    boxShadow: "0 0 12px var(--brand-glow)",
                  }}
                >
                  {item.icon}
                </div>
                <div>
                  <div
                    className="text-xs font-semibold mb-0.5"
                    style={{ color: "var(--brand)" }}
                  >
                    {item.label}
                  </div>
                  <div className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                    {item.value}
                  </div>
                  <div className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                    {item.sub}
                  </div>
                </div>
              </div>
            ))}

            {/* WhatsApp CTA — wa.me needs digits only (no +, no spaces) */}
            <a
              href={`https://wa.me/${CONTACT_INFO.whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="scroll-reveal flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-105 btn-glow border"
              style={{
                background: "#25D366",
                color: "#fff",
                borderColor: "#25D366",
              }}
            >
              <MessageSquareIcon size={16} />
              Chat on WhatsApp
            </a>
          </div>

          {/* Right — Form (no scroll-reveal so it loads instantly on /contact) */}
          <div className="lg:w-7/12">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-5 sm:p-6 rounded-2xl border"
              style={{
                background: "var(--card)",
                borderColor: "var(--card-border)",
                boxShadow: `0 0 32px var(--brand-glow)`,
              }}
            >
              <h3
                className="text-lg font-bold mb-4"
                style={{ color: "var(--foreground)" }}
              >
                Request Free Counselling Session
              </h3>

              <div className="flex flex-col gap-3">
                {/* Name + Email */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John Doe"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "contact-name-err" : undefined}
                      className="px-4 py-2.5 rounded-xl text-sm outline-none border transition-all duration-200 focus:ring-1"
                      style={fieldStyle(!!errors.name)}
                    />
                    {errors.name && (
                      <span
                        id="contact-name-err"
                        className="text-xs"
                        style={{ color: "#dc2626" }}
                      >
                        {errors.name}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="john@gmail.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "contact-email-err" : undefined}
                      className="px-4 py-2.5 rounded-xl text-sm outline-none border transition-all duration-200"
                      style={fieldStyle(!!errors.email)}
                    />
                    {errors.email && (
                      <span
                        id="contact-email-err"
                        className="text-xs"
                        style={{ color: "#dc2626" }}
                      >
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Phone + Course */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-phone"
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="+91 8125204347"
                      inputMode="tel"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? "contact-phone-err" : undefined}
                      className="px-4 py-2.5 rounded-xl text-sm outline-none border transition-all duration-200"
                      style={fieldStyle(!!errors.phone)}
                    />
                    {errors.phone && (
                      <span
                        id="contact-phone-err"
                        className="text-xs"
                        style={{ color: "#dc2626" }}
                      >
                        {errors.phone}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-course"
                      className="text-xs font-semibold"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      Course Interested In *
                    </label>
                    <select
                      id="contact-course"
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={!!errors.course}
                      aria-describedby={errors.course ? "contact-course-err" : undefined}
                      className="px-4 py-2.5 rounded-xl text-sm outline-none border transition-all duration-200"
                      style={fieldStyle(!!errors.course)}
                    >
                      <option value="">Select a course</option>
                      {courseOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    {errors.course && (
                      <span
                        id="contact-course-err"
                        className="text-xs"
                        style={{ color: "#dc2626" }}
                      >
                        {errors.course}
                      </span>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-semibold flex items-center justify-between"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <span>Your Message</span>
                    <span className="text-[10px] opacity-70">
                      {form.message.length}/500
                    </span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    rows={3}
                    maxLength={500}
                    placeholder="Tell us about your background, goals or any questions..."
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "contact-message-err" : undefined}
                    className="px-4 py-2.5 rounded-xl text-sm outline-none border resize-none transition-all duration-200"
                    style={fieldStyle(!!errors.message)}
                  />
                  {errors.message && (
                    <span
                      id="contact-message-err"
                      className="text-xs"
                      style={{ color: "#dc2626" }}
                    >
                      {errors.message}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm btn-glow transition-all duration-300 hover:scale-105 disabled:opacity-60 disabled:scale-100"
                  style={{
                    background: "var(--brand)",
                    color: "var(--btn-primary-text)",
                  }}
                >
                  {submitting ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin border-2 border-white/30 border-t-white w-4 h-4 rounded-full" />
                      Sending...
                    </span>
                  ) : (
                    <>
                      <SendIcon size={15} />
                      Submit — Get Free Counselling
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

    </section>
  );
}
