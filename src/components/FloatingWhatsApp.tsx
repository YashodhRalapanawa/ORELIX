"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function FloatingWhatsApp() {
  const pathname = usePathname() || "/";
  const path = pathname.replace(/\/+$/, "") || "/";
  // On the home page the hero has its own contact card, so wait until it's scrolled past.
  const [pastHero, setPastHero] = useState(path !== "/");

  useEffect(() => {
    if (path !== "/") {
      setPastHero(true);
      return;
    }
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);

  // The contact page has its own WhatsApp option.
  if (path === "/contact" || !pastHero) return null;

  return (
    <a
      href={COMPANY.contact.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ORELIX on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25d366] sm:bottom-7 sm:right-7"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
}
