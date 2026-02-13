"use client";

import { useState, type FormEvent } from "react";
import { siteConfig, socialLinks } from "@/lib/data";
import { GitHubIcon, LinkedInIcon, TwitterIcon, MailIcon } from "./icons";
import ScrollReveal from "./scroll-reveal";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement)
        .value,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 px-6">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-fg sm:text-4xl">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="mb-12 text-muted">
            Have a project in mind or just want to chat? I&apos;d love to hear
            from you.
          </p>
        </ScrollReveal>

        {siteConfig.useApiRoute ? (
          <ScrollReveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="mx-auto max-w-lg space-y-4 text-left"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  name="name"
                  type="text"
                  placeholder="Name"
                  required
                  className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
                <input
                  name="email"
                  type="email"
                  placeholder="Email"
                  required
                  className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
                />
              </div>
              <textarea
                name="message"
                placeholder="Your message..."
                rows={5}
                required
                className="w-full rounded-lg border border-border bg-card px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
              >
                {status === "sending"
                  ? "Sending..."
                  : status === "sent"
                    ? "Message Sent!"
                    : "Send Message"}
              </button>
              {status === "error" && (
                <p className="text-center text-sm text-red-500">
                  Something went wrong. Please try again.
                </p>
              )}
            </form>
          </ScrollReveal>
        ) : (
          <ScrollReveal delay={0.1}>
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              <MailIcon className="size-4" />
              {siteConfig.email}
            </a>
          </ScrollReveal>
        )}

        {/* Social links */}
        <ScrollReveal delay={0.2}>
          <div className="mt-12 flex items-center justify-center gap-6">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
              aria-label="GitHub"
            >
              <GitHubIcon className="size-6" />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
              aria-label="LinkedIn"
            >
              <LinkedInIcon className="size-6" />
            </a>
            <a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-fg"
              aria-label="Twitter"
            >
              <TwitterIcon className="size-6" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
