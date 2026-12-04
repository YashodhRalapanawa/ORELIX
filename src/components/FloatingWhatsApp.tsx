"use client";

import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  // The contact page has its own prominent WhatsApp card and a form footer here.
  if (pathname.replace(/\/+$/, "") === "/contact") return null;

  return (
    <a
      href={COMPANY.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ORELIX on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 focus-visible:outline-none sm:bottom-7 sm:right-7"
    >
      <span className="liquid-glass pointer-events-none hidden translate-x-2 rounded-full px-4 py-2 text-xs font-semibold text-white opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 text-white shadow-[0_10px_30px_-6px_rgba(16,185,129,0.7)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-2 group-focus-visible:ring-emerald-300 group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-[#020205]">
        <span aria-hidden="true" className="animate-ping-soft absolute inset-0 rounded-full bg-emerald-400" />
        <MessageCircle className="relative h-6 w-6" aria-hidden="true" />
      </span>
    </a>
  );
}
