"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
  const [phase, setPhase] = useState<"visible" | "fading" | "done">("visible");

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("nutrizen_loaded")) {
      setPhase("done");
      return;
    }

    const fadeTimer = setTimeout(() => {
      setPhase("fading");
      sessionStorage.setItem("nutrizen_loaded", "1");
    }, 1300);

    const doneTimer = setTimeout(() => {
      setPhase("done");
    }, 1800);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#0b2419] px-6 text-white transition-opacity duration-500 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      aria-label="Loading NutriZen"
    >
      {/* Logo with rotating dashed lime-green ring */}
      <div className="relative flex h-28 w-28 items-center justify-center">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full border-2 border-dashed border-[#9be043]/80 animate-[spin_8s_linear_infinite]"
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
      </div>

      {/* Brand Wordmark */}
      <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight text-white">
        NutriZen
      </h1>
      <p className="mt-1 text-xs font-medium uppercase tracking-[0.22em] text-[#9be043]">
        Nourish. Balance. Thrive.
      </p>

      {/* Animated loading bar */}
      <div className="mt-7 h-1 w-44 overflow-hidden rounded-full bg-white/15">
        <div className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#6ea12b] to-[#9be043] animate-[pulse_1.2s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
