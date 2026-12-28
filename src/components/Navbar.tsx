"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { WhatsAppIcon } from "./Icons";
import { useOrderModal } from "./OrderModal";

const navLinks = [
  { label: "Home", href: "#", id: "home" },
  { label: "How It Works", href: "#how-it-works", id: "how-it-works" },
  { label: "Categories", href: "#categories", id: "categories" },
  { label: "Group Drops", href: "#channels", id: "channels" },
  { label: "Food Safety", href: "#safety", id: "safety" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const { openOrderModal } = useOrderModal();

  useEffect(() => {
    const sectionIds = ["how-it-works", "categories", "channels", "safety"];

    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < 260) {
        setActiveId("home");
        return;
      }

      let current = "home";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 140;
          if (scrollY >= top) {
            current = id;
          }
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
      {/* Top announcement bar */}
      <div className="bg-[#5a8f29] px-4 py-1.5 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-1 text-[11px] font-medium tracking-wide sm:justify-between sm:text-xs">
          <span>ORDER BEFORE 5:00 PM for next-morning delivery</span>
          <span className="hidden md:inline">Fresh Nutrition, Conveniently Delivered</span>
          <span className="hidden sm:inline">WhatsApp Ordering &amp; Group Drops</span>
        </div>
      </div>

      {/* Main dark forest green nav */}
      <div className="border-b border-white/10 bg-[#0b2419]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <Image
              src="/nutrizen-icon.svg"
              alt="NutriZen logo"
              width={42}
              height={42}
              priority
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div className="flex flex-col">
              <span className="font-heading text-xl font-bold tracking-tight text-white leading-none">
                NutriZen
              </span>
              <span className="text-[11px] font-medium text-[#9be043] tracking-wide">
                Nourish. Balance. Thrive.
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setActiveId(item.id)}
                  className={`relative pb-1 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-[#9be043]"
                      : "text-white/90 hover:text-[#9be043]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#9be043]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => openOrderModal()}
              className="inline-flex items-center gap-2 rounded-full bg-[#6ea12b] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#5a8f29]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Order Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex items-center justify-center rounded-lg p-2 text-white hover:bg-white/10 md:hidden"
          >
            {open ? (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

      </div>
    </header>

      {/* Modern Slide-In Mobile Side Drawer (outside header stacking context) */}
      <div
        className={`fixed inset-0 z-[90] md:hidden transition-opacity duration-300 ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          onClick={() => setOpen(false)}
        />

        {/* Drawer Panel */}
        <aside
          className={`fixed right-0 top-0 flex h-full w-72 max-w-[82vw] flex-col justify-between bg-[#0b2419] text-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/nutrizen-icon.svg"
                  alt="NutriZen logo"
                  width={34}
                  height={34}
                  className="h-8 w-8 object-contain"
                />
                <span className="font-heading text-lg font-bold text-white">
                  NutriZen
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col gap-1.5 px-4 py-6">
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveId(item.id);
                      setOpen(false);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? "bg-[#6ea12b]/20 text-[#9be043]"
                        : "text-white/90 hover:bg-white/10 hover:text-[#9be043]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span aria-hidden="true" className="text-xs opacity-60">→</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer CTA */}
          <div className="border-t border-white/10 p-5">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openOrderModal();
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6ea12b] px-5 py-3.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#5a8f29]"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Order on WhatsApp
            </button>
            <p className="mt-3 text-center text-xs text-emerald-100/65">
              Order before 5:00 PM • +94 72 667 1712
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
