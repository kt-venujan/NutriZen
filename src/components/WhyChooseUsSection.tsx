import Image from "next/image";
import { FadeIn, StaggerGrid, StaggerItem } from "./Motion";
import OrderCtaScene from "./OrderCtaScene";

const reasons = [
  {
    title: "Freshly Sourced",
    description: "Reliable suppliers with ingredient checks on receipt.",
    icon: (
      <svg className="h-7 w-7 text-[#9be043]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20V10m0 0c-3.5 0-6-2.5-6-6 3.5 0 6 2.5 6 6zm0 0c3.5 0 6-2.5 6-6-3.5 0-6 2.5-6 6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 20h10" />
      </svg>
    ),
  },
  {
    title: "Quality Assured",
    description: "Hygienic washing, portioning & food-grade packing.",
    icon: (
      <svg className="h-7 w-7 text-[#9be043]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="10" r="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 10l1.8 1.8L14.5 8.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15.5L8 21l4-2 4 2-1-5.5" />
      </svg>
    ),
  },
  {
    title: "Pre-Order Fresh",
    description: "Prepared to order to keep batches fresh & reduce waste.",
    icon: (
      <svg className="h-7 w-7 text-[#9be043]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="9" cy="9" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 19c0-2.8 2.5-5 5.5-5s5.5 2.2 5.5 5" />
        <circle cx="16.5" cy="10" r="2.2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 14.5c2.5 0 4.5 1.8 4.5 4" />
      </svg>
    ),
  },
  {
    title: "Timely Delivery",
    description: "5:00 PM cutoff for reliable next-morning drops.",
    icon: (
      <svg className="h-7 w-7 text-[#9be043]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4v6c0 4.5-3.4 7.5-8 8-4.6-.5-8-3.5-8-8V7l8-4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l2.5 1.5" />
      </svg>
    ),
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b2419] px-4 py-16 text-white sm:px-6 sm:py-20 lg:px-8">
      {/* Floating custom vector SVG produce icons */}
      <OrderCtaScene />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Title + 4 circular feature icons */}
        <div className="lg:col-span-8">
          <FadeIn>
            <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-white sm:text-2xl">
              Why Choose Us?
            </h2>
            <div className="mt-2.5 h-0.5 w-10 bg-[#9be043]" />
          </FadeIn>

          <StaggerGrid className="mt-9 grid grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-5">
            {reasons.map((item) => (
              <StaggerItem key={item.title} className="flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10 shadow-sm ring-1 ring-[#9be043]/35">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-heading text-sm font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-emerald-100/75">
                  {item.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>

        {/* Right: Circular Portrait + Overlapping Badge */}
        <FadeIn delay={0.15} className="relative flex justify-center lg:col-span-4 lg:justify-end">
          <div className="relative">
            <div className="h-56 w-56 overflow-hidden rounded-full border-4 border-white/20 shadow-xl sm:h-64 sm:w-64">
              <Image
                src="/why-choose-us.jpg"
                alt="Friendly producer holding a fresh crate of fruits, vegetables, and nuts"
                width={512}
                height={512}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute -left-5 top-6 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#6ea12b] text-center text-white shadow-lg ring-4 ring-[#0b2419] sm:-left-8 sm:h-28 sm:w-28">
              <span className="font-heading text-lg font-extrabold leading-none sm:text-xl">
                100%
              </span>
              <span className="mt-1 text-[10px] font-medium leading-tight text-white/95 sm:text-xs">
                Quality
                <br />
                Assured
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
