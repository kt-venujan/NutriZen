import Image from "next/image";
import { FadeIn, StaggerGrid, StaggerItem } from "./Motion";
import {
  ClockCutoffIcon,
  FoodSafetyIcon,
  MorningDeliveryIcon,
  WhatsAppIcon,
} from "./Icons";

const workflowSteps = [
  {
    step: "01",
    title: "Enquire on WhatsApp",
    description:
      "Send your preferred items, portion size, contact details, and delivery address or collection point.",
    icon: WhatsAppIcon,
  },
  {
    step: "02",
    title: "5:00 PM Daily Cutoff",
    description:
      "Place and confirm your order before 5:00 PM so we can plan fresh ingredient purchasing with minimal waste.",
    icon: ClockCutoffIcon,
  },
  {
    step: "03",
    title: "Fresh Morning Prep",
    description:
      "Ingredients are inspected, washed, portioned, weighed, and packed in food-grade containers.",
    icon: FoodSafetyIcon,
  },
  {
    step: "04",
    title: "Next-Morning Delivery",
    description:
      "Delivered straight to your home or as a consolidated group drop at your gym or workplace.",
    icon: MorningDeliveryIcon,
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-100 bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <FadeIn className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
            Simple Process
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            How NutriZen works
          </h2>
          <p className="mt-3 text-base text-slate-600">
            A straightforward daily workflow from your WhatsApp message to
            morning delivery.
          </p>
        </FadeIn>

        <div className="mt-12 grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Vertical Step-by-Step Timeline */}
          <StaggerGrid className="lg:col-span-6">
            <ol className="relative space-y-8 border-l-2 border-dashed border-emerald-200 pl-8">
              {workflowSteps.map((item) => {
                const Icon = item.icon;
                return (
                  <StaggerItem key={item.step}>
                    <li className="relative">
                      <span className="absolute -left-[51px] top-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-emerald-50 text-emerald-800 shadow-sm ring-1 ring-emerald-200">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="rounded-full bg-sky-50 px-2.5 py-0.5 font-heading text-xs font-bold text-sky-700">
                          Step {item.step}
                        </span>
                        <h3 className="font-heading text-lg font-bold text-slate-900">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                        {item.description}
                      </p>
                    </li>
                  </StaggerItem>
                );
              })}
            </ol>
          </StaggerGrid>

          {/* Right: Visual Workflow Image */}
          <FadeIn delay={0.15} className="flex justify-center lg:col-span-6">
            <Image
              src="/how-it-works-delivery.jpg"
              alt="NutriZen delivery person handing a clear food-grade container packed with fresh fruits, vegetables, nuts, and protein to a smiling Sri Lankan customer"
              width={1200}
              height={900}
              priority
              className="h-auto w-full max-w-lg rounded-2xl object-cover shadow-sm"
            />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
