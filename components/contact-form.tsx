"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Script from "next/script";

type ContactFields = {
  name: string;
  email: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const initialFields: ContactFields = {
  name: "",
  email: "",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string },
      ) => Promise<string>;
    };
  }
}

export default function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(initialFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const nextErrors: ContactErrors = {};

    if (!fields.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!fields.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!emailPattern.test(fields.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!fields.message.trim()) {
      nextErrors.message = "Please enter a short message.";
    }

    return nextErrors;
  };

  const getRecaptchaToken = async () => {
    if (!recaptchaSiteKey) {
      throw new Error(
        "reCAPTCHA is not configured yet. Add NEXT_PUBLIC_RECAPTCHA_SITE_KEY.",
      );
    }

    if (!window.grecaptcha) {
      throw new Error(
        "reCAPTCHA is still loading. Please wait a moment and try again.",
      );
    }

    return new Promise<string>((resolve, reject) => {
      window.grecaptcha?.ready(() => {
        window.grecaptcha
          ?.execute(recaptchaSiteKey, { action: "contact_form_submit" })
          .then(resolve)
          .catch(() => {
            reject(
              new Error(
                "reCAPTCHA verification could not be completed. Please try again.",
              ),
            );
          });
      });
    });
  };

  const handleChange =
    (field: keyof ContactFields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;

      setFields((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setIsSubmitted(false);
      setSubmitError(null);
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(null);
    setIsSubmitted(false);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    try {
      setIsSubmitting(true);
      const recaptchaToken = await getRecaptchaToken();

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...fields,
          recaptchaToken,
        }),
      });

      const result = (await response.json()) as {
        message?: string;
        fieldErrors?: ContactErrors;
      };

      if (!response.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }

        setSubmitError(
          result.message ?? "We could not send your message right now.",
        );
        return;
      }

      setFields(initialFields);
      setIsSubmitted(true);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not send your message right now.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {recaptchaSiteKey && (
        <>
          <Script
            src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
            strategy="afterInteractive"
          />
          <style
            dangerouslySetInnerHTML={{
              __html: `.grecaptcha-badge { visibility: hidden !important; }`,
            }}
          />
        </>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label
          className="mb-1 block text-sm font-medium text-indigo-200/65"
          htmlFor="contact-name"
        >
          Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={fields.name}
          onChange={handleChange("name")}
          className="form-input w-full"
          placeholder="Your full name"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-2 text-sm text-rose-300">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-1 block text-sm font-medium text-indigo-200/65"
          htmlFor="contact-email"
        >
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          value={fields.email}
          onChange={handleChange("email")}
          className="form-input w-full"
          placeholder="name@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-2 text-sm text-rose-300">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          className="mb-1 block text-sm font-medium text-indigo-200/65"
          htmlFor="contact-message"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          value={fields.message}
          onChange={handleChange("message")}
          className="form-textarea w-full"
          rows={5}
          placeholder="Tell us about your project, platform, or integration requirements."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-sm text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      <button
        disabled={isSubmitting}
        className="btn w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%] disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? "Sending..." : "Submit"}
      </button>

      {submitError && (
        <p className="rounded-lg border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
          {submitError}
        </p>
      )}

      {isSubmitted && (
        <p className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Thank you. Your enquiry has been sent successfully.
        </p>
      )}

      {recaptchaSiteKey && (
        <p className="text-center text-[0.6875rem] leading-relaxed text-indigo-200/45">
          This site is protected by reCAPTCHA and the Google{" "}
          <a
            className="text-indigo-200/70 underline decoration-indigo-200/30 underline-offset-2 hover:text-indigo-200"
            href="https://policies.google.com/privacy"
            rel="noreferrer"
            target="_blank"
          >
            Privacy Policy
          </a>{" "}
          and{" "}
          <a
            className="text-indigo-200/70 underline decoration-indigo-200/30 underline-offset-2 hover:text-indigo-200"
            href="https://policies.google.com/terms"
            rel="noreferrer"
            target="_blank"
          >
            Terms of Service
          </a>{" "}
          apply.
        </p>
      )}
      </form>
    </>
  );
}
