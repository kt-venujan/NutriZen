import { FoodSafetyIcon } from "./Icons";
import { FadeIn, StaggerGrid, StaggerItem } from "./Motion";

const safetyPoints = [
  "Reliable suppliers with ingredient inspection on receipt",
  "Potable water and clean, sanitised preparation surfaces",
  "Strict separation of raw and ready-to-eat foods",
  "Food-grade packaging with clear packing dates & allergen labels",
  "Temperature-controlled storage and planned morning routes",
];

export default function FoodSafetySection() {
  return (
    <section
      id="safety"
      className="border-t border-slate-100 bg-slate-50 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        <FadeIn className="lg:col-span-5">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100">
            <FoodSafetyIcon className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Food safety from prep to drop
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Because we handle fresh, perishable produce and protein foods,
            hygiene and temperature control are built into every step.
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-7">
          <StaggerGrid>
            <ul className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              {safetyPoints.map((point) => (
                <StaggerItem key={point}>
                  <li className="flex items-start gap-3 text-sm text-slate-700 sm:text-base">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                      <svg className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                    <span>{point}</span>
                  </li>
                </StaggerItem>
              ))}
            </ul>
          </StaggerGrid>
        </FadeIn>
      </div>
    </section>
  );
}
