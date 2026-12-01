import Image from "next/image";
import Reveal from "./Reveal";

export default function Introduction() {
  return (
    <section className="bg-cream px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-[1.15fr_1fr] md:gap-20">

        {/* Text Side */}
        <div>
          <Reveal>
          <p className="mb-5 text-base font-bold uppercase tracking-[0.25em] text-accent">
          About us
          </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-heading text-4xl leading-tight text-ink md:text-5xl">
              
              Designing with trust &amp; Creating with purpose.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-md leading-relaxed text-ink/75">
             At AvailArch, we believe every space has the potential to become meaningful. We combine creativity and thoughtful planning to design interiors that reflect people’s lifestyles while balancing aesthetics and functionality.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-4 max-w-md leading-relaxed text-ink/75">
             From 3D visualisation to bespoke furniture and interior execution, every detail is designed with purpose. We transform ideas into distinctive spaces that feel personal, practical and timeless.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
          <div className="mt-4 max-w-md">
          <p className="font-heading text-xl font-semibold leading-snug text-ink md:text-2xl">
            Good design is not just what you see. It is how a space works, feels
            and lives.
           </p>

          <p className="mt-3 font-heading text-lg font-light italic text-ink md:text-xl">
            "Design with intention. Spaces with meaning".
          </p>
    </div>
        </Reveal>
        </div>

        {/* Image Mosaic */}
        <div className="grid h-[420px] grid-cols-2 grid-rows-2 gap-3 md:h-[540px]">

          <Reveal className="row-span-2 h-full">
            <div className="group relative h-full overflow-hidden">
              <Image
                src="/images/intro1.jpeg"
                alt="AvailArch living space"
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="h-full">
            <div className="group relative h-full overflow-hidden">
              <Image
                src="/images/intro2.jpeg"
                alt="AvailArch interior detail"
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>

          <Reveal delay={0.3} className="h-full">
            <div className="group relative h-full overflow-hidden">
              <Image
                src="/images/intro3.jpeg"
                alt="AvailArch material detail"
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}