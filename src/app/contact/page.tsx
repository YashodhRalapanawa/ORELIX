import type { Metadata } from "next";
import { Check, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CopyButton from "@/components/CopyButton";
import PageHero from "@/components/ui/PageHero";
import { COMPANY } from "@/lib/company";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to ORELIX in Colombo, Sri Lanka. WhatsApp, call or email us about your business idea and get a clear plan, free of charge.",
};

/** Same promises the site makes elsewhere (FAQ, "We reply within 24 hours"). */
const TRUST = ["Free consultation", "Reply within 24 hours", "No obligation"];

const NEXT_STEPS = [
  { title: "We read your message", text: "And reply within 24 hours." },
  { title: "Free discovery call", text: "We talk through goals, scope and budget." },
  { title: "Clear proposal", text: "Fixed scope, timeline and quote. No surprises." },
];

const rowLink =
  "group flex items-center gap-5 border-b border-line py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-flare";

export default function ContactPage() {
  const c = COMPANY.contact;

  return (
    <>
      <PageHero label="Contact" lines={["Let's talk about", "your next project."]}>
        <p>Have an idea or a problem to solve? Reach us the way that suits you, or send a quick message.</p>
        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-chrome">
          {TRUST.map((t) => (
            <li key={t} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-flare" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="pb-24 md:pb-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12 lg:gap-16">
          {/* ═══════════ WAYS TO REACH US ═══════════ */}
          <div className="lg:col-span-5">
            <h2 className="font-wide text-xl font-medium text-chrome">Reach us directly</h2>
            <ul className="mt-4 border-t border-line">
              <li>
                <a href={c.whatsappHref} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-white">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-chrome group-hover:text-flare">WhatsApp</span>
                    <span className="block text-sm text-steel">Fastest reply, at {c.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li className="flex items-center gap-3 border-b border-line">
                {/* Jumps to the form, which sends straight to the inbox */}
                <a href="#message-form" className={`${rowLink} min-w-0 flex-1 border-b-0`}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-flare">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-chrome group-hover:text-flare">Email</span>
                    <span className="block truncate text-sm text-steel">{c.email} · or use the form</span>
                  </span>
                </a>
                <CopyButton text={c.email} what="email address" className="shrink-0" />
              </li>
              <li>
                <a href={c.phoneHref} className={rowLink}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-flare">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-chrome group-hover:text-flare">Call</span>
                    <span className="block text-sm text-steel">{c.phoneDisplay}</span>
                  </span>
                </a>
              </li>
              <li>
                <a href={c.mapsHref} target="_blank" rel="noopener noreferrer" className={rowLink}>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line text-flare">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold text-chrome group-hover:text-flare">{c.location}</span>
                    <span className="block text-sm text-steel">
                      Working with clients across Sri Lanka and worldwide ({c.timezone})
                    </span>
                  </span>
                </a>
              </li>
            </ul>
          </div>

          {/* ═══════════ MESSAGE FORM ═══════════ */}
          <div id="message-form" className="scroll-mt-28 rounded-2xl border border-line bg-panel/60 p-6 sm:p-9 lg:col-span-7">
            <h2 className="font-wide text-xl font-medium text-chrome">Send us a message</h2>
            <p className="mt-2 text-[15px] text-steel">
              It goes straight to our inbox. We reply within 24 hours.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>

        {/* ═══════════ WHAT HAPPENS NEXT ═══════════ */}
        <div className="mx-auto mt-24 max-w-7xl px-6">
          <h2 className="font-wide text-xl font-medium text-chrome">What happens next</h2>
          <ol className="mt-6 grid border-t border-line md:grid-cols-3">
            {NEXT_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="border-b border-line py-7 md:border-b-0 md:py-9 md:pr-10 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-10"
              >
                <p className="font-wide text-sm font-medium text-comet">{i + 1}</p>
                <p className="mt-3 text-lg font-semibold text-chrome">{step.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
