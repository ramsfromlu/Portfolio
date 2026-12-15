"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { div as MotionDiv } from "framer-motion/m";
import { ArrowRight, Github, LoaderCircle, Mail, MapPin } from "lucide-react";
import { profile } from "../../content/profile";
import { contactFormSchema, contactTopics, type ContactTopic } from "@/lib/contact-schema";
import { motionTokens } from "@/lib/motion";

type ContactField = "name" | "email" | "message" | "topic";
type ContactFieldErrors = Partial<Record<ContactField, string>>;
type SubmitStatus = "idle" | "submitting" | "success" | "error";
const genericSubmitError = "Your message could not be sent. Please try again.";

const fieldClassName =
  "h-[52px] w-full rounded-[14px] border border-contact-card-border bg-contact-bg px-4 text-base text-contact-text placeholder:text-contact-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent";
const fieldLabelClassName = "text-sm font-semibold text-contact-text";

export function ContactSection() {
  const reduceMotion = useReducedMotion() ?? false;
  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID?.trim();
  const initial = reduceMotion
    ? false
    : { opacity: motionTokens.opacity.start, y: motionTokens.distance.enter };
  const transition = {
    duration: reduceMotion ? 0 : motionTokens.duration.entrance,
    ease: motionTokens.easing.standard,
  };

  useEffect(() => {
    if (!formspreeId && process.env.NODE_ENV === "development") {
      console.warn("NEXT_PUBLIC_FORMSPREE_ID is missing. Set it in .env.local to enable the Contact form.");
    }
  }, [formspreeId]);

  return (
    <section
      id="contact"
      className="contact-section bg-contact-bg px-10 py-24 max-[767px]:px-4"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto grid max-w-[1100px] items-center gap-12 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <MotionDiv
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
          className="flex flex-col gap-7"
        >
          <div className="flex flex-col gap-7">
            <p className="text-xs font-bold tracking-[0.18em] text-contact-accent">CONTACT</p>
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.5rem,5vw,3.25rem)] font-normal leading-[1.15] text-contact-heading"
            >
              Let’s build something practical.
            </h2>
            <p className="text-[17px] leading-[1.7] text-contact-muted">
              I’m open to junior developer roles, internships, and team projects where I can keep learning.
            </p>
          </div>

          <div className="inline-flex min-h-11 w-fit items-center gap-3 rounded-full border border-contact-pill-border bg-contact-pill px-4 text-sm font-medium text-contact-text">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-contact-status shadow-[0_0_0_4px_rgba(74,222,128,0.2)]"
            />
            Available for internships
          </div>

          <div className="grid gap-4">
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-contact-pill-border bg-contact-pill text-contact-accent">
                <Mail size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-contact-subtle">Email</p>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-semibold text-contact-text hover:text-contact-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
                >
                  {profile.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-contact-pill-border bg-contact-pill text-contact-accent">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm text-contact-subtle">Based in</p>
                <p className="font-semibold text-contact-text">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-contact-pill-border px-4 text-sm font-medium text-contact-text transition-colors duration-150 hover:text-contact-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
            >
              <Github size={16} aria-hidden="true" />
              GitHub ↗
            </a>
            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-contact-pill-border px-4 text-sm font-medium text-contact-text transition-colors duration-150 hover:text-contact-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
              >
                LinkedIn ↗
              </a>
            )}
          </div>
        </MotionDiv>

        <MotionDiv
          initial={initial}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={transition}
          className="rounded-[28px] border border-contact-card-border bg-contact-card p-9 shadow-[0_30px_80px_rgba(0,0,0,0.35)] max-[420px]:p-6"
        >
          <ContactForm formspreeId={formspreeId} />
        </MotionDiv>
      </div>
    </section>
  );
}

function ContactForm({ formspreeId }: { formspreeId?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const isSubmitting = useRef(false);
  const [topic, setTopic] = useState<ContactTopic>("Job role");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [errorMessage, setErrorMessage] = useState("");

  function clearFieldError(field: ContactField) {
    setFieldErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const validation = contactFormSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      topic: formData.get("topic"),
      _gotcha: formData.get("_gotcha"),
    });

    if (!validation.success) {
      const errors: ContactFieldErrors = {};
      for (const issue of validation.error.issues) {
        const field = issue.path[0];
        if (
          (field === "name" || field === "email" || field === "message" || field === "topic") &&
          !errors[field]
        ) {
          errors[field] = issue.message;
        }
      }
      if (Object.keys(errors).length === 0) {
        setErrorMessage("Unable to submit this message.");
        setStatus("error");
        return;
      }
      setFieldErrors(errors);
      setStatus("idle");
      return;
    }

    if (!formspreeId || isSubmitting.current) return;
    isSubmitting.current = true;
    setFieldErrors({});
    setErrorMessage("");
    setStatus("submitting");

    try {
      const { name, email, message, topic: selectedTopic, _gotcha } = validation.data;
      const safeName = name.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          topic: selectedTopic,
          message,
          _subject: `[${selectedTopic}] New message from ${safeName}`,
          _gotcha: _gotcha ?? "",
        }),
      });

      if (!response.ok) {
        const result: unknown = await response.json().catch(() => null);
        setErrorMessage(getFormspreeErrorMessage(result));
        setStatus("error");
        return;
      }

      form.reset();
      setTopic("Job role");
      setStatus("success");
    } catch {
      setErrorMessage("We couldn’t send your message. Check your connection and try again.");
      setStatus("error");
    } finally {
      isSubmitting.current = false;
    }
  }

  if (status === "success") {
    return (
      <div className="grid min-h-[420px] place-items-center text-center" role="status" aria-live="polite">
        <div className="max-w-sm">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-contact-pill text-contact-status">
            <Mail size={24} aria-hidden="true" />
          </span>
          <h3 className="mt-6 font-serif text-3xl text-contact-heading">Thanks for reaching out.</h3>
          <p className="mt-3 leading-7 text-contact-muted">
            Your message is on its way. I’ll get back to you as soon as I can.
          </p>
          <button
            type="button"
            className="mt-7 inline-flex min-h-11 items-center rounded-full border border-contact-pill-border px-5 font-semibold text-contact-text transition-colors hover:text-contact-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
            onClick={() => {
              setFieldErrors({});
              setErrorMessage("");
              setStatus("idle");
            }}
          >
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-busy={status === "submitting"}
      className="grid gap-6"
    >
      <fieldset
        role="radiogroup"
        aria-invalid={Boolean(fieldErrors.topic)}
        aria-describedby={fieldErrors.topic ? "contact-topic-error" : undefined}
      >
        <legend className="mb-3 text-sm font-semibold text-contact-text">What’s this about?</legend>
        <div className="flex flex-wrap gap-2">
          {contactTopics.map((option) => (
            <label key={option} className="cursor-pointer">
              <input
                className="peer sr-only"
                type="radio"
                name="topic"
                value={option}
                required
                checked={topic === option}
                aria-describedby={fieldErrors.topic ? "contact-topic-error" : undefined}
                onChange={() => {
                  setTopic(option);
                  clearFieldError("topic");
                }}
              />
              <span className="inline-flex min-h-11 items-center justify-center rounded-full border border-contact-pill-border px-4 text-sm font-medium text-contact-text transition-colors duration-150 peer-checked:border-contact-accent peer-checked:bg-contact-accent peer-checked:font-semibold peer-checked:text-contact-accent-text peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-contact-accent">
                {option}
              </span>
            </label>
          ))}
        </div>
        <FieldError id="contact-topic-error" message={fieldErrors.topic} />
      </fieldset>

      {status === "error" && (
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-contact-error-border bg-contact-error-bg px-4 py-3 text-sm text-contact-error"
        >
          <p>{errorMessage}</p>
          <button
            type="button"
            className="min-h-11 rounded-full border border-contact-error-border px-4 font-semibold text-contact-error transition-colors hover:bg-contact-error-border/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
            onClick={() => formRef.current?.requestSubmit()}
          >
            Retry
          </button>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="contact-name" className={fieldLabelClassName}>Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            required
            maxLength={80}
            className={fieldClassName}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            onChange={() => clearFieldError("name")}
          />
          <FieldError id="contact-name-error" message={fieldErrors.name} />
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-email" className={fieldLabelClassName}>Email</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            required
            maxLength={254}
            className={fieldClassName}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            onChange={() => clearFieldError("email")}
          />
          <FieldError id="contact-email-error" message={fieldErrors.email} />
        </div>
      </div>

      <div className="grid gap-2">
        <label htmlFor="contact-message" className={fieldLabelClassName}>Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          maxLength={4000}
          placeholder="Tell me a bit about the role or project…"
          className="w-full resize-none rounded-[14px] border border-contact-card-border bg-contact-bg px-4 py-3 text-base text-contact-text placeholder:text-contact-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          onChange={() => clearFieldError("message")}
        />
        <FieldError id="contact-message-error" message={fieldErrors.message} />
      </div>

      <div aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="contact-gotcha">Leave this field empty</label>
        <input id="contact-gotcha" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button
        type="submit"
        disabled={status === "submitting" || !formspreeId}
        className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-contact-accent px-6 font-bold text-contact-accent-text transition-colors duration-150 hover:bg-contact-accent/90 disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-contact-accent"
      >
        {status === "submitting" ? (
          <>
            <LoaderCircle size={19} aria-hidden="true" className="animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowRight
              size={18}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </>
        )}
      </button>
      <p className="text-center text-[13px] text-contact-subtle">
        Your message goes straight to my inbox.
      </p>
      {!formspreeId && (
        <p className="text-center text-sm text-contact-subtle" role="status" aria-live="polite">
          The contact form is not configured yet.
        </p>
      )}
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="text-sm text-contact-error" aria-live="polite">
      {message}
    </p>
  );
}

function getFormspreeErrorMessage(payload: unknown): string {
  if (
    typeof payload !== "object" ||
    payload === null ||
    !("errors" in payload) ||
    !Array.isArray(payload.errors)
  ) {
    return genericSubmitError;
  }

  const messages = payload.errors.flatMap((error) =>
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
      ? [error.message]
      : [],
  );
  return messages.length > 0 ? messages.join(" ") : genericSubmitError;
}
