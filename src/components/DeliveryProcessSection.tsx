const processSteps = [
  {
    label: "Ingredient Sourcing",
    icon: (
      <svg className="h-5 w-5 text-[#1e5128]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20c4.4 0 8-3.6 8-8 0-3.5-2.5-6-5.5-6-1.3 0-2 .5-2.5 1-.5-.5-1.2-1-2.5-1-3 0-5.5 2.5-5.5 6 0 4.4 3.6 8 8 8z" />
      </svg>
    ),
  },
  {
    label: "Washing & Portioning",
    icon: (
      <svg className="h-5 w-5 text-[#1e5128]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="11" cy="11" r="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 20l-4.2-4.2" />
      </svg>
    ),
  },
  {
    label: "Food-Grade Packaging",
    icon: (
      <svg className="h-5 w-5 text-[#1e5128]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 12l8-4.5M12 12v9M12 12L4 7.5" />
      </svg>
    ),
  },
  {
    label: "Morning Delivery",
    icon: (
      <svg className="h-5 w-5 text-[#1e5128]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15h12V7H4a1 1 0 00-1 1v7zm12-5h3.5L21 13v2h-6v-5z" />
        <circle cx="7" cy="17.5" r="1.5" />
        <circle cx="17.5" cy="17.5" r="1.5" />
      </svg>
    ),
  },
];

import MapEmbed from "./MapEmbed";
import { FadeIn } from "./Motion";

export default function DeliveryProcessSection() {
  return (
    <section
      id="delivery-process"
      className="border-t border-slate-100 bg-[#fbfcfa] px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Copy + CTA */}
        <FadeIn className="lg:col-span-4">
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-[#1a3322] sm:text-2xl">
            Delivering Across Northern Province
          </h2>
          <div className="mt-2.5 h-0.5 w-10 bg-[#1e5128]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Orders confirmed before 5:00 PM are consolidated into efficient
            morning routes across the Northern Province—serving individual homes
            as well as grouped drops at gyms and workplaces.
          </p>
        </FadeIn>

        {/* Center: Embedded Google Map of Northern Province */}
        <FadeIn delay={0.12} className="w-full min-w-0 lg:col-span-5">
          <div className="w-full overflow-hidden rounded-2xl border border-emerald-100 bg-white shadow-sm">
            <MapEmbed
              title="NutriZen Delivery Area - Northern Province, Sri Lanka"
              src="https://maps.google.com/maps?q=Northern+Province,+Sri+Lanka&z=8&output=embed"
            />
          </div>
        </FadeIn>

        {/* Right: Vertical Timeline (hidden on mobile) */}
        <div className="hidden lg:col-span-3 lg:block">
          <ul className="relative space-y-5 border-l border-dashed border-emerald-900/25 pl-6">
            {processSteps.map((step) => (
              <li key={step.label} className="relative flex items-center gap-3.5">
                <span className="absolute -left-[41px] flex h-9 w-9 items-center justify-center rounded-full border border-emerald-900/15 bg-white shadow-xs">
                  {step.icon}
                </span>
                <span className="font-heading text-sm font-bold text-[#1a3322]">
                  {step.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
