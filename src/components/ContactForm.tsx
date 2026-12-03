"use client";

import { useState } from "react";
import { Mail, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/lib/company";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({
  id,
  label,
  value,
  onChange,
  type = "text",
  autoComplete,
  textarea,
  optional,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  autoComplete?: string;
  textarea?: boolean;
  optional?: boolean;
}) {
  const base =
    "peer w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-sm text-white placeholder-transparent transition-[border-color,box-shadow,background-color] focus:border-violet-400/70 focus:bg-white/[0.05] focus:shadow-[0_0_0_4px_rgba(124,58,237,0.15)] focus:outline-none";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} rows={5} value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} className={`${base} resize-none`} />
      ) : (
        <input id={id} type={type} autoComplete={autoComplete} value={value} onChange={(e) => onChange(e.target.value)} placeholder={label} className={base} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-2 text-[11px] font-medium text-zinc-400 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:text-zinc-500 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-violet-300"
      >
        {label}
        {optional && <span className="ml-1 text-zinc-600">(optional)</span>}
      </label>
    </div>
  );
}

/**
 * Simple message form. Nothing is stored: it opens WhatsApp or the visitor's
 * email app with the message already written, ready to send.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const emailOk = email.trim() === "" || EMAIL_RE.test(email.trim());
  const ready = name.trim() !== "" && message.trim() !== "" && emailOk;

  const body = [
    `Hello ORELIX,`,
    ``,
    message.trim(),
    ``,
    `Name: ${name.trim()}`,
    email.trim() ? `Email: ${email.trim()}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const whatsappHref = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(body)}`;
  const emailHref = `mailto:${COMPANY.contact.email}?subject=${encodeURIComponent(
    `Project enquiry from ${name.trim() || "the website"}`
  )}&body=${encodeURIComponent(body)}`;

  const disabledLink = "pointer-events-none opacity-40 saturate-50";

  return (
    <form onSubmit={(e) => e.preventDefault()} noValidate>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field id="name" label="Your name" value={name} onChange={setName} autoComplete="name" />
        <Field id="email" label="Email address" type="email" value={email} onChange={setEmail} autoComplete="email" optional />
      </div>
      {!emailOk && <p className="mt-2 text-xs text-rose-300">That email address doesn&apos;t look right.</p>}

      <div className="mt-5">
        <Field id="message" label="Tell us about your idea or challenge" value={message} onChange={setMessage} textarea />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a
          href={ready ? whatsappHref : undefined}
          target="_blank"
          rel="noopener noreferrer"
          aria-disabled={!ready}
          className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_32px_-12px_rgba(16,185,129,0.8)] transition-transform hover:scale-[1.02] ${ready ? "" : disabledLink}`}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" /> Send via WhatsApp
        </a>
        <a
          href={ready ? emailHref : undefined}
          aria-disabled={!ready}
          className={`btn-plasma-sheen inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#07070d] transition-transform hover:scale-[1.02] ${ready ? "" : disabledLink}`}
        >
          <Mail className="h-4 w-4" aria-hidden="true" /> Send via Email
        </a>
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-zinc-500">
        <Send className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-300" aria-hidden="true" />
        {ready
          ? "Your message is ready. Pick WhatsApp or email and just press send."
          : "Add your name and a short message, then choose how to send it."}
      </p>
    </form>
  );
}
