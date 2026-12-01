"use client";

import Reveal from "../Reveal";

export default function ServicesHero() {
  return (
    <section className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-[#44352B] px-6 pt-24 text-center text-cream md:min-h-[320px]">

      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#514033] via-[#44352B] to-[#30251E]" />

      {/* Content */}
      <div className="relative z-10">

        

        <Reveal delay={0.15}>
          <h1 className="font-heading text-4xl font-medium leading-tight md:text-6xl">
            Spaces designed around you
          </h1>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-5 text-sm text-cream/70 md:text-base">
            Thoughtful design solutions, shaped around your vision.
          </p>
        </Reveal>

      </div>

    </section>
  );
}