"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Enquiry form, shared by /hire and the Northbridge build.
 *
 * Posts to /api/enquiry, which forwards to the SmartFlow intake. If that is
 * not configured the form says so and points at email — a form that appears
 * to send and does not is worse than no form, and "dead contact form" is
 * literally one of the failures I charge to fix.
 *
 * The two select lists are injectable so the same component can ask a
 * services buyer about budget and a hardware buyer about order size. The
 * defaults are the /hire wording.
 */

type State = "idle" | "sending" | "sent" | "error";

/**
 * Build a mailto: carrying everything the visitor already typed.
 *
 * When the intake webhook is not configured the server answers 503, and the
 * old behaviour was to show the address and ask the visitor to retype their
 * enquiry into their mail client. Most people will not. This hands them a
 * prefilled message instead, so a lead still arrives even with no
 * infrastructure behind the form.
 */
function mailtoFallback(email: string, data: Record<string, FormDataEntryValue>) {
  const subject = `Enquiry${data.project ? `: ${String(data.project)}` : ""}`;
  const body = [
    `Name: ${String(data.name ?? "")}`,
    `Email: ${String(data.email ?? "")}`,
    data.project ? `Looking for: ${String(data.project)}` : "",
    data.budget ? `Budget: ${String(data.budget)}` : "",
    "",
    String(data.message ?? ""),
  ]
    .filter(Boolean)
    .join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const defaultProjects = [
  "Landing page",
  "Business website",
  "Landing page + automation",
  "Chatbot",
  "Automation only",
  "Not sure yet",
];

const defaultBudgets = [
  "Under $500 / ₹20k",
  "$500–1,500 / ₹20k–50k",
  "$1,500–3,000 / ₹50k–1L",
  "Over $3,000 / ₹1L+",
  "Need a recommendation",
];

const field =
  "w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-[0.95rem] text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none";

export function EnquiryForm({
  email,
  projectLabel = "What you need",
  projects = defaultProjects,
  budgetLabel = "Budget",
  budgets = defaultBudgets,
  messageLabel = "What are you trying to get done?",
  messagePlaceholder = "A sentence or two is plenty. A link to your current site helps most.",
  submitLabel = "Send enquiry",
}: {
  email: string;
  projectLabel?: string;
  projects?: string[];
  budgetLabel?: string;
  budgets?: string[];
  messageLabel?: string;
  messagePlaceholder?: string;
  submitLabel?: string;
}) {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [mailto, setMailto] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setError("");

    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const payload = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        setError(payload.error ?? "Something went wrong.");
        setMailto(mailtoFallback(email, data));
        setState("error");
        return;
      }

      setState("sent");
    } catch {
      setError("Could not reach the server.");
      setMailto(mailtoFallback(email, data));
      setState("error");
    }
  }

  if (state === "sent") {
    return (
      <div className="rounded-card border border-accent bg-surface-2 p-7">
        <h3 className="text-base font-semibold text-ink">Got it.</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          You should have an acknowledgement in your inbox within a minute — if
          it is not there, check spam, then email me directly. I reply to
          everything within one working day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className={field}
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">{projectLabel}</span>
          <select name="project" className={field} defaultValue={projects[0]}>
            {projects.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-sm font-medium text-ink">{budgetLabel}</span>
          <select name="budget" className={field} defaultValue={budgets[1] ?? budgets[0]}>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-ink">{messageLabel}</span>
        <textarea
          name="message"
          required
          rows={5}
          placeholder={messagePlaceholder}
          className={cn(field, "resize-y")}
        />
      </label>

      {/* Honeypot. Hidden from people, irresistible to bots. */}
      <div className="hidden" aria-hidden>
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-1 inline-flex h-12 items-center justify-center rounded-full bg-accent px-7 text-[0.95rem] font-medium text-on-accent transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : submitLabel}
      </button>

      {state === "error" ? (
        <div role="alert" className="rounded-card border border-line bg-surface-2 p-5">
          <p className="text-sm leading-relaxed text-ink">{error}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Nothing you typed is lost — this opens your mail app with the whole
            enquiry already written out. Or write to {email} directly.
          </p>
          <a
            href={mailto}
            className="mt-4 inline-flex h-11 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-on-accent transition-opacity hover:opacity-90"
          >
            Send it by email instead
          </a>
        </div>
      ) : null}
    </form>
  );
}
