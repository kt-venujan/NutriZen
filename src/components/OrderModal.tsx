"use client";

import React, { createContext, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { WhatsAppIcon } from "./Icons";

interface OrderModalContextType {
  openOrderModal: (defaultCategory?: string) => void;
  closeOrderModal: () => void;
}

const OrderModalContext = createContext<OrderModalContextType | null>(null);

export function useOrderModal() {
  const ctx = useContext(OrderModalContext);
  if (!ctx) {
    throw new Error("useOrderModal must be used inside OrderModalProvider");
  }
  return ctx;
}

export function OrderModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [boxes, setBoxes] = useState(1);
  const [proteinWeight, setProteinWeight] = useState("150g");
  const [customProtein, setCustomProtein] = useState("");
  const [deliveryType, setDeliveryType] = useState<"single" | "group">("single");
  const [locationType, setLocationType] = useState<"home" | "gym" | "other">("home");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");

  const openOrderModal = () => {
    setError("");
    setIsOpen(true);
  };

  const closeOrderModal = () => {
    setIsOpen(false);
    setError("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mobile.trim()) {
      setError("Please enter your mobile number.");
      return;
    }

    const finalProtein =
      proteinWeight === "custom"
        ? customProtein.trim() || "Custom"
        : proteinWeight;

    const message = [
      "🌿 *New NutriZen Order* 🌿",
      "────────────────",
      `📦 *Boxes:* ${boxes}`,
      `🥩 *Protein Weight:* ${finalProtein}`,
      `🚚 *Delivery Type:* ${deliveryType === "group" ? "Group Drop" : "Single Delivery"}`,
      `📍 *Location:* ${locationType.charAt(0).toUpperCase() + locationType.slice(1)}${address.trim() ? ` — ${address.trim()}` : ""}`,
      `📞 *Mobile:* ${mobile.trim()}`,
      "────────────────",
      "Please confirm availability, total price, and morning delivery window. Thank you!",
    ].join("\n");

    const url = `https://wa.me/94726671712?text=${encodeURIComponent(message)}`;
    window.location.href = url;
    closeOrderModal();
  };

  return (
    <OrderModalContext.Provider value={{ openOrderModal, closeOrderModal }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="order-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-3 sm:p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-modal-title"
            onClick={closeOrderModal}
          >
            <motion.div
              key="order-modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative flex max-h-[90dvh] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between bg-[#0b2419] px-5 py-4 text-white sm:px-6">
              <div>
                <h2
                  id="order-modal-title"
                  className="font-heading text-lg font-bold"
                >
                  Place Your NutriZen Order
                </h2>
                <p className="text-xs text-[#9be043]">
                  Order before 5:00 PM for next-morning delivery
                </p>
              </div>
              <button
                type="button"
                onClick={closeOrderModal}
                aria-label="Close order modal"
                className="rounded-lg p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-5 sm:p-6">
              {/* Number of Boxes */}
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  How many boxes?
                </label>
                <div className="mt-1.5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setBoxes((b) => Math.max(1, b - 1))}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-lg font-bold text-slate-700 hover:bg-slate-50"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={boxes}
                    onChange={(e) =>
                      setBoxes(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="h-10 w-20 rounded-lg border border-slate-300 text-center text-base font-semibold text-slate-900 focus:border-[#1e5128] focus:outline-none focus:ring-2 focus:ring-[#1e5128]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setBoxes((b) => b + 1)}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 text-lg font-bold text-slate-700 hover:bg-slate-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Protein Weight */}
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Weight of protein needed
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {["100g", "150g", "200g", "250g", "500g", "custom"].map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setProteinWeight(opt)}
                        className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize transition-colors ${
                          proteinWeight === opt
                            ? "border-[#1e5128] bg-[#1e5128] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-emerald-300 hover:bg-emerald-50"
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
                {proteinWeight === "custom" && (
                  <input
                    type="text"
                    placeholder="e.g., 300g"
                    value={customProtein}
                    onChange={(e) => setCustomProtein(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e5128] focus:outline-none focus:ring-2 focus:ring-[#1e5128]/20"
                  />
                )}
              </div>

              {/* Delivery Type */}
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Delivery type
                </label>
                <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliveryType("single")}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      deliveryType === "single"
                        ? "border-[#1e5128] bg-emerald-50 text-[#1e5128]"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Single Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType("group")}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
                      deliveryType === "group"
                        ? "border-[#0284c7] bg-sky-50 text-[#0284c7]"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    Group Drop
                  </button>
                </div>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Delivery location
                </label>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {(["home", "gym", "other"] as const).map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setLocationType(loc)}
                      className={`rounded-lg border px-3 py-2 text-sm font-semibold capitalize transition-colors ${
                        locationType === loc
                          ? "border-[#1e5128] bg-[#1e5128] text-white"
                          : "border-slate-200 text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  placeholder={
                    locationType === "home"
                      ? "Home address / area (optional)"
                      : locationType === "gym"
                        ? "Gym name & branch (optional)"
                        : "Specify location / landmark (optional)"
                  }
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-[#1e5128] focus:outline-none focus:ring-2 focus:ring-[#1e5128]/20"
                />
              </div>

              {/* Mobile Number */}
              <div>
                <label
                  htmlFor="order-mobile"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Mobile number <span className="text-red-500">*</span>
                </label>
                <input
                  id="order-mobile"
                  type="tel"
                  required
                  placeholder="e.g., 077 123 4567"
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value);
                    if (error) setError("");
                  }}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm text-slate-900 focus:border-[#1e5128] focus:outline-none focus:ring-2 focus:ring-[#1e5128]/20"
                />
                {error && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}
              </div>

              {/* WhatsApp Message Preview Theme */}
              <div className="rounded-xl border border-[#25D366]/30 bg-[#e7f8ed] p-3 text-xs text-slate-700">
                <p className="font-semibold text-[#075E54]">
                  WhatsApp Preview (+94 72 667 1712)
                </p>
                <p className="mt-1 leading-relaxed text-slate-600">
                  {boxes} box{boxes > 1 ? "es" : ""} •{" "}
                  {proteinWeight === "custom"
                    ? customProtein.trim() || "Custom protein"
                    : proteinWeight}{" "}
                  • {deliveryType === "group" ? "Group Drop" : "Single Delivery"} •{" "}
                  <span className="capitalize">{locationType}</span>
                </p>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1da851]"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Send Order on WhatsApp
              </button>
            </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </OrderModalContext.Provider>
  );
}
