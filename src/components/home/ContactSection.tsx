"use client";

import { useState, FormEvent } from "react";
import { Check, Copy, ArrowUpRight, Send, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { LocalTime } from "@/components/LocalTime";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback
      setCopied(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to send your message. Please try emailing directly.");
        return;
      }

      setStatus("success");
      setFeedback("Message received. Thank you — I will reply within a day.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error while sending message. Please email directly.");
    }
  };

  return (
    <section
      id="contact-section"
      data-tone="paper"
      className="tone-paper relative border-t border-line py-[clamp(4.5rem,10vw,9rem)]"
    >
      <div className="wrap">
        <div className="mb-12">
          <span className="text-meta text-muted">(05) Contact</span>
          <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[0.98] tracking-tight">
            Let&apos;s build something{" "}
            <span className="accent-serif text-[#e8363c]">real.</span>
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div className="space-y-6">
              {/* Email + Copy */}
              <div className="rounded-card border border-line bg-black/[0.02] p-6">
                <p className="text-meta text-muted">Email</p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-lg font-medium tracking-tight text-ink hover:text-[#e8363c] break-all"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-pill border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-[#e8363c] hover:text-[#e8363c]"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-emerald-600" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Socials & Resume */}
              <div className="rounded-card border border-line bg-black/[0.02] p-6">
                <p className="text-meta text-muted">Elsewhere</p>
                <ul className="mt-4 grid grid-cols-2 gap-3">
                  {PROFILE.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between rounded-tile border border-line bg-white px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-[#e8363c] hover:text-[#e8363c]"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="size-3.5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#e8363c]" />
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 border-t border-line pt-4">
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-[#e8363c]"
                  >
                    <FileText className="size-4" />
                    <span>Download Résumé (PDF)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Based in */}
            <div className="tone-ink grain relative overflow-hidden rounded-card p-6">
              <p className="text-meta relative z-10 text-white/55">Based in</p>
              <p className="relative z-10 mt-2 text-xl font-medium text-white">
                {PROFILE.location}
              </p>
              <LocalTime className="relative z-10 mt-1 block text-xs text-white/65" />
            </div>
          </div>

          {/* Right: Validated Contact Form */}
          <div className="rounded-card border border-line bg-black/[0.02] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-xl font-medium tracking-tight text-ink">
              Send me a note
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Open to freelance projects, internships, and AI engineering collaborations.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="text-meta block text-muted">
                  Your name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Anjan Prajapati"
                  className="mt-2 w-full rounded-tile border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-[#e8363c]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-meta block text-muted">
                  Email address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="mt-2 w-full rounded-tile border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-[#e8363c]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-meta block text-muted">
                  Project or message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you are building, timeline, or role..."
                  className="mt-2 w-full resize-y rounded-tile border border-line bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-[#e8363c]"
                />
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`rounded-tile border px-4 py-3 text-sm ${
                    status === "success"
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-800"
                      : "border-[#e8363c]/40 bg-[#e8363c]/10 text-[#b91c1c]"
                  }`}
                >
                  {feedback}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex h-12 items-center gap-2 rounded-pill bg-[#0a0a0a] px-7 text-sm font-medium text-white transition-colors hover:bg-[#e8363c] disabled:opacity-50"
              >
                <Send className="size-4" />
                <span>{status === "submitting" ? "Sending..." : "Send message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
