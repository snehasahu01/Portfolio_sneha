"use client";

import { useState, type FormEvent } from "react";
import {
  Copy,
  Check,
  FileText,
  Mail,
  Send,
  ChevronDown,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const isPlaceholderEmail = PROFILE.email.includes("ADD YOUR EMAIL");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setFormNotice("Please fill in your name, email, and message.");
      return;
    }

    if (isPlaceholderEmail) {
      setFormNotice(
        "Update PROFILE.email in src/data/portfolio.ts to enable direct mailto delivery."
      );
      return;
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setFormNotice("Opening your email client to send the message.");
  };

  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      className="relative z-10 min-h-[115vh] px-6 sm:px-10 lg:px-16 pt-28 pb-12 flex flex-col justify-between gap-16"
    >
      <div className="my-auto max-w-4xl space-y-10">
        <div className="space-y-4">
          <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
            06 · Contact
          </p>
          <h2 className="text-5xl sm:text-7xl lg:text-[84px] font-semibold tracking-tight leading-[0.94]">
            Let&apos;s build something
            <br />
            <span className="font-serif-accent">meaningful together</span>
          </h2>
        </div>

        {/* Email glass card & direct links */}
        <div className="glass-surface rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#ede6df]/60">
              <Mail className="w-3.5 h-3.5 text-[#b3202c]" />
              Email
            </span>
            <div className="text-lg sm:text-2xl font-medium text-[#ede6df] truncate">
              {PROFILE.email}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="glass-surface inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium text-[#ede6df] hover:scale-[1.03] transition-transform cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#b3202c]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ede6df]/20 bg-black/30 px-4 py-2.5 text-xs sm:text-sm text-[#ede6df]/85 hover:border-[#ede6df]/50 hover:text-[#ede6df] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ede6df]/20 bg-black/30 px-4 py-2.5 text-xs sm:text-sm text-[#ede6df]/85 hover:border-[#ede6df]/50 hover:text-[#ede6df] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#ede6df]/20 bg-black/30 px-4 py-2.5 text-xs sm:text-sm text-[#ede6df]/85 hover:border-[#ede6df]/50 hover:text-[#ede6df] transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Optional expandable Contact Form */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#ede6df]/75 hover:text-[#ede6df] transition-colors cursor-pointer"
          >
            <span>Send a direct message</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${showForm ? "rotate-180" : ""}`}
            />
          </button>

          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="glass-surface rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl"
            >
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="rounded-xl border border-[#ede6df]/18 bg-black/40 px-4 py-3 text-sm text-[#ede6df] placeholder:text-[#ede6df]/40 outline-none focus:border-[#b3202c]"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-xl border border-[#ede6df]/18 bg-black/40 px-4 py-3 text-sm text-[#ede6df] placeholder:text-[#ede6df]/40 outline-none focus:border-[#b3202c]"
              />
              <input
                type="text"
                placeholder="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="sm:col-span-2 rounded-xl border border-[#ede6df]/18 bg-black/40 px-4 py-3 text-sm text-[#ede6df] placeholder:text-[#ede6df]/40 outline-none focus:border-[#b3202c]"
              />
              <textarea
                rows={4}
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="sm:col-span-2 rounded-xl border border-[#ede6df]/18 bg-black/40 px-4 py-3 text-sm text-[#ede6df] placeholder:text-[#ede6df]/40 outline-none focus:border-[#b3202c] resize-none"
              />
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#9d212c] px-6 py-3 text-xs sm:text-sm font-medium text-[#ede6df] hover:bg-[#b3202c] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
                {formNotice && (
                  <p className="text-xs text-[#ede6df]/75">{formNotice}</p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Minimal Footer */}
      <footer className="border-t border-[#ede6df]/14 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-[13px] text-[#ede6df]/65">
        <span>
          {PROFILE.fullName} · © {year}
        </span>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ede6df] transition-colors"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#ede6df] transition-colors"
          >
            LinkedIn
          </a>
          {isPlaceholderEmail ? (
            <span className="text-[#ede6df]/45">Email pending</span>
          ) : (
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#ede6df] transition-colors"
            >
              Email
            </a>
          )}
        </div>
      </footer>
    </section>
  );
}
