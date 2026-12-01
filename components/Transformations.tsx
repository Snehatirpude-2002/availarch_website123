
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";

export default function Transformations() {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const percent = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, percent)));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") setPosition((p) => Math.max(0, p - 5));
    if (e.key === "ArrowRight") setPosition((p) => Math.min(100, p + 5));
  };

  return (
    <section className="bg-cream px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-base font-bold uppercase tracking-[0.25em] text-accent">
            Transformations
          </p>

          <h2 className="font-heading text-4xl text-ink md:text-6xl">
            Every space has a potential.
          </h2>

          <p className="mt-6 leading-relaxed text-ink/70">
            A new perspective. A thoughtful transformation.
            <br className="hidden md:block" />
            Design that changes everything.
          </p>
        </Reveal>

        {/* Before / After Slider */}
        <Reveal delay={0.15} className="mt-12">
          <div className="mx-auto max-w-3xl">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                move(e.clientX);
              }}
              onPointerMove={(e) => dragging.current && move(e.clientX)}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
              className="relative aspect-[16/9] w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-lg"
            >
              {/* After */}
              <Image
                src="/images/after.jpeg"
                alt="Space after the interior design"
                fill
                sizes="(min-width: 768px) 768px, 100vw"
                draggable={false}
                className="object-cover"
              />

              {/* Before */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
              >
                <Image
                  src="/images/before.jpeg"
                  alt="Space before the interior design"
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  draggable={false}
                  className="object-cover"
                />
              </div>

              {/* Labels */}
              <span className="absolute left-4 top-4 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.25em] text-white backdrop-blur-md">
                Before
              </span>

              <span className="absolute right-4 top-4 bg-black/40 px-3 py-1.5 text-[11px] uppercase tracking-[0.25em] text-white backdrop-blur-md">
                After
              </span>

              {/* Divider */}
              <div
                className="pointer-events-none absolute inset-y-0 w-px bg-white"
                style={{ left: `${position}%` }}
              />

              {/* Slider Handle */}
              <div
                role="slider"
                tabIndex={0}
                aria-label="Compare before and after"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(position)}
                onKeyDown={handleKeyDown}
                className="absolute top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-black/40 text-lg text-white backdrop-blur-md transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                style={{ left: `${position}%` }}
              >
                ↔
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
