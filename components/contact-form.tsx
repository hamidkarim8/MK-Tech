"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";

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

export default function ContactForm() {
  const [fields, setFields] = useState<ContactFields>(initialFields);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleChange =
    (field: keyof ContactFields) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;

      setFields((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
      setIsSubmitted(false);
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setFields(initialFields);
    setIsSubmitted(true);
  };

  return (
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

      <button className="btn w-full bg-linear-to-t from-indigo-600 to-indigo-500 bg-[length:100%_100%] bg-[bottom] text-white shadow-[inset_0px_1px_0px_0px_--theme(--color-white/.16)] hover:bg-[length:100%_150%]">
        Submit
      </button>

      {isSubmitted && (
        <p className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          Thank you. Your enquiry has been captured successfully.
        </p>
      )}
    </form>
  );
}
