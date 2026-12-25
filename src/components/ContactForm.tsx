"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { COMPANY } from "@/lib/company";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ENDPOINT = "https://api.web3forms.com/submit";

type Status = "idle" | "sending" | "sent" | "error";

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  textarea,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  textarea?: boolean;
}) {
  const base = `peer w-full rounded-xl border bg-void px-4 pb-2.5 pt-6 text-[15px] text-chrome placeholder-transparent transition-[border-color,box-shadow] focus:shadow-[0_0_0_4px_rgba(140,123,255,0.25)] focus:outline-none ${
    error ? "border-rose-400/70 focus:border-rose-400" : "border-line focus:border-comet"
  }`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: id,
    value,
    placeholder: label,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": errorId,
  };
  return (
    <div>
      <div className="relative">
        {textarea ? (
          <textarea {...shared} rows={5} onChange={(e) => onChange(e.target.value)} className={`${base} resize-none`} />
        ) : (
          <input {...shared} type={type} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} className={base} />
        )}
        <label
          htmlFor={id}
          className="pointer-events-none absolute left-4 top-2 text-xs font-medium text-steel transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-[15px] peer-focus:top-2 peer-focus:text-xs peer-focus:text-flare"
        >
          {label}
        </label>
      </div>
      <p id={errorId} aria-live="polite" className="mt-1.5 min-h-0 text-sm text-rose-300 empty:hidden">
        {error ?? ""}
      </p>
    </div>
  );
}

/**
 * Contact form that sends the message straight to the ORELIX inbox through
 * Web3Forms: no email app or other site opens. WhatsApp stays as an option.
 */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [botcheck, setBotcheck] = useState(false);
  const [tried, setTried] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const errors = {
    name: name.trim() ? undefined : "Please add your name.",
    email: !email.trim()
      ? "Please add your email, so we can reply."
      : EMAIL_RE.test(email.trim())
        ? undefined
        : "That email address doesn't look right.",
    message: message.trim() ? undefined : "Please tell us a little about your project.",
  };
  const valid = !errors.name && !errors.email && !errors.message;
  const shown: Partial<typeof errors> = tried ? errors : {};

  const whatsappText = [
    `Hello ORELIX,`,
    ``,
    message.trim() || "I'd like to discuss a project.",
    ...(name.trim() ? [``, `Name: ${name.trim()}`] : []),
  ].join("\n");
  const whatsappHref = `https://wa.me/${COMPANY.contact.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTried(true);
    if (!valid || status === "sending") return;

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: COMPANY.contact.formAccessKey,
          subject: `New enquiry from ${name.trim()} (ORELIX website)`,
          from_name: "ORELIX website",
          replyto: email.trim(),
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      setStatus(res.ok && data.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setTried(false);
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div role="status" className="flex flex-col items-start rounded-2xl border border-[#2fd17a]/30 bg-[#2fd17a]/[0.07] p-7">
        <CheckCircle2 className="h-9 w-9 text-[#2fd17a]" aria-hidden="true" />
        <p className="mt-5 text-2xl font-medium text-chrome">Message sent</p>
        <p className="mt-2 text-[15px] leading-relaxed text-steel">
          Thank you, {name.trim().split(" ")[0]}. Your message is with the ORELIX team, and we&apos;ll reply to{" "}
          <span className="text-chrome">{email.trim()}</span> within 24 hours.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-6 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-chrome transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      {/* Hidden from people; bots that tick it are discarded by Web3Forms */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        <Field id="name" label="Your name" value={name} onChange={setName} autoComplete="name" error={shown.name} />
        <Field id="email" label="Your email" type="email" value={email} onChange={setEmail} autoComplete="email" error={shown.email} />
      </div>
      <div className="mt-3">
        <Field
          id="message"
          label="Tell us about your idea or challenge"
          value={message}
          onChange={setMessage}
          textarea
          error={shown.message}
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-chrome px-7 py-3.5 text-[15px] font-medium text-void transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare disabled:translate-y-0 disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" /> Send message
            </>
          )}
        </button>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[15px] font-medium text-steel transition-colors hover:text-chrome focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-flare"
        >
          <MessageCircle className="h-4 w-4 text-[#25d366]" aria-hidden="true" /> or chat on WhatsApp
        </a>
      </div>

      <p aria-live="polite" className="mt-4 text-sm leading-relaxed empty:hidden">
        {status === "error" && (
          <span className="text-rose-300">
            Sorry, your message didn&apos;t go through. Please try again, or reach us on WhatsApp at{" "}
            {COMPANY.contact.phoneDisplay}.
          </span>
        )}
      </p>
    </form>
  );
}
