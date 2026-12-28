"use client";

import { useEffect, useRef, useState } from "react";

interface MapEmbedProps {
  src: string;
  title: string;
  /** height / width ratio, e.g. 11/16 */
  ratio?: number;
}

/**
 * Google Maps iframes render their internal canvas at the size they had when
 * they first loaded and don't always re-layout afterwards (e.g. on mobile or
 * when the viewport changes). This wrapper measures the container, gives the
 * iframe explicit pixel dimensions, and reloads it when the width changes
 * noticeably, so the map always fills the card.
 */
export default function MapEmbed({ src, title, ratio = 11 / 16 }: MapEmbedProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      setWidth((prev) => (Math.abs(prev - w) > 24 ? w : prev));
    };

    measure();
    const ro = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(measure, 200);
    });
    ro.observe(el);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  const height = Math.max(220, Math.round(width * ratio));

  return (
    <div
      ref={wrapRef}
      className="relative w-full overflow-hidden bg-[#e8f0e4]"
      style={{ height: width ? height : 240 }}
    >
      {width > 0 && (
        <iframe
          key={width}
          title={title}
          src={src}
          width={width}
          height={height}
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: `${width}px`,
            height: `${height}px`,
            border: 0,
            display: "block",
          }}
        />
      )}
    </div>
  );
}
