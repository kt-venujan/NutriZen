import { GymGroupIcon, MorningDeliveryIcon } from "./Icons";

export default function ChannelsSection() {
  return (
    <section
      id="channels"
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
            Delivery Channels
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Built for individuals and fitness communities
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-[#F3F9F5]/60 p-7 sm:p-8">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-xs">
                <MorningDeliveryIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                Individual Home Delivery
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Order your preferred portion directly on WhatsApp and receive a
                fresh morning drop at your home or agreed address.
              </p>
            </div>
            <div className="mt-6 border-t border-emerald-200/60 pt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                Direct B2C Service
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-sky-200 bg-sky-50/50 p-7 sm:p-8">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-xs">
                <GymGroupIcon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">
                Gyms, Workplaces &amp; Group Drops
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                Gyms, personal trainers, wellness groups, and offices can
                coordinate member orders for one consolidated morning
                delivery—sharing route costs across the group.
              </p>
            </div>
            <div className="mt-6 border-t border-sky-200/60 pt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-800">
                Consolidated B2B &amp; Community Drops
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
