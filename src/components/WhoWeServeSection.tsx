"use client";

import Image from "next/image";
import { FadeIn, StaggerGrid, StaggerItem } from "./Motion";
import { useOrderModal } from "./OrderModal";

const audiences = [
  {
    title: "Individuals & Homes",
    description:
      "Fresh morning portions delivered straight to your doorstep for easy daily nutrition.",
    image: "/serve-homes.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9.5z" />
      </svg>
    ),
  },
  {
    title: "Gyms & Fitness Clubs",
    description:
      "Consolidated morning drops at your gym so members can grab fresh boxes after training.",
    image: "/serve-gyms.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 7v10M18 7v10M3 9.5v5M21 9.5v5M6 12h12" />
      </svg>
    ),
  },
  {
    title: "Personal Trainers",
    description:
      "Reliable, portioned fruit, veggie, and protein boxes to support your clients' daily habits.",
    image: "/serve-trainers.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="12" cy="7.5" r="3.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 20c0-3.5 3.1-6 7-6s7 2.5 7 6" />
      </svg>
    ),
  },
  {
    title: "Wellness Groups",
    description:
      "Group-friendly pre-orders for yoga studios, running clubs, and community wellness circles.",
    image: "/serve-wellness.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 11c0 5.5-7 10-7 10z" />
      </svg>
    ),
  },
  {
    title: "Workplaces & Offices",
    description:
      "Healthy morning snack boxes delivered in one batch for teams and office wellness days.",
    image: "/serve-offices.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="4" width="16" height="17" rx="1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9h2M13 9h2M9 13h2M13 13h2M10 21v-4h4v4" />
      </svg>
    ),
  },
  {
    title: "Sports & Events",
    description:
      "Clean, refreshing produce and protein packs prepared for tournaments and active events.",
    image: "/serve-sports.jpg",
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 21h8M12 17v4M7 4h10v4a5 5 0 01-10 0V4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 6h2a2 2 0 010 4h-2M7 6H5a2 2 0 000 4h2" />
      </svg>
    ),
  },
];

export default function WhoWeServeSection() {
  const { openOrderModal } = useOrderModal();

  return (
    <section
      id="channels"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-[#1a3322] sm:text-2xl">
            Who We Serve
          </h2>
          <div className="mt-2.5 h-0.5 w-10 bg-[#1e5128]" />
        </FadeIn>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((item) => (
            <StaggerItem key={item.title} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              {/* Top Photo */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Left-aligned Overlapping Icon Badge + Content + Circle Arrow Button */}
              <div className="relative flex flex-1 flex-col px-5 pb-5 pt-8">
                <div className="absolute -top-6 left-5 flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#103820] text-white shadow-sm">
                  {item.icon}
                </div>

                <h3 className="font-heading text-base font-bold text-[#103820]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => openOrderModal()}
                    aria-label={`Order for ${item.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#103820] text-white transition-colors hover:bg-[#5a8f29]"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
