"use client";

import { motion } from "framer-motion";
import { WhatsAppIcon } from "./Icons";
import { useOrderModal } from "./OrderModal";
import OrderCtaScene from "./OrderCtaScene";
import { FadeIn } from "./Motion";

export default function OrderCtaSection() {
  const { openOrderModal } = useOrderModal();

  return (
    <section
      id="order"
      className="relative overflow-hidden bg-[#0b2419] px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8"
    >
      {/* Three.js decorative scene: flying fruits, vegetables & leaves + protein crate */}
      <OrderCtaScene />

      {/* Soft vignette so text stays readable over the flying items */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,36,25,0.88)_20%,rgba(11,36,25,0.25)_75%)]" />

      <FadeIn className="relative z-10 mx-auto max-w-3xl text-center">
        <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-4xl">
          Ready for tomorrow morning&apos;s box?
        </h2>
        <p className="mt-4 text-base text-emerald-100/85 sm:text-lg">
          Message us on WhatsApp before 5:00 PM to check today&apos;s fresh menu,
          available portions, and delivery window.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => openOrderModal()}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#6ea12b] px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#5a8f29] sm:w-auto"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Order Now
          </motion.button>
          <a
            href="#how-it-works"
            className="inline-flex w-full items-center justify-center rounded-xl border border-sky-300/60 px-7 py-3.5 text-base font-semibold text-sky-100 transition-colors hover:bg-white/10 sm:w-auto"
          >
            Review Daily Cutoff
          </a>
        </div>
      </FadeIn>
    </section>
  );
}
