"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("nutrizen_loaded")) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("nutrizen_loaded", "1");
    }, 1350);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="nutrizen-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0b2419] px-6 text-white"
          aria-label="Loading NutriZen"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative flex h-28 w-28 items-center justify-center"
          >
            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#9be043]/80"
            />
            <div className="flex h-22 w-22 items-center justify-center rounded-full bg-white/5 p-3">
              <Image
                src="/nutrizen-icon.svg"
                alt="NutriZen logo"
                width={72}
                height={72}
                priority
                className="h-16 w-16 object-contain"
              />
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white"
          >
            NutriZen
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.4 }}
            className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-[#9be043]"
          >
            Nourish. Balance. Thrive.
          </motion.p>

          <div className="mt-7 h-1 w-44 overflow-hidden rounded-full bg-white/15">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#6ea12b] to-[#9be043]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
