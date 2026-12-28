import Image from "next/image";
import { FadeIn, StaggerGrid, StaggerItem } from "./Motion";

const categories = [
  {
    title: "Fresh Fruits",
    description:
      "Seasonal banana, apple, papaya, and watermelon sliced and portioned for natural daily energy.",
    image: "/category-fruits.jpg",
    alt: "Fresh sliced banana, apple, papaya, and watermelon on a wooden board",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 20c4.4 0 8-3.6 8-8 0-3.5-2.5-6-5.5-6-1.3 0-2 .5-2.5 1-.5-.5-1.2-1-2.5-1-3 0-5.5 2.5-5.5 6 0 4.4 3.6 8 8 8z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7c0-2.5 2-4 4-4" />
      </svg>
    ),
  },
  {
    title: "Crisp Vegetables",
    description:
      "Fresh carrot, cucumber, and beetroot carefully washed and packed for crunch and nutrition.",
    image: "/category-vegetables.jpg",
    alt: "Fresh carrots, cucumbers, and beetroot on a rustic wooden surface",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v3m0 0c-3 0-5 2.5-5 6 0 4 3 8 5 9 2-1 5-5 5-9 0-3.5-2-6-5-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5c1 1 2 1 3 1s2 0 3-1" />
      </svg>
    ),
  },
  {
    title: "Nuts & Seeds",
    description:
      "Wholesome peanuts, almonds, and pumpkin seeds for balanced snacking and healthy crunch.",
    image: "/category-nuts.jpg",
    alt: "Peanuts, almonds, and pumpkin seeds in a small wooden bowl",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <ellipse cx="9" cy="13" rx="4" ry="6" transform="rotate(-20 9 13)" />
        <ellipse cx="15.5" cy="11.5" rx="3.5" ry="5.5" transform="rotate(20 15.5 11.5)" />
      </svg>
    ),
  },
  {
    title: "Protein Foods",
    description:
      "Selected protein options such as farm eggs and chickpeas, safely stored and portioned.",
    image: "/category-protein.jpg",
    alt: "Brown farm-fresh eggs in a woven basket alongside cooked chickpeas",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4C8.5 4 6 9 6 13.5 6 17.1 8.7 20 12 20s6-2.9 6-6.5C18 9 15.5 4 12 4z" />
        <circle cx="12" cy="14" r="2.2" />
      </svg>
    ),
  },
];

export default function WhatsInsideSection() {
  return (
    <section
      id="categories"
      className="bg-[#f8fbf9] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Centered Header matching reference */}
        <FadeIn className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#b48a2c]">
            What&apos;s Inside
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#12331f] sm:text-4xl">
            Fresh NutriZen Products
          </h2>
          <div className="mx-auto mt-4 h-0.5 w-12 rounded-full bg-[#d4a948]" />
        </FadeIn>

        {/* 4 Photo Cards with overlapping circular dark-green icon badge */}
        <StaggerGrid className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <StaggerItem key={cat.title} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
              {/* Top Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50">
                <Image
                  src={cat.image}
                  alt={cat.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Overlapping Circular Icon Badge */}
              <div className="relative flex flex-1 flex-col items-center px-5 pb-6 pt-9 text-center">
                <div className="absolute -top-6 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-[#0f4c29] text-white shadow-md">
                  {cat.icon}
                </div>

                <h3 className="font-heading text-lg font-bold text-[#12331f]">
                  {cat.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {cat.description}
                </p>

                <a
                  href="#order"
                  className="mt-5 inline-flex items-center justify-center rounded-md border border-slate-300 px-5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-700 transition-colors hover:border-[#0f4c29] hover:bg-[#0f4c29] hover:text-white"
                >
                  Learn More
                </a>
              </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
