import React from "react";

interface IconProps {
  className?: string;
}

export function NutriZenLogo({ className = "w-8 h-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#155E3B" />
      <path
        d="M11 22C11 27.5228 15.0294 31 20 31C24.9706 31 29 27.5228 29 22H11Z"
        fill="#FFFFFF"
      />
      <path
        d="M20 19C20 14.5 23.2 10.8 28 10C28.2 14.8 24.8 18.6 20 19Z"
        fill="#38BDF8"
      />
      <path
        d="M20 19C20 15.2 17.2 12 13 11.4C12.8 15.5 15.8 18.6 20 19Z"
        fill="#86EFAC"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

export function ClockCutoffIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="#155E3B" strokeWidth="1.8" />
      <path
        d="M12 7V12L15.5 14"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MorningDeliveryIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M3 15H15V7H4C3.44772 7 3 7.44772 3 8V15Z"
        stroke="#155E3B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M15 10H18.5L21 13V15H15V10Z"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="17.5" r="1.75" stroke="#155E3B" strokeWidth="1.8" />
      <circle cx="17.5" cy="17.5" r="1.75" stroke="#155E3B" strokeWidth="1.8" />
    </svg>
  );
}

export function FruitVegIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 20C16.4183 20 20 16.4183 20 12C20 8.5 17.5 6 14.5 6C13.2 6 12.5 6.5 12 7C11.5 6.5 10.8 6 9.5 6C6.5 6 4 8.5 4 12C4 16.4183 7.58172 20 12 20Z"
        stroke="#155E3B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 7C12 4.5 14 3 16 3"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NutsSeedsIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="9"
        cy="13"
        rx="4"
        ry="6"
        transform="rotate(-20 9 13)"
        stroke="#155E3B"
        strokeWidth="1.8"
      />
      <ellipse
        cx="15.5"
        cy="11.5"
        rx="3.5"
        ry="5.5"
        transform="rotate(20 15.5 11.5)"
        stroke="#0284C7"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function ProteinIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 4C8.5 4 6 9 6 13.5C6 17.0899 8.68629 20 12 20C15.3137 20 18 17.0899 18 13.5C18 9 15.5 4 12 4Z"
        stroke="#155E3B"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="14" r="2.5" stroke="#0284C7" strokeWidth="1.8" />
    </svg>
  );
}

export function CustomMixIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="4"
        y="8"
        width="16"
        height="12"
        rx="2"
        stroke="#155E3B"
        strokeWidth="1.8"
      />
      <path
        d="M8 8V6C8 4.89543 8.89543 4 10 4H14C15.1046 4 16 4.89543 16 6V8"
        stroke="#0284C7"
        strokeWidth="1.8"
      />
      <path
        d="M9 14H15M12 11V17"
        stroke="#155E3B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GymGroupIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="9" cy="8" r="3" stroke="#155E3B" strokeWidth="1.8" />
      <path
        d="M3.5 19C3.5 15.9624 5.96243 13.5 9 13.5C12.0376 13.5 14.5 15.9624 14.5 19"
        stroke="#155E3B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="16.5" cy="9.5" r="2.2" stroke="#0284C7" strokeWidth="1.8" />
      <path
        d="M16 14C18.4853 14 20.5 16.0147 20.5 18.5"
        stroke="#0284C7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FoodSafetyIcon({ className = "w-6 h-6" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3L4 6.5V11.5C4 16.5 7.4 20.5 12 22C16.6 20.5 20 16.5 20 11.5V6.5L12 3Z"
        stroke="#155E3B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.5L11 14.5L15.5 10"
        stroke="#0284C7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
