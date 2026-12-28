"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useOrderModal } from "./OrderModal";
import OrderCtaScene from "./OrderCtaScene";

export default function HeroSection() {
  const { openOrderModal } = useOrderModal();
  return (
    <section className="relative overflow-hidden bg-[#0b2419] px-4 pb-14 pt-2 text-white sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:py-20">
      {/* Subtle ambient radial glow */}
      <div className="pointer-events-none absolute -right-24 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[#5a8f29]/15 blur-3xl" />

      {/* Floating custom vector SVG produce icons */}
      <OrderCtaScene />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-4 lg:grid-cols-12 lg:gap-8">
        {/* Left Column: Headline, Subcopy, CTA, Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-6"
        >
          <h1 className="font-heading text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
            Fresh Food.
            <br />
            <span className="text-[#9be043]">Healthy Life.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-emerald-50/85 sm:text-lg">
            Tired of eating junk food every day? Switch to fresh fruit, crisp
            veggies, nuts, and protein packed just right. Message us on WhatsApp
            before 5 PM.
          </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => openOrderModal()}
                  className="inline-flex items-center justify-center gap-3 rounded-xl bg-[#6ea12b] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/25 transition-colors hover:bg-[#5a8f29]"
                >
                  Order on WhatsApp
                  <span aria-hidden="true" className="text-lg">→</span>
                </motion.button>
            <a
              href="#channels"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-400/50 bg-sky-500/10 px-6 py-3.5 text-base font-semibold text-sky-200 transition-colors hover:bg-sky-500/20"
            >
              Gym &amp; Group Drops
            </a>
          </div>

              {/* 3 Trust Indicators (icons only on mobile) */}
              <div className="mt-8 flex items-center justify-center gap-6 border-t border-white/10 pt-6 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-4 sm:pt-7">
                <div className="flex items-center gap-3" title="100% Fresh — Pre-order batches">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#9be043]/60 text-[#9be043] sm:h-10 sm:w-10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 20c4.4 0 8-3.6 8-8 0-3.5-2.5-6-5.5-6-1.3 0-2 .5-2.5 1-.5-.5-1.2-1-2.5-1-3 0-5.5 2.5-5.5 6 0 4.4 3.6 8 8 8z" />
                    </svg>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-white">100% Fresh</p>
                    <p className="text-[11px] text-emerald-100/75">Pre-order batches</p>
                  </div>
                </div>

                <div className="flex items-center gap-3" title="Fast Delivery — Next morning drop">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#9be043]/60 text-[#9be043] sm:h-10 sm:w-10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 15h12V7H4a1 1 0 00-1 1v7zm12-5h3.5L21 13v2h-6v-5z" />
                      <circle cx="7" cy="17.5" r="1.5" />
                      <circle cx="17.5" cy="17.5" r="1.5" />
                    </svg>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-white">Fast Delivery</p>
                    <p className="text-[11px] text-emerald-100/75">Next morning drop</p>
                  </div>
                </div>

                <div className="flex items-center gap-3" title="Food Safe — Clean & portioned">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-400/70 text-sky-300 sm:h-10 sm:w-10">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 3.5V11.5c0 5-3.4 9-8 10.5-4.6-1.5-8-5.5-8-10.5V6.5L12 3z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.5l2 2 4.5-4.5" />
                    </svg>
                  </div>
                  <div className="hidden sm:block">
                    <p className="text-xs font-bold text-white">Food Safe</p>
                    <p className="text-[11px] text-emerald-100/75">Clean &amp; portioned</p>
                  </div>
                </div>
              </div>
        </motion.div>

        {/* Right Column: Fresh Produce Basket Visual (Background blended + 3D depth) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 -mt-6 relative flex items-center justify-center lg:order-2 lg:mt-0 lg:col-span-6 [perspective:1200px]"
        >
          {/* Grounded 3D ambient shadow beneath the basket */}
          <div className="pointer-events-none absolute bottom-4 left-1/2 h-14 w-3/4 -translate-x-1/2 rounded-full bg-black/50 blur-2xl" />

          <div className="group relative w-full max-w-[520px] transition-transform duration-500 ease-out [transform:rotateY(-8deg)_rotateX(4deg)_translateZ(20px)] hover:[transform:rotateY(0deg)_rotateX(0deg)_scale(1.03)]">
            <div className="relative">
              <Image
                src="/hero-basket.png"
                alt="Fresh heart-shaped woven basket filled with vibrant vegetables, fruits, and nuts"
                width={900}
                height={900}
                priority
                className="h-auto w-full object-contain drop-shadow-[0_32px_40px_rgba(0,0,0,0.65)]"
              />
            </div>

            <div className="absolute -bottom-3 right-2 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#0b2419]/90 text-center shadow-xl backdrop-blur-xs [transform:translateZ(40px)] sm:bottom-4 sm:right-0 sm:h-28 sm:w-28">
              {/* Running / rotating dashed outer ring */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#9be043]/85 animate-[spin_12s_linear_infinite]"
              />
              <span className="relative z-10 text-[9px] font-semibold uppercase tracking-widest text-white/90 sm:text-[10px]">
                Eat Fresh
              </span>
              <span className="relative z-10 mt-0.5 font-heading text-xs font-extrabold uppercase leading-tight text-[#d9f99d] sm:text-sm">
                Stay
                <br />
                Healthy
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
