"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { CTAButton } from "@/components/ui/CTAButton";

interface ContactFormProps {
  mode?: "contact" | "admissions";
  title?: string;
  subtitle?: string;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  studentClass: string;
  boardingOption: string;
  enquiryType: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  phone: "",
  email: "",
  studentClass: "",
  boardingOption: "Residential Hostel",
  enquiryType: "Campus Visit",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues, mode: "contact" | "admissions"): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }

  const digits = values.phone.replace(/\D/g, "");
  if (!digits || digits.length < 10 || digits.length > 13) {
    errors.phone = "Please enter a valid 10-digit mobile or telephone number.";
  }

  if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (mode === "admissions" && !values.studentClass) {
    errors.studentClass = "Please select the class you are enquiring for.";
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please enter a short message (at least 10 characters).";
  }

  return errors;
}

export function ContactForm({
  mode = "contact",
  title = "Send Us a Message",
  subtitle,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values, mode);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData(values);
    setValues(INITIAL_VALUES);
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1C1B19] placeholder:text-[#5C5852]/70 transition-colors focus:border-[#B90016] focus:outline-none";

  return (
    <div className="rounded-xl border border-[#E6E0D6] bg-white p-6 shadow-xs sm:p-8">
      <h3 className="font-heading text-2xl font-semibold text-[#1C1B19] sm:text-[1.75rem]">
        {title}
      </h3>
      {subtitle && (
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C5852]">{subtitle}</p>
      )}

      {submittedData && (
        <div
          role="status"
          aria-live="polite"
          className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold">
                Thank you, {submittedData.name}. Your enquiry has been validated.
              </p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-900">
                This website is currently running with client-side form handling
                until server email integration is connected. For immediate
                assistance or to confirm a campus visit date, please call{" "}
                <a
                  href={SITE_CONFIG.phones[0].href}
                  className="font-semibold underline"
                >
                  {SITE_CONFIG.phones[0].display}
                </a>{" "}
                or write to{" "}
                <a
                  href={SITE_CONFIG.email.href}
                  className="font-semibold underline"
                >
                  {SITE_CONFIG.email.display}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Name */}
          <div>
            <label
              htmlFor={`${mode}-name`}
              className="block text-xs font-semibold text-[#1C1B19] sm:text-sm"
            >
              {mode === "admissions" ? "Parent / Guardian Name" : "Your Name"}{" "}
              <span className="text-[#B90016]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${mode}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder="Enter full name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${mode}-name-error` : undefined}
              className={`${inputBaseClass} ${
                errors.name ? "border-[#B90016] bg-[#FCEBED]/60" : "border-[#E6E0D6]"
              }`}
            />
            {errors.name && (
              <p
                id={`${mode}-name-error`}
                role="alert"
                className="mt-1 flex items-center gap-1 text-xs text-[#B90016]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label
              htmlFor={`${mode}-phone`}
              className="block text-xs font-semibold text-[#1C1B19] sm:text-sm"
            >
              Phone Number{" "}
              <span className="text-[#B90016]" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${mode}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={values.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
              placeholder="+91 98XXX XXXXX"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? `${mode}-phone-error` : undefined}
              className={`${inputBaseClass} ${
                errors.phone ? "border-[#B90016] bg-[#FCEBED]/60" : "border-[#E6E0D6]"
              }`}
            />
            {errors.phone && (
              <p
                id={`${mode}-phone-error`}
                role="alert"
                className="mt-1 flex items-center gap-1 text-xs text-[#B90016]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {errors.phone}
              </p>
            )}
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor={`${mode}-email`}
            className="block text-xs font-semibold text-[#15171D] sm:text-sm"
          >
            Your Email{" "}
            <span className="text-[#B90016]" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={`${mode}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            placeholder="parent@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${mode}-email-error` : undefined}
            className={`${inputBaseClass} ${
              errors.email ? "border-[#B90016] bg-[#FCEBED]/60" : "border-[#E6E0D6]"
            }`}
          />
          {errors.email && (
            <p
              id={`${mode}-email-error`}
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs text-[#B90016]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.email}
            </p>
          )}
        </div>

        {/* Mode-specific selector row */}
        {mode === "admissions" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="admissions-class"
                className="block text-xs font-semibold text-[#1C1B19] sm:text-sm"
              >
                Class Seeking Admission{" "}
                <span className="text-[#B90016]" aria-hidden="true">
                  *
                </span>
              </label>
              <select
                id="admissions-class"
                name="studentClass"
                value={values.studentClass}
                onChange={(e) => handleChange("studentClass", e.target.value)}
                aria-invalid={Boolean(errors.studentClass)}
                aria-describedby={
                  errors.studentClass ? "admissions-class-error" : undefined
                }
                className={`${inputBaseClass} ${
                  errors.studentClass
                    ? "border-[#B90016] bg-[#FCEBED]/60"
                    : "border-[#E6E0D6]"
                }`}
              >
                <option value="">Select class (5 to 12)</option>
                <option value="Class 5 – 7 (Foundation)">
                  Classes 5 – 7 (Foundation)
                </option>
                <option value="Class 8 – 10 (Competitive Foundation)">
                  Classes 8 – 10 (Competitive Foundation)
                </option>
                <option value="Class 11 – 12 (Jr. College Science)">
                  Classes 11 – 12 (Jr. College Science)
                </option>
              </select>
              {errors.studentClass && (
                <p
                  id="admissions-class-error"
                  role="alert"
                  className="mt-1 flex items-center gap-1 text-xs text-[#B90016]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {errors.studentClass}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="admissions-boarding"
                className="block text-xs font-semibold text-[#1C1B19] sm:text-sm"
              >
                Residential Preference
              </label>
              <select
                id="admissions-boarding"
                name="boardingOption"
                value={values.boardingOption}
                onChange={(e) => handleChange("boardingOption", e.target.value)}
                className={`${inputBaseClass} border-[#E6E0D6]`}
              >
                <option value="Residential Hostel">
                  Residential Hostel (Boys / Girls)
                </option>
                <option value="Day Scholar Enquiry">
                  Day Scholar Enquiry
                </option>
                <option value="Need Counsellor Guidance">
                  Would like counsellor guidance
                </option>
              </select>
            </div>
          </div>
        ) : (
          <div>
            <label
              htmlFor="contact-enquiry-type"
              className="block text-xs font-semibold text-[#1C1B19] sm:text-sm"
            >
              Enquiry Subject
            </label>
            <select
              id="contact-enquiry-type"
              name="enquiryType"
              value={values.enquiryType}
              onChange={(e) => handleChange("enquiryType", e.target.value)}
              className={`${inputBaseClass} border-[#E6E0D6]`}
            >
              <option value="Campus Visit">Book a Campus Visit</option>
              <option value="Admissions Enquiry">Admissions Enquiry (Classes 5–12)</option>
              <option value="Academics & Boards">Academics &amp; Curriculum</option>
              <option value="Residential Hostel">Hostel &amp; Residential Care</option>
              <option value="Results Information">Request Official Results Record</option>
              <option value="General">General Question</option>
            </select>
          </div>
        )}

        {/* Message */}
        <div>
          <label
            htmlFor={`${mode}-message`}
            className="block text-xs font-semibold text-[#15171D] sm:text-sm"
          >
            Your Message{" "}
            <span className="text-[#B90016]" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id={`${mode}-message`}
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            placeholder={
              mode === "admissions"
                ? "Share your child's current grade, preferred visit date, or questions about hostel and curriculum..."
                : "Let us know how we can help or when you would like to visit the campus..."
            }
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${mode}-message-error` : undefined}
            className={`${inputBaseClass} resize-y ${
              errors.message
                ? "border-[#B90016] bg-[#FCEBED]/60"
                : "border-[#E6E0D6]"
            }`}
          />
          {errors.message && (
            <p
              id={`${mode}-message-error`}
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs text-[#B90016]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {errors.message}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <CTAButton type="submit" size="lg" className="w-full sm:w-auto">
            {mode === "admissions" ? "Submit Admission Enquiry" : "Send Message"}
          </CTAButton>

          <a
            href={SITE_CONFIG.phones[0].href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C5852] hover:text-[#B90016]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B90016]" aria-hidden="true" />
            Or call {SITE_CONFIG.phones[0].display}
          </a>
        </div>
      </form>
    </div>
  );
}
