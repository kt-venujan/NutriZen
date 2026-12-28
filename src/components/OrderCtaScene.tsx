"use client";

import { motion } from "framer-motion";

const floatingIcons = [
  {
    id: "apple",
    pos: "top-6 left-[6%] sm:left-[10%]",
    size: "h-11 w-11 sm:h-14 sm:w-14",
    duration: 6.5,
    delay: 0,
    rotate: [-6, 6, -6],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <path
          d="M24 15c-4-3-12-2-14 6-2 9 4 20 10 20 2.5 0 3-1 4-1s1.5 1 4 1c6 0 12-11 10-20-2-8-10-9-14-6z"
          stroke="#9be043"
          strokeWidth="2.4"
          fill="#9be043"
          fillOpacity="0.14"
          strokeLinejoin="round"
        />
        <path d="M24 15c0-4 2-7 5-9" stroke="#e2f8c5" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M26 11c4-4 10-3 12-1-2 4-8 6-12 1z" fill="#9be043" />
      </svg>
    ),
  },
  {
    id: "watermelon",
    pos: "bottom-6 left-[8%] sm:left-[14%]",
    size: "h-12 w-12 sm:h-14 sm:w-14",
    duration: 7.2,
    delay: 0.4,
    rotate: [8, -8, 8],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <path
          d="M8 20c0 10 7.2 18 16 18s16-8 16-18H8z"
          stroke="#9be043"
          strokeWidth="2.6"
          fill="#9be043"
          fillOpacity="0.12"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 20c0 7.2 5.1 13 11.5 13s11.5-5.8 11.5-13h-23z"
          stroke="#38bdf8"
          strokeWidth="1.8"
          fill="#38bdf8"
          fillOpacity="0.12"
        />
        <circle cx="20" cy="24" r="1.5" fill="#e2f8c5" />
        <circle cx="24" cy="27.5" r="1.5" fill="#e2f8c5" />
        <circle cx="28" cy="24" r="1.5" fill="#e2f8c5" />
      </svg>
    ),
  },
  {
    id: "leaf-top",
    pos: "top-8 right-[8%] sm:right-[12%]",
    size: "h-11 w-11 sm:h-13 sm:w-13",
    duration: 5.8,
    delay: 0.2,
    rotate: [-10, 8, -10],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <path
          d="M10 38C10 20 22 9 39 8c1 17-10 30-29 30z"
          stroke="#9be043"
          strokeWidth="2.4"
          fill="#9be043"
          fillOpacity="0.16"
          strokeLinejoin="round"
        />
        <path d="M11 37C19 27 27 19 37 11" stroke="#e2f8c5" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "avocado",
    pos: "bottom-7 right-[7%] sm:right-[13%]",
    size: "h-12 w-12 sm:h-14 sm:w-14",
    duration: 6.8,
    delay: 0.6,
    rotate: [6, -6, 6],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <path
          d="M24 7c-6 0-12 11-12 20 0 7.2 5.4 13 12 13s12-5.8 12-13C36 18 30 7 24 7z"
          stroke="#9be043"
          strokeWidth="2.4"
          fill="#9be043"
          fillOpacity="0.14"
        />
        <circle cx="24" cy="28" r="5" stroke="#e2f8c5" strokeWidth="2.2" fill="#6ea12b" fillOpacity="0.4" />
      </svg>
    ),
  },
  {
    id: "carrot",
    pos: "hidden md:block top-1/2 left-[4%] -translate-y-1/2",
    size: "h-12 w-12",
    duration: 7.5,
    delay: 0.3,
    rotate: [-8, 8, -8],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <path
          d="M32 16c-9 1-17 12-19 24 12-2 23-10 24-19-1-3-3-5-5-5z"
          stroke="#38bdf8"
          strokeWidth="2.4"
          fill="#38bdf8"
          fillOpacity="0.14"
          strokeLinejoin="round"
        />
        <path d="M33 15c0-4 2-7 5-8M35 17c4-1 7-3 8-6" stroke="#9be043" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "citrus",
    pos: "hidden md:block top-1/2 right-[5%] -translate-y-1/2",
    size: "h-12 w-12",
    duration: 6.2,
    delay: 0.5,
    rotate: [10, -10, 10],
    svg: (
      <svg viewBox="0 0 48 48" fill="none" className="h-full w-full">
        <circle
          cx="24"
          cy="24"
          r="15"
          stroke="#9be043"
          strokeWidth="2.4"
          fill="#9be043"
          fillOpacity="0.12"
        />
        <circle cx="24" cy="24" r="10.5" stroke="#e2f8c5" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M24 13.5v21M13.5 24h21M16.5 16.5l15 15M31.5 16.5l-15 15" stroke="#9be043" strokeWidth="1.6" strokeOpacity="0.7" />
      </svg>
    ),
  },
];

export default function OrderCtaScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {floatingIcons.map((item) => (
        <motion.div
          key={item.id}
          animate={{
            y: [-10, 10, -10],
            rotate: item.rotate,
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className={`absolute ${item.pos} ${item.size} opacity-80`}
        >
          {item.svg}
        </motion.div>
      ))}
    </div>
  );
}
