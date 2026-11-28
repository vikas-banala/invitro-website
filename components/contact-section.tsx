"use client";

import { FormEvent, useState } from "react";
import { useInView } from "@/lib/use-in-view";

type FormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const empty: FormState = { name: "", email: "", company: "", message: "" };

export function ContactSection() {
  const { ref, visible } = useInView<HTMLElement>();
  const [values, setValues] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<FormState> = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.message.trim()) nextErrors.message = "Enter a short message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setSubmitted(true);
  };

  return (
    <section
      ref={ref}
      id="contact"
      className={`content-section contact${visible ? " is-visible" : ""}`}
    >
      <div className="section-kicker">Contact</div>
      <h2>Start a materials conversation.</h2>
      {submitted ? (
        <div className="form-success" role="status">
          <h3>Message received.</h3>
          <p>
            Thank you, {values.name}. We will reply to {values.email} about your
            enquiry. Backend email delivery can be connected later.
          </p>
        </div>
      ) : (
        <form className="contact-form" onSubmit={onSubmit} noValidate>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              value={values.name}
              aria-invalid={Boolean(errors.name)}
              onChange={(event) =>
                setValues((current) => ({ ...current, name: event.target.value }))
              }
              required
            />
            {errors.name ? <span className="field-error">{errors.name}</span> : null}
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              aria-invalid={Boolean(errors.email)}
              onChange={(event) =>
                setValues((current) => ({ ...current, email: event.target.value }))
              }
              required
            />
            {errors.email ? <span className="field-error">{errors.email}</span> : null}
          </label>
          <label>
            Company
            <input
              name="company"
              autoComplete="organization"
              value={values.company}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  company: event.target.value,
                }))
              }
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              value={values.message}
              aria-invalid={Boolean(errors.message)}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  message: event.target.value,
                }))
              }
              required
            />
            {errors.message ? (
              <span className="field-error">{errors.message}</span>
            ) : null}
          </label>
          <button type="submit">Submit</button>
        </form>
      )}
    </section>
  );
}
