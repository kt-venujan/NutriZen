"use client";

import Image from "next/image";
import { FadeIn } from "./Motion";

const footerLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Products", href: "#categories" },
  { label: "Who We Serve", href: "#channels" },
  { label: "Delivery", href: "#delivery-process" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200/80 bg-white px-4 pt-14 pb-8 sm:px-6 lg:px-8">
      <FadeIn className="mx-auto max-w-6xl">
        {/* Top Row: Brand | Nav Links | Social Icons */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <a href="#" className="flex items-center gap-2.5">
              <Image
                src="/nutrizen-icon.svg"
                alt="NutriZen logo"
                width={42}
                height={42}
                className="h-10 w-10 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-heading text-2xl font-extrabold tracking-tight text-[#0b2419] leading-none">
                  NutriZen
                </span>
                <span className="mt-0.5 text-[10px] font-medium tracking-wide text-emerald-700">
                  Nourish. Balance. Thrive.
                </span>
              </div>
            </a>
            <p className="text-sm text-slate-500">
              Fresh nutrition, conveniently delivered.
            </p>
          </div>

          {/* Nav Links (hidden on mobile) */}
          <nav className="hidden sm:flex sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-2">
            {footerLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-heading text-sm font-semibold text-[#0b2419] transition-colors hover:text-[#5a8f29]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social Icon Buttons */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://wa.me/94726671712"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#0b2419] transition-colors hover:border-[#25D366] hover:bg-[#25D366]/10 hover:text-[#1da851]"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#0b2419] transition-colors hover:border-emerald-300 hover:bg-emerald-50"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-[#0b2419] transition-colors hover:border-emerald-300 hover:bg-emerald-50"
            >
              <svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Giant Faded Watermark Wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden pt-6 text-center sm:pt-10"
        >
          <p className="font-heading text-[4.5rem] font-extrabold leading-none tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-[#0b4f39]/25 via-[#0b4f39]/10 to-transparent sm:text-[8.5rem] lg:text-[11.5rem]">
            NutriZen
          </p>
        </div>

        {/* Bottom Bar */}
        <div className="relative flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:text-sm">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-2">
            <span>© {new Date().getFullYear()} NutriZen. All rights reserved.</span>
            <a
              href="tel:+94726671712"
              className="hidden transition-colors hover:text-[#0b2419] sm:inline"
            >
              +94 72 667 1712
            </a>
            <span className="hidden sm:inline">Northern Province, Sri Lanka</span>
          </div>
        </div>
      </FadeIn>
    </footer>
  );
}
