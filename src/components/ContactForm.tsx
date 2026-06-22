"use client";

import { useState, type FormEvent } from "react";

// Replace this with your own Formspree (or similar) endpoint:
// 1. Create a free form at https://formspree.io
// 2. Swap the ID below for yours
const FORM_ENDPOINT = "https://formspree.io/f/mgojwrrq";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="mt-10 max-w-prose border border-pine bg-paper-dim p-6 text-ink"
      >
        <p className="font-mono text-sm text-pine">Message sent</p>
        <p className="mt-2 text-ink-soft">
          Thanks for reaching out — I&apos;ll reply by email shortly.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-10 max-w-prose space-y-6"
      noValidate
    >
      <div>
        <label htmlFor="name" className="label">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-pine"
        />
      </div>

      <div>
        <label htmlFor="email" className="label">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="mt-2 w-full border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-pine"
        />
      </div>

      <div>
        <label htmlFor="message" className="label">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          className="mt-2 w-full border border-line bg-paper px-4 py-3 text-ink outline-none transition-colors focus:border-pine"
        />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="border border-ink bg-ink px-6 py-3 font-mono text-sm text-paper transition-colors hover:bg-pine hover:border-pine disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p role="alert" className="font-mono text-sm text-amber-dark">
            Something went wrong — email me directly instead.
          </p>
        )}
      </div>
    </form>
  );
}
