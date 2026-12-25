"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, PencilLine } from "lucide-react";

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

type Errors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "loading" | "done";

const initialValues: FormValues = { fullName: "", email: "", subject: "", message: "" };

function validate(values: FormValues): Errors {
  const errors: Errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please add a subject.";
  } else if (values.subject.trim().length < 3) {
    errors.subject = "Subject must be at least 3 characters.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write your message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

/**
 * Front-end only contact form — no contact API exists in the backend,
 * so submission validates the message and gives honest feedback instead
 * of pretending a message was delivered.
 */
export function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== "idle") setStatus("idle");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // There is no backend endpoint for contact messages yet — show the
    // loading state while "preparing" the message, then give honest feedback.
    setStatus("loading");
    window.setTimeout(() => setStatus("done"), 700);
  };

  const fieldClasses = (field: keyof FormValues) =>
    `mt-1 block w-full rounded-md border px-3 py-2 text-foreground placeholder:text-muted-foreground/60 outline-none transition-colors focus:ring-2 focus:ring-[#117A66] focus:border-[#117A66] ${
      errors[field] ? "border-red-400 bg-red-50/40" : "border-input"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-foreground/80">
            Full name <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={errors.fullName ? "contact-name-error" : undefined}
            className={fieldClasses("fullName")}
          />
          {errors.fullName && (
            <p id="contact-name-error" className="mt-1 text-xs text-red-600">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-foreground/80">
            Email address <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className={fieldClasses("email")}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1 text-xs text-red-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground/80">
          Subject <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          aria-invalid={errors.subject ? true : undefined}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          className={fieldClasses("subject")}
        />
        {errors.subject && (
          <p id="contact-subject-error" className="mt-1 text-xs text-red-600">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground/80">
          Message <span aria-hidden="true" className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClasses("message")} min-h-32 resize-y`}
          placeholder="How can we help?"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-red-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#117A66] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0E5B4C] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Preparing message…" : "Send message"}
      </button>

      {status === "done" && (
        <div
          role="status"
          className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900"
        >
          <p className="flex items-start gap-2 font-semibold">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            Message validated — but not sent.
          </p>
          <p className="mt-1.5">
            Bechedaw doesn&apos;t have a contact-form backend yet, so nothing was delivered. This
            front-end preview will start delivering messages once the contact API is connected.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-card px-4 py-1.5 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100"
          >
            <PencilLine className="h-3.5 w-3.5" aria-hidden="true" />
            Edit message
          </button>
        </div>
      )}
    </form>
  );
}
